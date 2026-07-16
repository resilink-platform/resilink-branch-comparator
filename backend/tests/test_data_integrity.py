import json
import re
from pathlib import Path

_DATA = Path(__file__).parent.parent / "app" / "data"


def _branches() -> dict:
    return json.loads((_DATA / "branches.json").read_text())


def _content() -> dict:
    return json.loads((_DATA / "content.json").read_text())


def _bfs_ref() -> dict:
    return json.loads((_DATA / "bfs_reference.json").read_text())


def test_no_orphans():
    branch_ids = set(_branches().keys())
    content_ids = set(_content().keys())
    assert branch_ids == content_ids, (
        f"Mismatched ids — in branches only: {branch_ids - content_ids}, "
        f"in content only: {content_ids - branch_ids}"
    )


def test_id_format():
    pattern = re.compile(r"^[a-z0-9-]+$")
    for slug in _branches():
        assert pattern.match(slug), f"Invalid id format: '{slug}'"


def test_unique_display_names():
    names = [v["display_name"] for v in _branches().values()]
    seen: set[str] = set()
    dupes = [n for n in names if n in seen or seen.add(n)]  # type: ignore[func-returns-value]
    assert not dupes, f"Duplicate display_names: {dupes}"


def test_bfs_names_in_reference():
    branches = _branches()
    ref_slugs = {k for k in _bfs_ref() if not k.startswith("_")}
    for slug, data in branches.items():
        if data.get("bfs_name") is not None:
            assert slug in ref_slugs, (
                f"Slug '{slug}' (bfs_name='{data['bfs_name']}') has no entry in bfs_reference.json"
            )


def test_metrics_valid():
    expected_dims = {"income", "procedures", "workLife", "superSpec", "prestige"}
    for slug, data in _branches().items():
        metrics = data["metrics"]
        assert set(metrics.keys()) == expected_dims, f"{slug}: unexpected dims {set(metrics.keys())}"
        for dim, val in metrics.items():
            assert isinstance(val, int), f"{slug}.{dim} is not int (got {type(val).__name__})"
            assert 0 <= val <= 100, f"{slug}.{dim}={val} out of range 0-100"


def test_category_valid():
    valid = {"MS", "MD", "Para", "Pre"}
    for slug, data in _branches().items():
        assert data["category"] in valid, f"{slug}: invalid category '{data['category']}'"


def test_content_status_valid():
    valid = {"reviewed", "draft"}
    for slug, data in _branches().items():
        assert data["content_status"] in valid, (
            f"{slug}: invalid content_status '{data['content_status']}'"
        )
