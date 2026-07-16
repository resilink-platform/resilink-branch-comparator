from pydantic import BaseModel, field_validator

_KNOWN_PRIORITY_IDS = {"income", "procedures", "workLife", "superSpec", "prestige"}


class CompareRequest(BaseModel):
    priorityOrder: list[str]
    branches: list[str]

    @field_validator("priorityOrder")
    @classmethod
    def validate_priority_order(cls, v: list[str]) -> list[str]:
        if set(v) != _KNOWN_PRIORITY_IDS or len(v) != 5:
            raise ValueError(
                "priorityOrder must be a permutation of: "
                + ", ".join(sorted(_KNOWN_PRIORITY_IDS))
            )
        return v

    @field_validator("branches")
    @classmethod
    def validate_branches_count(cls, v: list[str]) -> list[str]:
        if len(v) != 3:
            raise ValueError("branches must contain exactly 3 entries")
        if len(set(v)) != 3:
            raise ValueError("branches must be 3 distinct specialty ids")
        return v


class TradeoffOut(BaseModel):
    trading: list[str]
    gaining: list[str]


class BranchOut(BaseModel):
    id: str
    label: str
    category: str


class BranchResult(BaseModel):
    id: str
    label: str
    score: int
    rank: int
    stars: int
    explanation: str
    tradeoff: TradeoffOut | None
    insight: str
    shadowReality: str


class CompareResponse(BaseModel):
    topPriorityLabel: str
    results: list[BranchResult]


class PriorityOut(BaseModel):
    id: str
    label: str
    iconKey: str


class ConfigResponse(BaseModel):
    branches: list[BranchOut]
    priorities: list[PriorityOut]
