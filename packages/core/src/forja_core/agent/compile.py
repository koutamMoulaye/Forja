"""Deterministic compilation of a validated MartSpec into SQL.

The SQL is written from templates over the semantic layer: the language model never
writes any. One query shape:

    with base as (
        select <axes>, <fact columns needed by the metrics>
        from <fact> left join <dimensions used>
        where <filters on attributes> and <period>
    )
    select <axes>, <aggregates>
    from base
    group by <axes> having <filters on totals>
    order by ... limit ...

Ratios are computed from their additive parts (``sum(montant) / sum(quantite)``),
semi-additive metrics take their value at the latest date of each group.
"""

from __future__ import annotations

from dataclasses import dataclass, field

from forja_core.agent.models import MartColumn
from forja_core.agent.spec import FilterOperator, MartFilter, MartSpec, Scalar
from forja_core.gold.plan import UNKNOWN_KEY
from forja_core.semantic.models import (
    Additivity,
    Metric,
    MetricAggregation,
    MetricFormat,
    SemanticDimension,
    SemanticLayer,
    TimeGrain,
)
from forja_core.silver.dbt.sql import ident
from forja_core.utils import sql_literal

INDENT = "    "
FACT_ALIAS = "f"

_GRAIN_SQL = {
    TimeGrain.DAY: "{date}",
    TimeGrain.WEEK: "cast(date_trunc('week', {date}) as date)",
    TimeGrain.MONTH: "cast(date_trunc('month', {date}) as date)",
    TimeGrain.QUARTER: "cast(date_trunc('quarter', {date}) as date)",
    TimeGrain.YEAR: "year({date})",
}
_GRAIN_LABELS = {
    TimeGrain.DAY: "Jour",
    TimeGrain.WEEK: "Semaine",
    TimeGrain.MONTH: "Mois",
    TimeGrain.QUARTER: "Trimestre",
    TimeGrain.YEAR: "Année",
}
_OPERATORS = {
    FilterOperator.EQ: "=",
    FilterOperator.NEQ: "<>",
    FilterOperator.GT: ">",
    FilterOperator.GTE: ">=",
    FilterOperator.LT: "<",
    FilterOperator.LTE: "<=",
}


@dataclass(frozen=True)
class CompiledMart:
    sql: str = field(metadata={"doc": "Query on the warehouse"})
    dbt_sql: str = field(metadata={"doc": "Same query with dbt refs, for the published model"})
    columns: list[MartColumn]
    fact: str
    unlimited_sql: str = ""
    base_sql: str = ""
    dimensions: list[str] = field(default_factory=list)


def literal(value: Scalar) -> str:
    if isinstance(value, bool):
        return "true" if value else "false"
    if isinstance(value, int | float):
        return repr(value) if isinstance(value, float) else str(value)
    return sql_literal(str(value))


def _q(name: str) -> str:
    return ident(name)


def _column(alias: str, column: str) -> str:
    return f"{_q(alias)}.{_q(column)}"


def labelled(expression: str, value_labels: dict[str, str]) -> str:
    """Coded values read with their labels (credit_card → Carte de crédit)."""
    if not value_labels:
        return expression
    cases = " ".join(
        f"when {sql_literal(code)} then {sql_literal(label)}"
        for code, label in sorted(value_labels.items())
    )
    return f"case cast({expression} as varchar) {cases} else cast({expression} as varchar) end"


def interval_sql(alias: str, interval: list[str]) -> str:
    """Days between two YYYYMMDD date keys of the fact; null when either is unknown."""
    start, end = (_column(alias, c) for c in interval)
    day = "strptime(cast({} as varchar), '%Y%m%d')"
    return (
        f"case when {start} > 0 and {end} > 0 "
        f"then date_diff('day', {day.format(start)}, {day.format(end)}) end"
    )


