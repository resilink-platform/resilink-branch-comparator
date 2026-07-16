from pydantic import BaseModel


class BranchInfo(BaseModel):
    id: str
    label: str
    category: str


class BranchMetrics(BaseModel):
    income: int
    procedures: int
    workLife: int
    superSpec: int
    prestige: int


class BranchContent(BaseModel):
    insight: str
    shadow_reality: str


class Priority(BaseModel):
    id: str
    label: str
    iconKey: str
