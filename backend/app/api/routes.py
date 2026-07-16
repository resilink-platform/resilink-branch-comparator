import logging

from fastapi import APIRouter, Depends, HTTPException, Request

from app.api.schemas import (
    BranchOut,
    BranchResult,
    CompareRequest,
    CompareResponse,
    ConfigResponse,
    PriorityOut,
    TradeoffOut,
)
from app.core.explainer import build_explanation, build_tradeoff
from app.core.scorer import compute_score
from app.data.repository import BranchRepository, get_repository

logger = logging.getLogger(__name__)

router = APIRouter()


def _get_limiter():
    from app.main import limiter
    return limiter


@router.get("/health")
async def health() -> dict:
    return {"status": "ok"}


@router.get("/api/v1/config", response_model=ConfigResponse)
async def get_config(repo: BranchRepository = Depends(get_repository)) -> ConfigResponse:
    return ConfigResponse(
        branches=[BranchOut(id=b.id, label=b.label, category=b.category) for b in repo.list_branches()],
        priorities=[PriorityOut(**p.model_dump()) for p in repo.list_priorities()],
    )


@router.post("/api/v1/compare", response_model=CompareResponse)
async def compare(
    request: Request,
    body: CompareRequest,
    repo: BranchRepository = Depends(get_repository),
) -> CompareResponse:
    known_ids = {b.id for b in repo.list_branches()}
    unknown = [b for b in body.branches if b not in known_ids]
    if unknown:
        raise HTTPException(
            status_code=422,
            detail=f"Unknown branch id(s): {', '.join(unknown)}",
        )

    priorities = repo.list_priorities()
    priority_map = {p.id: p for p in priorities}
    ordered_priorities = [priority_map[pid] for pid in body.priorityOrder]

    scored: list[dict] = []
    for branch_id in body.branches:
        branch = repo.get_branch(branch_id)
        metrics = repo.get_metrics(branch_id)
        score = compute_score(metrics, body.priorityOrder)
        scored.append({"id": branch_id, "label": branch.label, "score": score, "metrics": metrics})

    scored.sort(key=lambda x: x["score"], reverse=True)

    results: list[BranchResult] = []
    for rank_idx, item in enumerate(scored):
        rank = rank_idx + 1
        metrics = item["metrics"]
        content = repo.get_content(item["id"])

        tradeoff_obj = build_tradeoff(metrics, ordered_priorities)
        tradeoff_out = (
            TradeoffOut(trading=tradeoff_obj.trading, gaining=tradeoff_obj.gaining)
            if tradeoff_obj
            else None
        )

        explanation = build_explanation(
            branch_name=item["label"],
            rank=rank,
            score=item["score"],
            metrics=metrics,
            priorities=ordered_priorities,
            all_results=scored,
        )

        results.append(
            BranchResult(
                id=item["id"],
                label=item["label"],
                score=item["score"],
                rank=rank,
                stars=min(5, round(item["score"] / 20)),
                explanation=explanation,
                tradeoff=tradeoff_out,
                insight=content.insight,
                shadowReality=content.shadow_reality,
            )
        )

    top_priority_label = ordered_priorities[0].label
    logger.info(
        "compare completed branches=%s top_priority=%s scores=%s",
        body.branches,
        top_priority_label,
        [r.score for r in results],
    )

    return CompareResponse(topPriorityLabel=top_priority_label, results=results)