class _Builder:
    def __init__(self, layer: SemanticLayer, spec: MartSpec, fact: str) -> None:
        self.layer = layer
        self.spec = spec
        self.fact = fact
        self.joins: dict[str, SemanticDimension] = {}
        # Columns read from each dimension reached through a bridge.
        self.bridged: dict[str, list[str]] = {}

    def dimension(self, name: str) -> SemanticDimension:
        dim = self.layer.dimension(name)
        assert dim is not None
        if dim.kind != "degenerate":
            self.joins.setdefault(dim.name, dim)
        return dim

    def attribute_sql(self, ref: str) -> str:
        found = self.layer.attribute(ref)
        assert found is not None
        dim, attribute = found
        self.dimension(dim.name)
        if dim.bridge is not None:
            self.bridged.setdefault(dim.name, [])
            if attribute.column not in self.bridged[dim.name]:
                self.bridged[dim.name].append(attribute.column)
        alias = FACT_ALIAS if dim.kind == "degenerate" else dim.name
        column = _column(alias, attribute.column)
        other = dim.attribute(attribute.fallback) if attribute.fallback else None
        if other is None:
            return column
        # A missing translation reads the original value rather than an empty member.
        if dim.bridge is not None and other.column not in self.bridged[dim.name]:
            self.bridged[dim.name].append(other.column)
        return f"coalesce({column}, {_column(alias, other.column)})"

    def time_sql(self) -> str:
        assert self.spec.time_dimension is not None
        dim = self.dimension(self.spec.time_dimension)
        return _column(dim.name, "date")

    def filter_sql(self, item: MartFilter, column: str) -> str:
        values = item.value if isinstance(item.value, list) else [item.value]
        if item.operator in (FilterOperator.IN, FilterOperator.NOT_IN):
            keyword = "in" if item.operator is FilterOperator.IN else "not in"
            return f"{column} {keyword} ({', '.join(literal(v) for v in values)})"
        if item.operator is FilterOperator.NOT_NULL:
            return f"{column} is not null"
        if item.operator is FilterOperator.CONTAINS:
            return f"contains(lower(cast({column} as varchar)), lower({literal(str(values[0]))}))"
        return f"{column} {_OPERATORS[item.operator]} {literal(values[0])}"


def _place(dim: SemanticDimension, display: str) -> str | None:
    """The column telling apart two members of the same name: the finest level of a
    geography (the city), or else another text attribute."""
    for hierarchy in dim.hierarchies:
        for level in reversed(hierarchy.levels):
            attribute = dim.attribute(level)
            if level != display and attribute is not None and attribute.pii is None:
                return attribute.column
    return None


def _aggregate(metric: Metric, column: str, last_key: str | None) -> str:
    assert metric.aggregation is not None
    target = column
    if metric.additivity is Additivity.SEMI_ADDITIVE and last_key is not None:
        target = f"case when _date_key = _last_date_key then {column} end"
    match metric.aggregation:
        case MetricAggregation.SUM:
            return f"sum({target})"
        case MetricAggregation.COUNT:
            return f"count({target})"
        case MetricAggregation.COUNT_DISTINCT if metric.entity:
            return f"count(distinct nullif(cast({target} as varchar), {sql_literal(UNKNOWN_KEY)}))"
        case MetricAggregation.COUNT_DISTINCT:
            return f"count(distinct {target})"
        case MetricAggregation.MIN:
            return f"min({target})"
        case MetricAggregation.MAX:
            return f"max({target})"


