import pytest
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

_VALID_ORDER = ["income", "procedures", "workLife", "superSpec", "prestige"]
_VALID_BRANCHES = ["orthopedics", "radiology", "dermatology"]


def test_health():
    r = client.get("/health")
    assert r.status_code == 200
    assert r.json() == {"status": "ok"}


def test_config_returns_branches_and_priorities():
    r = client.get("/api/v1/config")
    assert r.status_code == 200
    data = r.json()
    assert "branches" in data
    assert "priorities" in data
    assert len(data["branches"]) == 20
    assert len(data["priorities"]) == 5
    assert data["priorities"][0]["id"] == "income"
    b = data["branches"][0]
    assert "id" in b and "label" in b and "category" in b


def test_compare_valid_returns_3_sorted_results():
    r = client.post(
        "/api/v1/compare",
        json={"priorityOrder": _VALID_ORDER, "branches": _VALID_BRANCHES},
    )
    assert r.status_code == 200
    data = r.json()
    results = data["results"]
    assert len(results) == 3
    assert results[0]["score"] >= results[1]["score"] >= results[2]["score"]
    assert [r["rank"] for r in results] == [1, 2, 3]
    for res in results:
        assert 0 <= res["stars"] <= 5
    for res in results:
        assert "id" in res
        assert "label" in res
        assert "explanation" in res
        assert "insight" in res
        assert "shadowReality" in res


def test_compare_invalid_priority_order_422():
    r = client.post(
        "/api/v1/compare",
        json={"priorityOrder": ["income", "procedures", "workLife", "superSpec", "INVALID"], "branches": _VALID_BRANCHES},
    )
    assert r.status_code == 422


def test_compare_wrong_priority_count_422():
    r = client.post(
        "/api/v1/compare",
        json={"priorityOrder": ["income", "procedures", "workLife"], "branches": _VALID_BRANCHES},
    )
    assert r.status_code == 422


def test_compare_fewer_than_3_branches_422():
    r = client.post(
        "/api/v1/compare",
        json={"priorityOrder": _VALID_ORDER, "branches": ["orthopedics", "radiology"]},
    )
    assert r.status_code == 422


def test_compare_more_than_3_branches_422():
    r = client.post(
        "/api/v1/compare",
        json={"priorityOrder": _VALID_ORDER, "branches": ["orthopedics", "radiology", "dermatology", "anesthesia"]},
    )
    assert r.status_code == 422


def test_compare_duplicate_branches_422():
    r = client.post(
        "/api/v1/compare",
        json={"priorityOrder": _VALID_ORDER, "branches": ["orthopedics", "orthopedics", "radiology"]},
    )
    assert r.status_code == 422


def test_compare_unknown_branch_422():
    r = client.post(
        "/api/v1/compare",
        json={"priorityOrder": _VALID_ORDER, "branches": ["orthopedics", "radiology", "unknown-specialty"]},
    )
    assert r.status_code == 422
    assert "unknown-specialty" in r.json()["detail"]
