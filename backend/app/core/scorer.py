"""
Branch scoring — normalized weighted average.

Rank weights: rank-1 → 5, rank-2 → 4, ..., rank-5 → 1  (sum = 15)
normalized_weight_i = rank_weight_i / 15
score = round(sum(metric_i * normalized_weight_i))

Metrics are 0-100, so scores are a true 0-100 range.
(The prototype used totalScore/300*100 which could exceed 100 — this fixes that bug.)
"""

from app.domain.models import BranchMetrics

_RANK_WEIGHTS = [5, 4, 3, 2, 1]
_WEIGHT_SUM = sum(_RANK_WEIGHTS)  # 15


def compute_score(metrics: BranchMetrics, priority_order: list[str]) -> int:
    """
    priority_order: list of 5 dimension IDs in rank order (index 0 = most important).
    Returns an integer 0-100.
    """
    total = 0.0
    for rank_idx, dim_id in enumerate(priority_order):
        metric_value: int = getattr(metrics, dim_id)
        weight = _RANK_WEIGHTS[rank_idx] / _WEIGHT_SUM
        total += metric_value * weight
    return round(total)
