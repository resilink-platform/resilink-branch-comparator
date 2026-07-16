"""
Branch data repository abstraction.

Current implementation: StaticBranchRepository — loads JSON seeds from disk at startup.

Future implementation: Replace with PostgresBranchRepository that pulls RRIS-derived
scores from the database. The interface (list_branches, get_branch, get_metrics,
get_content, list_priorities) must stay identical so core/ and api/ require zero changes.
"""

import json
from abc import ABC, abstractmethod
from pathlib import Path

from app.domain.models import BranchContent, BranchInfo, BranchMetrics, Priority

_DATA_DIR = Path(__file__).parent


class BranchRepository(ABC):
    @abstractmethod
    def list_branches(self) -> list[BranchInfo]:
        ...

    @abstractmethod
    def get_branch(self, id: str) -> BranchInfo | None:
        ...

    @abstractmethod
    def get_metrics(self, id: str) -> BranchMetrics | None:
        ...

    @abstractmethod
    def get_content(self, id: str) -> BranchContent | None:
        ...

    @abstractmethod
    def list_priorities(self) -> list[Priority]:
        ...


class StaticBranchRepository(BranchRepository):
    def __init__(self) -> None:
        raw_branches: dict = json.loads((_DATA_DIR / "branches.json").read_text())
        raw_content: dict = json.loads((_DATA_DIR / "content.json").read_text())
        raw_priorities: list = json.loads((_DATA_DIR / "priorities.json").read_text())

        self._branches: dict[str, BranchInfo] = {
            slug: BranchInfo(id=slug, label=v["display_name"], category=v["category"])
            for slug, v in raw_branches.items()
        }
        self._metrics: dict[str, BranchMetrics] = {
            slug: BranchMetrics(**v["metrics"])
            for slug, v in raw_branches.items()
        }
        self._content: dict[str, BranchContent] = {
            slug: BranchContent(**content)
            for slug, content in raw_content.items()
        }
        self._priorities: list[Priority] = [Priority(**p) for p in raw_priorities]

    def list_branches(self) -> list[BranchInfo]:
        return list(self._branches.values())

    def get_branch(self, id: str) -> BranchInfo | None:
        return self._branches.get(id)

    def get_metrics(self, id: str) -> BranchMetrics | None:
        return self._metrics.get(id)

    def get_content(self, id: str) -> BranchContent | None:
        return self._content.get(id)

    def list_priorities(self) -> list[Priority]:
        return list(self._priorities)


# Module-level singleton; injected into FastAPI via Depends
_repo_instance: BranchRepository | None = None


def get_repository() -> BranchRepository:
    global _repo_instance
    if _repo_instance is None:
        _repo_instance = StaticBranchRepository()
    return _repo_instance
