"""Semantic layer: business names over the applied Gold model.

- Metrics: an aggregate of a fact column (sum, count, count distinct, min, max) or a
  ratio of two metrics. Non-additive values (unit price, average basket) are always
  ratios of additive metrics, never averages of averages.
- Dimensions: a Gold dimension joined to a fact, the degenerate dimensions kept on
  the fact, or a role of the date dimension (one per date key of the fact).
- Labels, descriptions and synonyms are in French; an engineer edits them through
  overrides, which survive regeneration.

References: a metric by its name (``montant``), an attribute as
``dimension.attribute`` (``client.ville``), a time dimension by its name
(``date_commande``).
"""

from __future__ import annotations

from datetime import datetime
from enum import StrEnum
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field

from forja_core.profiling.models import PiiType


class Additivity(StrEnum):
    ADDITIVE = "additive"
    SEMI_ADDITIVE = "semi_additive"
    NON_ADDITIVE = "non_additive"


class MetricFormat(StrEnum):
    CURRENCY = "currency"
    INTEGER = "integer"
    DECIMAL = "decimal"
    PERCENT = "percent"


class MetricAggregation(StrEnum):
    SUM = "sum"
    COUNT = "count"
    COUNT_DISTINCT = "count_distinct"
    MIN = "min"
    MAX = "max"


class TimeGrain(StrEnum):
    DAY = "jour"
    WEEK = "semaine"
    MONTH = "mois"
    QUARTER = "trimestre"
    YEAR = "annee"


class Metric(BaseModel):
    name: str
    label: str
    description: str = ""
    fact: str
    kind: Literal["aggregate", "ratio"] = "aggregate"
    aggregation: MetricAggregation | None = None
    column: str | None = Field(default=None, description="Fact column aggregated")
    numerator: str | None = Field(default=None, description="Ratio: metric name")
    denominator: str | None = Field(default=None, description="Ratio: metric name")
    formula: str = Field(description="Readable definition, e.g. sum(montant) / sum(quantite)")
    additivity: Additivity
    non_additive_dimensions: list[str] = Field(
        default_factory=list, description="Semi-additive: dimensions it must not be summed over"
    )
    unit: str | None = None
    format: MetricFormat = MetricFormat.DECIMAL
    synonyms: list[str] = Field(default_factory=list)
    hidden: bool = False
    default: bool = Field(default=False, description="Always offered to the agent")
    entity: str | None = Field(
        default=None,
        description="Count of an entity: the dimension whose members it counts (distinct "
        "keys of the fact, the unknown member left out)",
    )
    parts: list[str] = Field(
        default_factory=list,
        description="Metrics this total is the sum of in the source (total = payant + "
        "gratuit): the preview measures the gap when the source disagrees with itself",
    )
    technical: bool = Field(
        default=False,
        description="Shown to engineers only (the number of fact rows): analysts and the "
        "agent do not see it",
    )
    interval: list[str] | None = Field(
        default=None,
        min_length=2,
        max_length=2,
        description="Days from the first date key column of the fact to the second (a "
        "delivery delay); rows missing either date are left out of it",
    )
    proposed: bool = Field(
        default=False,
        description="Derived by Forja (a delay between two dates): an engineer validates it",
    )
    about: str | None = Field(
        default=None,
        description="Dimension the metric is about though it does not count it (a delivery "
        "to the customer): « par État » is then the customer's state",
    )


class Attribute(BaseModel):
    name: str
    column: str = Field(description="Column of the dimension table (or of the fact)")
    label: str
    description: str = ""
    data_type: Literal["text", "number", "date", "boolean"] = "text"
    pii: PiiType | None = Field(default=None, description="Personal data: never shown in clear")
    synonyms: list[str] = Field(default_factory=list)
    hidden: bool = False
    filterable: bool = Field(
        default=False, description="Values can be resolved locally to filter on them"
    )
    facts: list[str] = Field(
        default_factory=list,
        description="Degenerate attribute shared by several facts: the facts holding the "
        "column (empty: every fact of the dimension)",
    )
    fallback: str | None = Field(
        default=None,
        description="Attribute of the same dimension read when this one is empty (the "
        "original category when its translation is missing)",
    )
    value_labels: dict[str, str] = Field(
        default_factory=dict,
        description="Readable label of coded values (credit_card → Carte de crédit), shown "
        "in charts, tables and exports; filters still read the stored value",
    )