def compile_spec(
    spec: MartSpec, layer: SemanticLayer, fact: str, *, include_limit: bool = True
) -> CompiledMart:
    """``spec`` must have been validated (refs resolved, time dimension set)."""
    layer = layer.for_fact(fact)
    builder = _Builder(layer, spec, fact)
    columns: list[MartColumn] = []
    axis_select: list[str] = []
    axis_names: list[str] = []
    names_taken: set[str] = set()

    def output_name(preferred: str, fallback: str) -> str:
        name = preferred if preferred not in names_taken else fallback
        names_taken.add(name)
        return name

    if spec.time_grain is not None:
        name = output_name(spec.time_grain.value, f"{spec.time_dimension}_{spec.time_grain.value}")
        axis_select.append(
            f"{_GRAIN_SQL[spec.time_grain].format(date=builder.time_sql())} as {_q(name)}"
        )
        axis_names.append(name)
        time_dim = layer.dimension(spec.time_dimension or "")
        columns.append(
            MartColumn(
                name=name,
                kind="axis",
                label=_GRAIN_LABELS[spec.time_grain],
                detail=time_dim.label if time_dim else "",
                ref=f"time:{spec.time_dimension}:{spec.time_grain.value}",
            )
        )
    # Members named by their name (a museum): grouped by their key, so that two museums
    # with the same name are never added up, and named with their place when their
    # names repeat in the result (« Musée des Beaux-Arts (Rennes) »).
    group_keys: list[str] = []
    shown: dict[str, str] = {}
    for ref in spec.axes:
        found = layer.attribute(ref)
        assert found is not None
        dim, attribute = found
        name = output_name(attribute.name, f"{dim.name}_{attribute.name}")
        axis_select.append(
            f"{labelled(builder.attribute_sql(ref), attribute.value_labels)} as {_q(name)}"
        )
        axis_names.append(name)
        if (
            dim.kind == "standard"
            and dim.bridge is None
            and dim.table_key
            and attribute.name == dim.display_attribute
            and attribute.data_type == "text"
        ):
            key_name = f"_key_{name}"
            axis_select.append(f"{_column(dim.name, dim.table_key)} as {_q(key_name)}")
            group_keys.append(key_name)
            place = _place(dim, attribute.name)
            if place is not None:
                place_name = f"_place_{name}"
                axis_select.append(f"{_column(dim.name, place)} as {_q(place_name)}")
                group_keys.append(place_name)
                shown[name] = (
                    f"case when count(*) over (partition by {_q(name)}) > 1 then {_q(name)} || "
                    f"' (' || coalesce(cast({_q(place_name)} as varchar), '?') || ')' "
                    f"else {_q(name)} end"
                )
        label = dim.label if attribute.name == dim.display_attribute else attribute.label
        columns.append(
            MartColumn(
                name=name,
                kind="axis",
                label=label,
                detail=dim.label if label != dim.label else "",
                ref=f"attribute:{ref}",
                pii=attribute.pii.value if attribute.pii else None,
            )
        )

    # Fact columns needed by the metrics (ratios through their parts).
    needed: dict[str, Metric] = {}

    def need(metric: Metric) -> None:
        if metric.kind == "ratio":
            for part in (metric.numerator, metric.denominator):
                part_metric = layer.metric(part or "")
                assert part_metric is not None
                need(part_metric)
        else:
            needed.setdefault(metric.name, metric)

    for name in spec.metrics:
        metric = layer.metric(name)
        assert metric is not None
        need(metric)
    semi = any(m.additivity is Additivity.SEMI_ADDITIVE for m in needed.values())

    base_columns = list(axis_select)
    for metric in needed.values():
        if metric.interval:
            read = interval_sql(FACT_ALIAS, metric.interval)
        else:
            assert metric.column is not None
            read = _column(FACT_ALIAS, metric.column)
        base_columns.append(f"{read} as {_q('_m_' + metric.name)}")

    where: list[str] = []
    having: list[str] = []
    for item in spec.filters:
        if layer.metric(item.field) is not None:
            continue
        where.append(builder.filter_sql(item, builder.attribute_sql(item.field)))
    if spec.period is not None and spec.time_dimension is not None:
        date_column = builder.time_sql()
        if spec.period.start:
            where.append(f"{date_column} >= DATE {sql_literal(spec.period.start.isoformat())}")
        if spec.period.end:
            where.append(f"{date_column} <= DATE {sql_literal(spec.period.end.isoformat())}")

    last_key = None
    if semi:
        time_dims = [d for d in layer.time_dimensions() if d.fact == fact]
        if time_dims and time_dims[0].fact_key:
            last_key = _column(FACT_ALIAS, time_dims[0].fact_key)
            partition = ", ".join(
                axis_select_expr.rsplit(" as ", 1)[0] for axis_select_expr in axis_select
            )
            base_columns.append(f"{last_key} as _date_key")
            base_columns.append(
                f"max({last_key}) over ({'partition by ' + partition if partition else ''}) "
                "as _last_date_key"
            )

    def metric_sql(metric: Metric) -> str:
        if metric.kind == "ratio":
            numerator = layer.metric(metric.numerator or "")
            denominator = layer.metric(metric.denominator or "")
            assert numerator is not None and denominator is not None
            ratio = (
                f"cast({metric_sql(numerator)} as double) / nullif({metric_sql(denominator)}, 0)"
            )
            return f"round({ratio}, 2)" if metric.format is MetricFormat.CURRENCY else ratio
        return _aggregate(metric, _q("_m_" + metric.name), last_key)

    select = [f"{shown[n]} as {_q(n)}" if n in shown else _q(n) for n in axis_names]
    for name in spec.metrics:
        metric = layer.metric(name)
        assert metric is not None
        output = output_name(metric.name, f"m_{metric.name}")
        select.append(f"{metric_sql(metric)} as {_q(output)}")
        columns.append(
            MartColumn(
                name=output,
                kind="metric",
                label=metric.label,
                detail=metric.description,
                ref=f"metric:{metric.name}",
                additivity=metric.additivity.value,
                unit=metric.unit,
                format=metric.format.value,
            )
        )
    for item in spec.filters:
        metric = layer.metric(item.field)
        if metric is not None:
            having.append(builder.filter_sql(item, metric_sql(metric)))

    def render(
        table: str, dims: dict[str, SemanticDimension], *, limit: bool, with_having: bool = True
    ) -> str:
        lines = ["with base as (", "", f"{INDENT}select"]
        lines += [f"{INDENT * 2}{c}," for c in base_columns[:-1]] + [
            f"{INDENT * 2}{base_columns[-1]}"
        ]
        lines.append(f"{INDENT}from {table.format(fact)} as {FACT_ALIAS}")
        for dim in dims.values():
            lines.append(_join(dim, table, builder.bridged.get(dim.name, [])))
        if where:
            lines.append(f"{INDENT}where " + f"\n{INDENT * 2}and ".join(where))
        lines += ["", ")", "", "select"]
        lines += [f"{INDENT}{c}," for c in select[:-1]] + [f"{INDENT}{select[-1]}"]
        lines.append("from base")
        if axis_names:
            lines.append("group by " + ", ".join(_q(n) for n in [*axis_names, *group_keys]))
        if having and with_having:
            lines.append("having " + " and ".join(having))
        order = [f"{_q(o.field.split('.')[-1])} {o.direction}" for o in spec.order_by]
        if not order:
            if spec.time_grain is not None:
                order.append(f"{_q(axis_names[0])} asc")
            if spec.metrics:
                first = next(c for c in columns if c.kind == "metric").name
                order.append(f"{_q(first)} desc")
        order += [f"{_q(n)} asc" for n in axis_names if all(_q(n) not in o for o in order)]
        if order and (axis_names or spec.order_by):
            lines.append("order by " + ", ".join(order))
        if limit and spec.limit:
            lines.append(f"limit {int(spec.limit)}")
        return "\n".join(lines) + "\n"

    joins = builder.joins
    warehouse = render('"{}"', joins, limit=include_limit)
    unlimited = render('"{}"', joins, limit=False, with_having=False)
    dbt = render("{{{{ ref('{}') }}}}", joins, limit=include_limit)
    return CompiledMart(
        sql=warehouse,
        dbt_sql=dbt,
        columns=columns,
        fact=fact,
        unlimited_sql=unlimited,
        base_sql=_base_only(fact, joins, where, builder.bridged),
        dimensions=[d.name for d in joins.values() if d.kind == "standard"],
    )


