import pytest
from app.core.scorer import compute_score
from app.domain.models import BranchMetrics

_ORDER = ["income", "procedures", "workLife", "superSpec", "prestige"]
_ORDER_REVERSED = ["prestige", "superSpec", "workLife", "procedures", "income"]


def _make_metrics(**kwargs) -> BranchMetrics:
    defaults = dict(income=0, procedures=0, workLife=0, superSpec=0, prestige=0)
    defaults.update(kwargs)
    return BranchMetrics(**defaults)


def test_all_100_scores_100():
    m = _make_metrics(income=100, procedures=100, workLife=100, superSpec=100, prestige=100)
    assert compute_score(m, _ORDER) == 100


def test_all_50_scores_50():
    m = _make_metrics(income=50, procedures=50, workLife=50, superSpec=50, prestige=50)
    assert compute_score(m, _ORDER) == 50


def test_all_50_order_independent():
    m = _make_metrics(income=50, procedures=50, workLife=50, superSpec=50, prestige=50)
    assert compute_score(m, _ORDER) == compute_score(m, _ORDER_REVERSED)


def test_weighting_shifts_ranking():
    """Income-heavy branch beats procedure-heavy branch when income is #1 priority."""
    income_heavy = _make_metrics(income=90, procedures=40, workLife=50, superSpec=50, prestige=50)
    procedure_heavy = _make_metrics(income=40, procedures=90, workLife=50, superSpec=50, prestige=50)

    order_income_first = ["income", "procedures", "workLife", "superSpec", "prestige"]
    order_procedures_first = ["procedures", "income", "workLife", "superSpec", "prestige"]

    assert compute_score(income_heavy, order_income_first) > compute_score(procedure_heavy, order_income_first)
    assert compute_score(procedure_heavy, order_procedures_first) > compute_score(income_heavy, order_procedures_first)


def test_score_bounded_0_100():
    m = _make_metrics(income=100, procedures=100, workLife=100, superSpec=100, prestige=100)
    score = compute_score(m, _ORDER)
    assert 0 <= score <= 100


def test_score_is_int():
    m = _make_metrics(income=75, procedures=80, workLife=60, superSpec=70, prestige=65)
    assert isinstance(compute_score(m, _ORDER), int)
