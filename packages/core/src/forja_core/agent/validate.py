"""Strict validation of a MartSpec against the semantic layer.

Everything the spec names must exist and be visible; values of text filters are
resolved locally against the distinct values of the attribute (exact, then close
match), never sent anywhere. A name that cannot be resolved becomes a question to
the user (2 to 4 options) or, when nothing comes close, a refusal: Forja does not
guess.
"""

from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass, field
from datetime import date
from difflib import get_close_matches

from forja_core.agent.parser import clarification
from forja_core.agent.spec import (
    Clarification,
    FilterOperator,
    MartFilter,
    MartSpec,
    OrderBy,
    Period,
)
from forja_core.gold.naming import ENTITY_WORDS
from forja_core.profiling.naming import name_words
from forja_core.relations.naming import singular
from forja_core.semantic.labels import is_feminine, plural
from forja_core.semantic.models import (
    Attribute,
    MetricAggregation,
    SemanticDimension,
    SemanticLayer,
    TimeGrain,
)
from forja_core.semantic.text import key, normalize

ValueLookup = Callable[[SemanticDimension, Attribute], list[str]]
DateRanges = Callable[[str], "tuple[date, date] | None"]
_LEVELS = (TimeGrain.DAY, TimeGrain.WEEK, TimeGrain.MONTH, TimeGrain.QUARTER, TimeGrain.YEAR)

_TEXT_OPERATORS = frozenset(
    {FilterOperator.EQ, FilterOperator.NEQ, FilterOperator.IN, FilterOperator.NOT_IN,
     FilterOperator.CONTAINS}
)  # fmt: skip
_LIST_OPERATORS = frozenset({FilterOperator.IN, FilterOperator.NOT_IN})
_GRAIN_NAMES = {
    TimeGrain.DAY: "jour",
    TimeGrain.WEEK: "semaine",
    TimeGrain.MONTH: "mois",
    TimeGrain.QUARTER: "trimestre",
    TimeGrain.YEAR: "année",
}


@dataclass
class Validation:
    spec: MartSpec | None = None
    fact: str | None = None
    clarification: Clarification | None = None
    refusal: str | None = None
    notes: list[str] = field(default_factory=list)


class _StopError(Exception):
    def __init__(self, outcome: Validation) -> None:
        self.outcome = outcome


def _closest(word: str, choices: dict[str, str], n: int = 4) -> list[str]:
    """Refs of the choices (label -> ref) closest to ``word``."""
    by_key = {normalize(label): ref for label, ref in choices.items()}
    found = get_close_matches(normalize(word), list(by_key), n=n, cutoff=0.5)
    return list(dict.fromkeys(by_key[f] for f in found))


def _unknown(layer: SemanticLayer, kind: str, name: str, choices: dict[str, str]) -> _StopError:
    refs = _closest(name, choices)
    ask = clarification(
        layer, name, refs, f"« {name} » n'existe pas dans la couche sémantique. Voulez-vous dire :"
    )
    if ask is not None:
        return _StopError(Validation(clarification=ask))
    available = ", ".join(sorted(choices)[:12])
    return _StopError(
        Validation(
            refusal=f"{kind} « {name} » inconnue : elle n'existe pas dans les données du projet. "
            f"Disponibles : {available}."
        )
    )


def _metric_choices(layer: SemanticLayer) -> dict[str, str]:
    choices: dict[str, str] = {}
    for metric in layer.metrics:
        for text in (metric.name, metric.label, *metric.synonyms):
            choices.setdefault(text, f"metric:{metric.name}")
    return choices


def _attribute_choices(layer: SemanticLayer) -> dict[str, str]:
    choices: dict[str, str] = {}
    for dim in layer.dimensions:
        for attribute in dim.attributes:
            ref = f"attribute:{dim.name}.{attribute.name}"
            for text in (f"{dim.name}.{attribute.name}", attribute.label, *attribute.synonyms):
                choices.setdefault(text, ref)
    return choices


def _resolve_axis(layer: SemanticLayer, ref: str, fact: str) -> str:
    found = layer.attribute(ref)
    if found is None:
        raise _unknown(layer, "Dimension", ref, _attribute_choices(layer))
    dim, attribute = found
    if not dim.available(attribute, fact):
        raise _StopError(
            Validation(refusal=f"{dim.label} n'est pas reliée aux mesures demandées ({fact}).")
        )
    return f"{dim.name}.{attribute.name}"