def _join(dim: SemanticDimension, table: str, bridged: list[str]) -> str:
    """The join of a dimension to the fact: by its key, or through the fact sharing a key
    with this one (one row per key and distinct value read, never one per line)."""
    assert dim.table_key
    if dim.bridge is None:
        assert dim.fact_key
        condition = f"{_column(dim.name, dim.table_key)} = {_column(FACT_ALIAS, dim.fact_key)}"
        return (
            f"{INDENT}left join {table.format(dim.table)} as {_q(dim.name)}\n"
            f"{INDENT * 2}on {condition}"
        )
    bridge = dim.bridge
    read = ", ".join(f"d.{_q(c)}" for c in bridged) or f"d.{_q(dim.table_key)}"
    return (
        f"{INDENT}left join (\n"
        f"{INDENT * 2}select distinct b.{_q(bridge.key)} as _bridge_key, {read}\n"
        f"{INDENT * 2}from {table.format(bridge.fact)} as b\n"
        f"{INDENT * 2}join {table.format(dim.table)} as d on d.{_q(dim.table_key)} = "
        f"b.{_q(bridge.fact_key)}\n"
        f"{INDENT}) as {_q(dim.name)}\n"
        f"{INDENT * 2}on {_q(dim.name)}._bridge_key = {_column(FACT_ALIAS, bridge.key)}"
    )


def _base_only(
    fact: str,
    joins: dict[str, SemanticDimension],
    where: list[str],
    bridged: dict[str, list[str]],
) -> str:
    """The fact rows in the scope of the mart (for the reconciliation controls)."""
    lines = [f"select {FACT_ALIAS}.* from {_q(fact)} as {FACT_ALIAS}"]
    for dim in joins.values():
        lines.append(_join(dim, '"{}"', bridged.get(dim.name, [])).strip())
    if where:
        lines.append("where " + " and ".join(where))
    return "\n".join(lines)


UNKNOWN = UNKNOWN_KEY
