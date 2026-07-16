"""
Deterministic rule-based explainer — no LLM calls.
Ported from the prototype with fixed scores (normalized 0-100) and config thresholds.
"""

from dataclasses import dataclass

from app.domain.models import BranchMetrics, Priority

STRENGTH_THRESHOLD = 80
WEAKNESS_THRESHOLD = 60


@dataclass
class Tradeoff:
    trading: list[str]
    gaining: list[str]


def build_explanation(
    branch_name: str,
    rank: int,
    score: int,
    metrics: BranchMetrics,
    priorities: list[Priority],
    all_results: list[dict],
) -> str:
    top = priorities[0]
    second = priorities[1]
    top_score: int = getattr(metrics, top.id)
    second_score: int = getattr(metrics, second.id)

    if rank == 1:
        strengths = []
        if top_score >= STRENGTH_THRESHOLD:
            strengths.append(f"{top.label} ({top_score}/100)")
        if second_score >= STRENGTH_THRESHOLD:
            strengths.append(f"{second.label} ({second_score}/100)")

        weak_priority = next(
            (p for p in priorities if getattr(metrics, p.id) < WEAKNESS_THRESHOLD), None
        )
        if strengths:
            strength_text = " and ".join(strengths)
            if weak_priority:
                weak_val: int = getattr(metrics, weak_priority.id)
                return (
                    f"{branch_name} dominates your top priorities: {strength_text}. "
                    f"While {weak_priority.label.lower()} scores lower ({weak_val}/100), "
                    f"your priority weighting values {top.label.lower()} above all else."
                )
            return (
                f"{branch_name} dominates your top priorities: {strength_text}. "
                f"It delivers comprehensive strength across your priority framework."
            )
        # No clear strengths — still ranked first by weighted average
        if weak_priority:
            weak_val = getattr(metrics, weak_priority.id)
            return (
                f"{branch_name} leads on your weighted priorities. "
                f"While {weak_priority.label.lower()} scores lower ({weak_val}/100), "
                f"your priority weighting values {top.label.lower()} above all else."
            )
        return (
            f"{branch_name} leads on your weighted priorities and delivers "
            f"solid performance across your priority framework."
        )

    if rank == 2:
        competitor = all_results[0]
        gap = competitor["score"] - score
        competitor_top: int = getattr(
            competitor["metrics"], top.id
        )
        return (
            f"{branch_name} trails by {gap} points due to {top.label.lower()} "
            f"scoring {top_score}/100 versus {competitor_top}/100 on your #1 priority. "
            f"Strong performance on {second.label.lower()} ({second_score}/100) keeps it "
            f"competitive, but your weighting system penalizes the gap at the top."
        )

    # rank == 3
    return (
        f"{branch_name} conflicts with your core priorities. "
        f"{top.label} scores only {top_score}/100, creating a structural mismatch "
        f"with your ranked preferences. Choose this only if you're prepared to "
        f"compromise on what you've identified as most important."
    )


def build_tradeoff(
    metrics: BranchMetrics, priorities: list[Priority]
) -> Tradeoff | None:
    trading = [
        p.label for p in priorities if getattr(metrics, p.id) < WEAKNESS_THRESHOLD
    ]
    gaining = [
        p.label for p in priorities if getattr(metrics, p.id) >= STRENGTH_THRESHOLD
    ]
    if not trading or not gaining:
        return None
    return Tradeoff(trading=trading, gaining=gaining)