def _resolve_text(
    layer: SemanticLayer,
    dim: SemanticDimension,
    attribute: Attribute,
    raw: str,
    lookup: ValueLookup,
) -> str:
    values = lookup(dim, attribute)
    if not values:
        return raw
    by_key = {" ".join(key(v)): v for v in values}
    wanted = " ".join(key(raw))
    if wanted in by_key:
        return by_key[wanted]
    starts = [v for k, v in by_key.items() if k.startswith(wanted) and len(wanted) >= 3]
    if len(starts) == 1:
        return starts[0]
    close = get_close_matches(wanted, list(by_key), n=4, cutoff=0.75)
    if len(close) == 1:
        return by_key[close[0]]
    options = [by_key[c] for c in close] or starts[:4]
    ref = f"{dim.name}.{attribute.name}"
    ask = clarification(
        layer,
        raw,
        [f"value:{ref}={v}" for v in options],
        f"« {raw} » ne correspond à aucune valeur de {attribute.label.lower()}. Voulez-vous dire :",
    )
    if ask is not None:
        raise _StopError(Validation(clarification=ask))
    raise _StopError(
        Validation(
            refusal=f"Aucune valeur « {raw} » pour {attribute.label.lower()} "
            f"({dim.label.lower()}) dans les données."
        )
    )


def _contained(dim: SemanticDimension, attribute: Attribute, raw: str, lookup: ValueLookup) -> None:
    """A « contains » filter must keep something: a word no value holds is not filtered
    on silently (it would give an empty data mart), it is said."""
    values = lookup(dim, attribute)
    wanted = normalize(raw)
    if not values or any(wanted in normalize(v) for v in values):
        return
    raise _StopError(
        Validation(
            refusal=f"Aucune valeur de {attribute.label.lower()} ne contient « {raw} » : "
            "précisez ce que ce mot recouvre."
        )
    )


def _filter(
    layer: SemanticLayer, item: MartFilter, fact: str, metrics: list[str], lookup: ValueLookup
) -> MartFilter:
    metric = layer.metric(item.field)
    if metric is not None:
        if item.field not in metrics:
            metrics.append(item.field)  # a filter on a total needs the total
        if item.operator in _TEXT_OPERATORS - {FilterOperator.EQ, FilterOperator.NEQ}:
            raise _StopError(
                Validation(
                    refusal=f"Opérateur {item.operator.value} impossible sur {metric.label}."
                )
            )
        values = item.value if isinstance(item.value, list) else [item.value]
        if not all(isinstance(v, int | float) and not isinstance(v, bool) for v in values):
            raise _StopError(Validation(refusal=f"{metric.label} se filtre sur un nombre."))
        return item
    field_ref = _resolve_axis(layer, item.field, fact)
    found = layer.attribute(field_ref)
    assert found is not None
    dim, attribute = found
    if attribute.pii is not None:
        raise _StopError(
            Validation(
                refusal=f"{attribute.label} est une donnée personnelle : Forja ne filtre pas "
                "sur ses valeurs."
            )
        )
    if item.operator is FilterOperator.NOT_NULL:
        return item.model_copy(update={"field": field_ref, "value": True})
    values = item.value if isinstance(item.value, list) else [item.value]
    if item.operator is FilterOperator.CONTAINS and attribute.data_type != "text":
        raise _StopError(
            Validation(
                refusal=f"« {values[0]} » ne se cherche pas dans {attribute.label.lower()}, "
                "qui n'est pas un texte."
            )
        )
    if item.operator in _LIST_OPERATORS and not isinstance(item.value, list):
        item = item.model_copy(update={"value": values})
    if attribute.data_type == "text":
        if item.operator not in _TEXT_OPERATORS:
            raise _StopError(
                Validation(
                    refusal=f"{attribute.label} est un texte : opérateur "
                    f"{item.operator.value} impossible."
                )
            )
        if item.operator is not FilterOperator.CONTAINS:
            values = [_resolve_text(layer, dim, attribute, str(v), lookup) for v in values]
        else:
            _contained(dim, attribute, str(values[0]), lookup)
    elif attribute.data_type == "number":
        try:
            values = [
                v if isinstance(v, int | float) and not isinstance(v, bool) else float(str(v))
                for v in values
            ]
        except (TypeError, ValueError) as exc:
            raise _StopError(Validation(refusal=f"{attribute.label} attend un nombre.")) from exc
    elif attribute.data_type == "boolean":
        values = [
            v if isinstance(v, bool) else normalize(str(v)) in ("oui", "vrai", "true", "1")
            for v in values
        ]
    value: object = values if isinstance(item.value, list) else values[0]
    return item.model_copy(update={"field": field_ref, "value": value})


