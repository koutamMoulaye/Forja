"""Manual case 2, batch 4 (MT-60 to MT-72): wrong results found in the manual test of the
built model, derived delays, a semantic layer that reads like the business, and the
answers in the conversation. On the synthetic marketplace (tests.fixtures.marketplace).
"""

from __future__ import annotations

import re
from collections.abc import Iterator
from typing import Any

import pytest

from forja_api.state import AppState
from forja_core.agent.models import ClarificationAnswer, MartIteration
from forja_core.agent.suggestions import _candidates
from forja_core.auth.models import Principal, Role, User
from forja_core.jobs.models import JobStatus, JobType, RunRequest
from forja_core.models import Project, ProjectCreate
from forja_core.semantic.models import Additivity, SemanticLayer, SemanticOverride
from forja_core.semantic.service import visible
from forja_core.utils import utcnow
from tests.agent_eval.run import EVAL_USER, _wait
from tests.fixtures import marketplace as mp
from tests.shop import shop_settings

DATA = mp.build()
_HASH = re.compile(r"\b[0-9a-f]{32}\b")


def _run(state: AppState, project: Project, job_type: JobType) -> None:
    job = state.executor.create(project.id, RunRequest(type=job_type))
    state.runner.submit(job.id)
    done = state.catalog.get_job(job.id)
    assert done.status is JobStatus.SUCCEEDED, state.catalog.job_logs(job.id)


@pytest.fixture(scope="module")
def case(tmp_path_factory: pytest.TempPathFactory) -> Iterator[tuple[AppState, Project]]:
    root = tmp_path_factory.mktemp("manual_case_2_batch_4")
    state = AppState.build(shop_settings(root, agent_today="2025-01-15"))
    project = state.catalog.create_project(ProjectCreate(name="Cas 2, lot 4"))
    for path in mp.write(root / "files", DATA):
        state.ingestion.ingest_file(project.id, path, path.name)
    _run(state, project, JobType.BUILD_SILVER)
    for relation in state.catalog.list_relations(project.id):
        state.relations.confirm(relation.id)
    state.gold.propose(project.id, use_llm=False)
    state.gold.approve(project.id)
    _run(state, project, JobType.BUILD_GOLD)
    yield state, project
    state.close()


def _ask(
    state: AppState, project: Project, question: str, principal: Principal = EVAL_USER
) -> MartIteration:
    request, job = state.marts.create(project.id, principal, question)
    latest = _wait(state, request, job.id).latest
    assert latest is not None
    return latest


def _rows(iteration: MartIteration) -> list[dict[str, Any]]:
    assert iteration.preview is not None, iteration
    return list(iteration.preview.rows)


def _layer(state: AppState, project: Project) -> SemanticLayer:
    return state.semantic.current(project.id)


# --- P0: wrong results ---------------------------------------------------------------------


def test_mt60_a_qualified_state_reads_the_entity_named(case: tuple[AppState, Project]) -> None:
    state, project = case
    french = _ask(state, project, "Chiffre d'affaires par État du client en 2017")
    english = _ask(state, project, "Chiffre d'affaires par customer state en 2017")
    assert french.spec is not None and french.spec.axes == ["client.customer_state"]
    assert french.spec.filters == []
    # Both wordings give the same result, the one of the files.
    assert _rows(french) == _rows(english)
    totals = {r["customer_state"]: round(float(r["price"]), 2) for r in _rows(french)}
    assert totals == DATA.revenue_by_state(2017)
    status = _ask(state, project, "Chiffre d'affaires par état de la commande en 2017")
    assert status.spec is not None and status.spec.axes == ["commande.order_status"]
    assert status.spec.metrics == ["price"]  # « de la commande » is not a count of orders


def test_mt60_an_unqualified_state_is_a_question(case: tuple[AppState, Project]) -> None:
    state, project = case
    asked = _ask(state, project, "Chiffre d'affaires par État en 2017")
    assert asked.status == "clarification" and asked.clarification is not None
    refs = [o.ref for o in asked.clarification.options]
    assert "attribute:client.customer_state" in refs and "attribute:commande.order_status" in refs


def test_mt60_value_options_say_whose_value_they_are(case: tuple[AppState, Project]) -> None:
    state, project = case
    asked = _ask(state, project, "Chiffre d'affaires de SP en 2017")
    assert asked.status == "clarification" and asked.clarification is not None
    labels = {o.label for o in asked.clarification.options}
    assert {"SP (État du client)", "SP (État du vendeur)"} <= labels


