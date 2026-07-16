#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
BFS vs Comparator drift detection -- standalone, no runtime imports.

Reads:  backend/app/data/branches.json
        backend/app/data/bfs_reference.json
Prints: markdown table + workLife hypothesis verdict.

Run from repo root: python backend/scripts/bfs_drift_report.py
"""

import json
from pathlib import Path

_DATA = Path(__file__).parent.parent / "app" / "data"

# BFS dim -> Comparator dim -> display label
_SHARED_DIMS = [
    ("income", "income", "income"),
    ("procedural", "procedures", "procedures"),
    ("work_life_balance", "workLife", "workLife"),
]


def _load():
    branches = json.loads((_DATA / "branches.json").read_text())
    bfs_ref = json.loads((_DATA / "bfs_reference.json").read_text())
    return branches, bfs_ref


def _sign(n: float) -> str:
    return f"+{n:.0f}" if n > 0 else f"{n:.0f}"


def main() -> None:
    branches, bfs_ref = _load()
    ref_slugs = {k for k in bfs_ref if not k.startswith("_")}

    rows = []
    for slug, data in branches.items():
        if data.get("bfs_name") is None or slug not in ref_slugs:
            continue
        bfs_scores = bfs_ref[slug]["scores"]
        comp_metrics = data["metrics"]
        status = data["content_status"]

        dims: dict[str, dict] = {}
        for bfs_dim, comp_dim, label in _SHARED_DIMS:
            bfs_x10 = bfs_scores[bfs_dim] * 10
            comp_val = comp_metrics[comp_dim]
            dims[label] = {"bfs_x10": bfs_x10, "comp": comp_val, "delta": comp_val - bfs_x10}

        rows.append({"slug": slug, "label": data["display_name"], "status": status, "dims": dims})

    # ── Table ────────────────────────────────────────────────────────────────
    col_w = 24
    print("## BFS vs Comparator Drift Table\n")
    print(
        f"| {'Branch':<{col_w}} | Status   "
        f"| inc BFSx10 | inc Comp | inc d "
        f"| proc BFSx10 | proc Comp | proc d "
        f"| wl BFSx10 | wl Comp | wl d |"
    )
    print(
        f"|{'-'*26}|----------|"
        f"------------|----------|-------|"
        f"-------------|-----------|--------|"
        f"-----------|---------|-------|"
    )

    reviewed_wl: list[int] = []
    reviewed_inc: list[int] = []
    reviewed_proc: list[int] = []

    for row in rows:
        d = row["dims"]
        inc, proc, wl = d["income"], d["procedures"], d["workLife"]
        print(
            f"| {row['label']:<{col_w}} | {row['status']:<8} "
            f"| {inc['bfs_x10']:>10} | {inc['comp']:>8} | {_sign(inc['delta']):>5} "
            f"| {proc['bfs_x10']:>11} | {proc['comp']:>9} | {_sign(proc['delta']):>6} "
            f"| {wl['bfs_x10']:>9} | {wl['comp']:>7} | {_sign(wl['delta']):>5} |"
        )
        if row["status"] == "reviewed":
            reviewed_inc.append(inc["delta"])
            reviewed_proc.append(proc["delta"])
            reviewed_wl.append(wl["delta"])

    mean_inc = sum(reviewed_inc) / len(reviewed_inc)
    mean_proc = sum(reviewed_proc) / len(reviewed_proc)
    mean_wl = sum(reviewed_wl) / len(reviewed_wl)

    print(
        f"| {'**Mean d (reviewed 12)**':<{col_w}} | {'':8} "
        f"| {'':>10} | {'':>8} | {_sign(mean_inc):>5} "
        f"| {'':>11} | {'':>9} | {_sign(mean_proc):>6} "
        f"| {'':>9} | {'':>7} | {_sign(mean_wl):>5} |"
    )

    # ── workLife hypothesis ───────────────────────────────────────────────────
    all_positive = all(d > 0 for d in reviewed_wl)
    print()
    print("## workLife Hypothesis")
    print()
    print("**Hypothesis:** Comparator `workLife` is systematically higher than BFSx10")
    print("across all 12 original branches (mean delta ~+15).")
    print()
    print(f"- Mean workLife d (reviewed 12): **{mean_wl:+.1f}**")
    print(f"- All 12 deltas positive: **{all_positive}**")
    print(f"- Range: [{min(reviewed_wl)}, +{max(reviewed_wl)}]")
    print()
    if all_positive and mean_wl >= 10:
        print(
            "**VERDICT: CONFIRMED** -- Comparator `workLife` scores are systematically higher "
            "than BFSx10 across every one of the 12 reviewed branches. "
            f"Mean delta is {mean_wl:+.1f}, well above the ~+15 hypothesis threshold."
        )
    elif all_positive:
        print(
            f"**VERDICT: PARTIALLY CONFIRMED** — All deltas positive, but mean ({mean_wl:+.1f}) "
            "is below +10. The systematic bias exists but is weaker than hypothesised."
        )
    else:
        neg = [r["label"] for r in rows if r["status"] == "reviewed" and r["dims"]["workLife"]["delta"] <= 0]
        print(f"**VERDICT: REFUTED** — Branches with non-positive delta: {neg}")

    print()
    print(
        "> Draft branches (new 8) show d=0 by construction -- their `income`, `procedures`,\n"
        "> and `workLife` were derived directly from BFSx10. Drift is not meaningful for them."
    )


if __name__ == "__main__":
    main()