def validate_spec(
    spec: MartSpec,
    layer: SemanticLayer,
    lookup: ValueLookup,
    date_ranges: DateRanges | None = None,
) -> Validation:
    try:
        return _validate(spec, layer, lookup, date_ranges)
    except _StopError as stop:
        return stop.outcome


def _overlaps(period: Period, covered: tuple[date, date] | None) -> bool:
    if covered is None:
        return False
    start = period.start or covered[0]
    end = period.end or covered[1]
    return start <= covered[1] and end >= covered[0]


def _main_date(
    spec: MartSpec,
    layer: SemanticLayer,
    candidates: list[SemanticDimension],
    date_ranges: DateRanges | None,
) -> SemanticDimension:
    """The date a period or a grain applies to when the request names none.

    The fact's main date, chosen with the Gold model, unless the period has no data on
    it while another date has: then the user says which date they mean. Without a main
    date and with several dates, too.
    """
    primary = next((d for d in candidates if d.primary), None)
    if primary is None:
        default = layer.default_time_dimension
        primary = next((d for d in candidates if d.name == default), None)
        if primary is None and len(candidates) > 1:
            raise _StopError(Validation(clarification=_which_date(layer, spec, candidates)))
    chosen = primary or candidates[0]
    if spec.period is None or date_ranges is None or len(candidates) < 2:
        return chosen
    if _overlaps(spec.period, date_ranges(chosen.name)):
        return chosen
    others = [
        d for d in candidates if d is not chosen and _overlaps(spec.period, date_ranges(d.name))
    ]
    if others:
        raise _StopError(Validation(clarification=_which_date(layer, spec, [chosen, *others])))
    return chosen


def _which_date(
    layer: SemanticLayer, spec: MartSpec, dates: list[SemanticDimension]
) -> Clarification:
    term = spec.period.label if spec.period and spec.period.label else "période"
    ask = clarification(
        layer,
        term,
        [f"time:{d.name}" for d in dates],
        f"« {term} » : selon quelle date du fait ?",
    )
    assert ask is not None
    return ask


def _validate(
    spec: MartSpec,
    layer: SemanticLayer,
    lookup: ValueLookup,
    date_ranges: DateRanges | None = None,
) -> Validation:
    metrics: list[str] = []
    facts: set[str] = set()
    for name in spec.metrics:
        metric = layer.metric(name)
        if metric is None or metric.hidden:
            raise _unknown(layer, "Métrique", name, _metric_choices(layer))
        if metric.name not in metrics:
            metrics.append(metric.name)
            facts.add(metric.fact)
    if len(facts) > 1:
        raise _StopError(
            Validation(
                refusal="Ces métriques viennent de faits différents "
                f"({', '.join(sorted(facts))}) : demandez-les dans deux data marts."
            )
        )
    fact = facts.pop()
    axes = list(dict.fromkeys(_resolve_axis(layer, a, fact) for a in spec.axes))

    time_dimension = spec.time_dimension
    view = layer.for_fact(fact)
    if spec.time_grain is not None or spec.period is not None or time_dimension is not None:
        candidates = [d for d in view.time_dimensions() if d.fact == fact]
        if not candidates:
            raise _StopError(
                Validation(refusal="Ces mesures n'ont pas de date : pas d'axe temporel possible.")
            )
        if time_dimension is None:
            time_dimension = _main_date(spec, layer, candidates, date_ranges).name
        elif all(d.name != time_dimension for d in candidates):
            raise _unknown(
                layer, "Date", time_dimension, {d.label: f"time:{d.name}" for d in candidates}
            )
    notes: list[str] = []
    time_grain = spec.time_grain
    used = view.dimension(time_dimension) if time_dimension else None
    if (
        time_grain is not None
        and used is not None
        and used.time_level is not None
        and _LEVELS.index(time_grain) < _LEVELS.index(used.time_level)
    ):
        # A year column holds no month: the finest level it has is used, and said.
        notes.append(
            f"Découpage par {_GRAIN_NAMES[used.time_level]} : {used.label.lower()} ne "
            f"donne pas de détail par {_GRAIN_NAMES[time_grain]}."
        )
        time_grain = used.time_level

    if (
        spec.period
        and spec.period.start
        and spec.period.end
        and spec.period.start > spec.period.end
    ):
        raise _StopError(Validation(refusal="La période demandée se termine avant de commencer."))

    filters = [_filter(layer, f, fact, metrics, lookup) for f in spec.filters]
    axes, dropped = _drop_fixed_axes(layer, axes, filters)
    notes += dropped
    notes += _bridged(view, [*axes, *(f.field for f in filters)], metrics)

    outputs = set(metrics) | {a.split(".")[-1] for a in axes} | set(axes)
    if time_grain:
        outputs.add(time_grain.value)
    order_by: list[OrderBy] = []
    for item in spec.order_by:
        field_name = item.field
        if field_name not in outputs:
            metric = layer.metric(field_name)
            if metric is not None and not metric.hidden and metric.fact == fact:
                metrics.append(metric.name)
            else:
                continue  # an order on something absent is dropped, not guessed
        order_by.append(item)

    validated = spec.model_copy(
        update={
            "metrics": metrics,
            "axes": axes,
            "filters": filters,
            "time_dimension": time_dimension,
            "time_grain": time_grain,
            "order_by": order_by,
        }
    )
    return Validation(spec=validated, fact=fact, notes=notes)