def test_mt60_an_answer_typed_as_a_whole_question_is_that_question(
    case: tuple[AppState, Project],
) -> None:
    """The conversation of the manual test: « SP c'est quel état ? », then the whole
    question typed again. Nothing of the aside carries over."""
    state, project = case
    request, job = state.marts.create(
        project.id, EVAL_USER, "Chiffre d'affaires par État du client en 2017"
    )
    _wait(state, request, job.id)
    request, job = state.marts.refine(request.id, EVAL_USER, "SP c'est quel état ?")
    asked = _wait(state, request, job.id).latest
    assert asked is not None and asked.status == "clarification"
    request, job = state.marts.answer(
        request.id,
        EVAL_USER,
        ClarificationAnswer(text="Chiffre d'affaires par État du client en 2017"),
    )
    done = _wait(state, request, job.id)
    latest = done.latest
    assert latest is not None and latest.status == "previewed", latest
    assert latest.effective == "Chiffre d'affaires par État du client en 2017"
    assert latest.spec is not None and latest.spec.filters == []
    assert len(_rows(latest)) == len(DATA.revenue_by_state(2017))
    assert done.bindings == {}


def test_mt61_a_first_name_is_never_a_town_that_looks_like_it(
    case: tuple[AppState, Project],
) -> None:
    state, project = case
    answer = _ask(state, project, "Chiffre d'affaires du client Maria")
    assert answer.status == "refused", answer
    assert answer.refusal is not None and "noms de clients" in answer.refusal
    assert "maripa" not in (answer.refusal or "")
    # The town itself, written in full, is still a filter.
    town = _ask(state, project, "Chiffre d'affaires à maripa")
    assert town.status in ("previewed", "clarification")
    if town.clarification is not None:
        assert all("maripa" in o.label for o in town.clarification.options)


def test_mt62_identifiers_are_never_shown_raw_to_an_analyst(
    case: tuple[AppState, Project],
) -> None:
    state, project = case
    analyst = Principal(
        user=User(id="ana", email="ana@exemple.fr", is_admin=False, created_at=utcnow()),
        via="password",
        roles={project.id: Role.ANALYST},
    )
    answer = _ask(state, project, "Top 5 des clients par chiffre d'affaires", analyst)
    rows = _rows(answer)
    assert rows and all(str(r["customer_unique_id"]).startswith("Client ") for r in rows)
    assert not any(_HASH.search(str(r["customer_unique_id"])) for r in rows)
    assert answer.preview is not None and answer.preview.insight is not None
    assert not _HASH.search(answer.preview.insight.sentence)
    # An engineer still reads them; the sentence never quotes one.
    engineer = _ask(state, project, "Top 5 des clients par chiffre d'affaires")
    assert all(_HASH.fullmatch(str(r["customer_unique_id"])) for r in _rows(engineer))
    assert engineer.preview is not None and engineer.preview.insight is not None
    assert not _HASH.search(engineer.preview.insight.sentence)


# --- P1: delays ------------------------------------------------------------------------------


def test_mt63_delays_between_two_dates_are_proposed(case: tuple[AppState, Project]) -> None:
    state, project = case
    layer = _layer(state, project)
    delays = {m.name: m for m in layer.metrics if m.interval or m.proposed}
    assert {"delai_livraison", "delai_livraison_estime", "retard_livraison"} <= set(delays)
    delay = delays["delai_livraison"]
    assert delay.proposed and delay.unit == "jours" and delay.about == "client"
    assert delay.additivity is Additivity.NON_ADDITIVE
    assert {"délai", "durée de livraison", "temps de livraison"} <= set(delay.synonyms)
    assert "retard" in delays["retard_livraison"].synonyms
    # Validated by an engineer: no longer proposed.
    state.semantic.patch(
        project.id,
        [SemanticOverride(target="metric:delai_livraison", validated=True)],
        by="eng",
    )
    validated = next(m for m in _layer(state, project).metrics if m.name == "delai_livraison")
    assert not validated.proposed