class Hierarchy(BaseModel):
    name: str
    label: str
    levels: list[str] = Field(description="Attribute names, from the coarsest to the finest")


class Bridge(BaseModel):
    """How a fact reaches a dimension of another fact through a shared key: a review of
    an order reaches the products of the order through the order lines. Each row of the
    fact is matched once per distinct value read (never once per line of the other
    fact), so sums would count it several times: only non-additive questions use it."""

    fact: str = Field(description="Fact holding the foreign key of the dimension")
    key: str = Field(description="Column shared by both facts (the header key)")
    fact_key: str = Field(description="Foreign key column of the dimension in that fact")


class DimensionLink(BaseModel):
    """Another fact using the same dimension (a conformed dimension)."""

    fact: str
    fact_key: str | None = None
    primary: bool = False
    bridge: Bridge | None = None


class SemanticDimension(BaseModel):
    name: str
    label: str
    description: str = ""
    kind: Literal["standard", "degenerate", "time"]
    fact: str
    table: str = Field(description="Gold table: dim_*, dim_date, or the fact (degenerate)")
    fact_key: str | None = Field(default=None, description="Foreign key column of the fact")
    table_key: str | None = Field(default=None, description="Key column of the dimension")
    display_attribute: str | None = Field(
        default=None, description="Attribute used when the dimension is asked for by name"
    )
    historized: bool = Field(
        default=False, description="SCD2: attributes as they were at the fact date"
    )
    time_level: TimeGrain | None = Field(
        default=None,
        description="Time dimension: the finest level it holds (annee for a year column)",
    )
    column: str | None = Field(
        default=None,
        description="Time dimension: the fact column it reads, shown in details only",
    )
    primary: bool = Field(
        default=False,
        description="Time dimension: the main date of its fact, the one a period filters on",
    )
    attributes: list[Attribute] = Field(default_factory=list)
    hierarchies: list[Hierarchy] = Field(default_factory=list)
    synonyms: list[str] = Field(default_factory=list)
    hidden: bool = False
    links: list[DimensionLink] = Field(
        default_factory=list,
        description="Other facts using this dimension, with their key (conformed dimension)",
    )
    bridge: Bridge | None = Field(
        default=None, description="Set on a layer projected onto a fact reached by a bridge"
    )

    def attribute(self, name: str) -> Attribute | None:
        return next((a for a in self.attributes if a.name == name), None)

    def link(self, fact: str) -> DimensionLink | None:
        if fact == self.fact:
            return DimensionLink(
                fact=fact, fact_key=self.fact_key, primary=self.primary, bridge=self.bridge
            )
        return next((link for link in self.links if link.fact == fact), None)

    def serves(self, fact: str) -> bool:
        return self.link(fact) is not None

    def facts(self) -> list[str]:
        return [self.fact, *(link.fact for link in self.links)]

    def table_of(self, attribute: Attribute) -> str:
        """The Gold table holding an attribute: a degenerate attribute shared by some facts
        only is read from one of them."""
        if self.kind == "degenerate" and attribute.facts and self.table not in attribute.facts:
            return attribute.facts[0]
        return self.table

    def available(self, attribute: Attribute, fact: str) -> bool:
        return self.serves(fact) and (not attribute.facts or fact in attribute.facts)

    def for_fact(self, fact: str) -> SemanticDimension:
        """This dimension as seen from ``fact``: its key, main date flag and bridge."""
        link = self.link(fact)
        if link is None:
            return self
        return self.model_copy(
            update={
                "fact": fact,
                "fact_key": link.fact_key,
                "primary": link.primary,
                "bridge": link.bridge,
                "links": [],
                "attributes": [a for a in self.attributes if not a.facts or fact in a.facts],
            }
        )