def _bridged(view: SemanticLayer, refs: list[str], metrics: list[str]) -> list[str]:
    """A dimension reached through another fact (the product categories of the order a
    review is about) matches a row once per value: a sum would count it several times,
    so only averages and distinct counts read it, and the result says how."""
    bridged = []
    read: list[str] = []
    for ref in refs:
        found = view.attribute(ref)
        if found is not None and found[0].bridge is not None:
            if found[0] not in bridged:
                bridged.append(found[0])
            read.append(found[1].label.lower())
    if not bridged:
        return []
    for name in metrics:
        metric = view.metric(name)
        if metric is not None and metric.kind != "ratio" and metric.aggregation in (
            MetricAggregation.SUM, MetricAggregation.COUNT
        ):  # fmt: skip
            dim = bridged[0]
            raise _StopError(
                Validation(
                    refusal=f"{metric.label} ne se répartit pas par {dim.label.lower()} : une "
                    f"même ligne peut concerner plusieurs {dim.label.lower()}s, la somme la "
                    "compterait plusieurs fois. Une moyenne ou un nombre distinct le peut."
                )
            )
    dim = bridged[0]
    assert dim.bridge is not None
    what = " et ".join(dict.fromkeys(read))
    # In business words, never a table or a column: « La catégorie est celle des produits
    # de la même commande : chaque avis compte une fois par catégorie distincte ».
    members = plural(dim.label.lower())
    shared = next((ENTITY_WORDS[w] for w in name_words(dim.bridge.key) if w in ENTITY_WORDS), None)
    same = (
        ""
        if shared is None
        else f" de la même {shared}"
        if is_feminine(shared)
        else f" du même {shared}"
    )
    counted = metric_entity(view, metrics)
    if is_feminine(what):
        return [
            f"La {what} est celle des {members}{same} : chaque {counted} compte une fois par "
            f"{what} distincte, jamais une fois par {dim.label.lower()}."
        ]
    return [
        f"Le {what} est celui des {members}{same} : chaque {counted} compte une fois par "
        f"{what} distinct, jamais une fois par {dim.label.lower()}."
    ]


def metric_entity(view: SemanticLayer, metrics: list[str]) -> str:
    """What a row of the metric's fact is (« avis » for fct_avis), in words."""
    metric = next((m for m in (view.metric(n) for n in metrics) if m is not None), None)
    if metric is None:
        return "enregistrement"
    words = [w for w in metric.fact.removeprefix("fct_").split("_") if w]
    if not words:
        return "enregistrement"
    # « avis », « prix » are the same in the singular.
    return words[0] if words[0].endswith(("is", "us", "os", "x", "z")) else singular(words[0])


def _fixed_value(item: MartFilter) -> object | None:
    """The single value a filter keeps (``ville = Lyon``, ``ville in [Lyon]``), if any."""
    if item.operator is FilterOperator.EQ and not isinstance(item.value, list):
        return item.value
    if item.operator is FilterOperator.IN and isinstance(item.value, list):
        return item.value[0] if len(item.value) == 1 else None
    return None


def _drop_fixed_axes(
    layer: SemanticLayer, axes: list[str], filters: list[MartFilter]
) -> tuple[list[str], list[str]]:
    """An axis on an attribute a filter pins to one value adds a constant column: a model
    sometimes asks for both (« CA par ville à Lyon »). The axis is removed, and said."""
    fixed = {f.field: v for f in filters if (v := _fixed_value(f)) is not None}
    kept: list[str] = []
    notes: list[str] = []
    for ref in axes:
        if ref not in fixed:
            kept.append(ref)
            continue
        found = layer.attribute(ref)
        label = ref
        if found is not None:
            dim, attribute = found
            label = dim.label if attribute.name == dim.display_attribute else attribute.label
        notes.append(f"Axe « {label} » retiré : le filtre ne garde que {fixed[ref]}.")
    return kept, notes