def test_mt64_average_delivery_delay_by_state_without_a_model(
    case: tuple[AppState, Project],
) -> None:
    state, project = case
    answer = _ask(state, project, "Délai moyen de livraison par État")
    assert answer.status == "previewed" and answer.path is not None
    assert answer.path.value == "parser"
    assert answer.spec is not None
    assert answer.spec.metrics == ["delai_livraison"]
    assert answer.spec.axes == ["client.customer_state"]
    expected, missing = DATA.delivery_days_by_state()
    got = {r["customer_state"]: round(float(r["delai_livraison"]), 4) for r in _rows(answer)}
    assert got == expected
    assert answer.preview is not None
    control = next(c for c in answer.preview.controls if c.code == "interval_rows")
    assert control.details["excluded"] == missing > 0


# --- P1: semantic layer ----------------------------------------------------------------------


def test_mt65_translated_category_is_the_main_label(case: tuple[AppState, Project]) -> None:
    state, project = case
    product = _layer(state, project).dimension("produit")
    assert product is not None
    english = product.attribute("product_category_name_english")
    original = product.attribute("product_category_name")
    assert english is not None and original is not None
    assert english.label == "Catégorie" and "catégorie" in english.synonyms
    assert original.label == "Catégorie (langue d'origine)"
    assert english.fallback == "product_category_name"


def test_mt66_a_sum_is_never_a_unit_price_and_average_price_is_proposed(
    case: tuple[AppState, Project],
) -> None:
    state, project = case
    proposals = state.catalog.list_synonym_proposals(project.id)
    offered = {p.synonym.lower() for p in proposals if p.target == "metric:price"}
    assert not offered & {"prix", "tarif", "prix catalogue"}
    answer = _ask(state, project, "Prix moyen par catégorie")
    assert answer.spec is not None and answer.spec.metrics == ["prix_moyen"]
    got = {
        r["product_category_name_english"] or "Inconnu": round(float(r["prix_moyen"]), 2)
        for r in _rows(answer)
    }
    assert got == DATA.average_price_by_category()
    assert mp.UNTRANSLATED in got  # its own name when the translation is missing


def test_mt67_technical_counts_are_never_offered(case: tuple[AppState, Project]) -> None:
    state, project = case
    layer = visible(_layer(state, project))
    # A technical count stays only as the hidden part of an average.
    assert all(m.hidden for m in layer.metrics if m.technical)
    asked = list(_candidates(layer, 2018))
    assert not any("enregistrements" in s.lower() for s in asked)


def test_mt68_descriptive_numbers_hidden_identifiers_named(
    case: tuple[AppState, Project],
) -> None:
    state, project = case
    product = _layer(state, project).dimension("produit")
    assert product is not None
    hidden = {a.name for a in product.attributes if a.hidden}
    assert {"product_weight_g", "product_photos_qty", "product_length_cm"} <= hidden
    identifier = product.attribute("product_id")
    assert identifier is not None and identifier.label == "Identifiant produit"


def test_mt69_coded_values_read_with_a_label(case: tuple[AppState, Project]) -> None:
    state, project = case
    order = _layer(state, project).dimension("commande")
    assert order is not None
    payment = order.attribute("payment_type")
    assert payment is not None
    assert payment.value_labels["credit_card"] == "Carte de crédit"
    assert payment.value_labels["debit_card"] == "Carte de débit"
    state.semantic.patch(
        project.id,
        [
            SemanticOverride(
                target="attribute:commande.payment_type", value_labels={"voucher": "Bon"}
            )
        ],
        by="eng",
    )
    rows = _rows(_ask(state, project, "Montant total payé par mode de paiement"))
    shown = {r["payment_type"] for r in rows}
    assert {"Carte de crédit", "Carte de débit", "Bon"} <= shown
    assert "credit_card" not in shown
    # Filters still read the stored value.
    filtered = _ask(state, project, "Montant total payé par carte de crédit")
    if filtered.spec is not None and filtered.spec.filters:
        assert filtered.spec.filters[0].value == "credit_card"


# --- P2: the answer in the conversation --------------------------------------------------------


def test_mt70_plural_of_a_compound_label(case: tuple[AppState, Project]) -> None:
    state, project = case
    answer = _ask(state, project, "Montant total payé par mode de paiement")
    assert answer.preview is not None and answer.preview.insight is not None
    assert "modes de paiement" in answer.preview.insight.sentence
    assert "mode de paiements" not in answer.preview.insight.sentence


def test_mt71_notes_and_titles_in_business_words(case: tuple[AppState, Project]) -> None:
    state, project = case
    answer = _ask(state, project, "Note moyenne des avis par catégorie")
    assert answer.summary is not None
    assert "fct_" not in answer.summary and "order_id" not in answer.summary
    assert "produits de la même commande" in answer.summary