class SemanticLayer(BaseModel):
    id: str
    project_id: str
    version: int
    gold_plan_version: int
    created_at: datetime
    created_by: str | None = None
    metrics: list[Metric] = Field(default_factory=list)
    dimensions: list[SemanticDimension] = Field(default_factory=list)
    default_time_dimension: str | None = None
    overrides: list[SemanticOverride] = Field(
        default_factory=list, description="Manual edits applied on top of the generated layer"
    )

    def metric(self, name: str) -> Metric | None:
        return next((m for m in self.metrics if m.name == name), None)

    def dimension(self, name: str) -> SemanticDimension | None:
        return next((d for d in self.dimensions if d.name == name), None)

    def attribute(self, ref: str) -> tuple[SemanticDimension, Attribute] | None:
        dimension_name, _, attribute_name = ref.partition(".")
        dim = self.dimension(dimension_name)
        if dim is None:
            return None
        attribute = dim.attribute(attribute_name or (dim.display_attribute or ""))
        return None if attribute is None else (dim, attribute)

    def time_dimensions(self) -> list[SemanticDimension]:
        return [d for d in self.dimensions if d.kind == "time" and not d.hidden]

    def for_fact(self, fact: str) -> SemanticLayer:
        """The layer as seen from one fact: each dimension it uses carries that fact's
        key (and bridge); the others are left out. Compilation reads this view."""
        return self.model_copy(
            update={"dimensions": [d.for_fact(fact) for d in self.dimensions if d.serves(fact)]}
        )

    def content(self) -> dict[str, object]:
        """What a regeneration compares to decide whether a new version is needed."""
        return self.model_dump(
            mode="json", include={"metrics", "dimensions", "default_time_dimension", "overrides"}
        )


class SemanticOverride(BaseModel):
    """A manual edit of one element; ``None`` keeps the generated value."""

    model_config = ConfigDict(extra="forbid")

    target: str = Field(
        description="metric:<name>, dimension:<name> or attribute:<dimension>.<attribute>",
        pattern=r"^(metric|dimension|attribute):[a-z0-9_]+(\.[a-z0-9_]+)?$",
    )
    label: str | None = Field(default=None, min_length=1, max_length=120)
    description: str | None = Field(default=None, max_length=500)
    synonyms: list[str] | None = Field(
        default=None, description="Replaces the generated synonyms when set"
    )
    add_synonyms: list[str] = Field(default_factory=list, description="Added to the synonyms")
    hidden: bool | None = None
    validated: bool | None = Field(
        default=None, description="Metric proposed by Forja: validated by an engineer"
    )
    value_labels: dict[str, str] | None = Field(
        default=None,
        description="Attribute: readable labels of coded values, merged into the generated "
        "ones (an empty label restores the stored value)",
    )
    updated_by: str | None = None
    updated_at: datetime | None = None


class SemanticPatch(BaseModel):
    model_config = ConfigDict(extra="forbid")

    overrides: list[SemanticOverride] = Field(min_length=1)


class SynonymProposal(BaseModel):
    id: str
    project_id: str
    target: str = Field(description="metric:<name>, dimension:<name> or attribute:<dim>.<attr>")
    synonym: str
    proposed_by: str
    origin: Literal["analyst", "dictionary"] = Field(
        default="analyst",
        description="dictionary: a French word for an English name, proposed by Forja",
    )
    status: Literal["pending", "accepted", "rejected"] = "pending"
    reviewed_by: str | None = None
    mart_request_id: str | None = None
    created_at: datetime
    reviewed_at: datetime | None = None


class SynonymProposalCreate(BaseModel):
    model_config = ConfigDict(extra="forbid")

    target: str = Field(pattern=r"^(metric|dimension|attribute):[a-z0-9_]+(\.[a-z0-9_]+)?$")
    synonym: str = Field(min_length=2, max_length=80)
    mart_request_id: str | None = None


SemanticLayer.model_rebuild()
