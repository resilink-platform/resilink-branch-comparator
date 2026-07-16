import pytest
from app.core.explainer import (
    STRENGTH_THRESHOLD,
    WEAKNESS_THRESHOLD,
    build_tradeoff,
    build_explanation,
)
from app.domain.models import BranchMetrics, Priority

_PRIORITIES = [
    Priority(id="income", label="Income Potential", iconKey="TrendingUp"),
    Priority(id="procedures", label="Procedure Exposure", iconKey="Activity"),
    Priority(id="workLife", label="Work-Life Balance", iconKey="Heart"),
    Priority(id="superSpec", label="Super-Specialty Options", iconKey="Award"),
    Priority(id="prestige", label="Prestige/Recognition", iconKey="BookOpen"),
]


def _m(**kw) -> BranchMetrics:
    defaults = dict(income=70, procedures=70, workLife=70, superSpec=70, prestige=70)
    defaults.update(kw)
    return BranchMetrics(**defaults)


# --- build_tradeoff ---

def test_tradeoff_null_when_no_weaknesses():
    """All dims >= WEAKNESS_THRESHOLD → nothing being traded → None."""
    m = _m(income=70, procedures=70, workLife=70, superSpec=70, prestige=70)
    assert build_tradeoff(m, _PRIORITIES) is None


def test_tradeoff_null_when_no_strengths():
    """All dims < STRENGTH_THRESHOLD → nothing being gained → None."""
    m = _m(income=50, procedures=50, workLife=50, superSpec=50, prestige=50)
    assert build_tradeoff(m, _PRIORITIES) is None


def test_tradeoff_returned_when_both_exist():
    m = _m(income=85, procedures=40, workLife=85, superSpec=40, prestige=70)
    result = build_tradeoff(m, _PRIORITIES)
    assert result is not None
    assert "Procedure Exposure" in result.trading
    assert "Super-Specialty Options" in result.trading
    assert "Income Potential" in result.gaining
    assert "Work-Life Balance" in result.gaining


def test_tradeoff_uses_correct_thresholds():
    """Boundary: exactly at WEAKNESS_THRESHOLD is NOT traded; below it is."""
    m_boundary = _m(income=WEAKNESS_THRESHOLD, procedures=STRENGTH_THRESHOLD)
    result = build_tradeoff(m_boundary, _PRIORITIES)
    # income == 60 → not < 60 → not in trading
    if result:
        assert "Income Potential" not in result.trading

    m_below = _m(income=WEAKNESS_THRESHOLD - 1, procedures=STRENGTH_THRESHOLD)
    result2 = build_tradeoff(m_below, _PRIORITIES)
    assert result2 is not None
    assert "Income Potential" in result2.trading


# --- build_explanation ---

def _all_results(scores: list[int]) -> list[dict]:
    names = ["A", "B", "C"]
    return [
        {"name": names[i], "score": scores[i], "metrics": _m()}
        for i in range(len(scores))
    ]


def test_rank1_explanation_mentions_branch():
    m = _m(income=85)
    results = _all_results([80, 70, 60])
    expl = build_explanation("Orthopedics", 1, 80, m, _PRIORITIES, results)
    assert "Orthopedics" in expl


def test_rank2_shows_gap():
    m = _m(income=70)
    results = _all_results([85, 70, 60])
    expl = build_explanation("Radiology", 2, 70, m, _PRIORITIES, results)
    assert "15" in expl  # gap = 85 - 70


def test_rank3_mentions_conflict():
    m = _m(income=50)
    results = _all_results([85, 70, 50])
    expl = build_explanation("Psychiatry", 3, 50, m, _PRIORITIES, results)
    assert "conflicts" in expl.lower() or "mismatch" in expl.lower() or "compromise" in expl.lower()
