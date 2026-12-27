#!/usr/bin/env python3
"""Reproducible benchmark comparing baseline routing/allocation vs fleet intelligence.

Compares:
  - ``baseline``: ``dijkstra`` + ``baseline_nearest`` + dynamic reroute off
  - ``intelligent``: ``congestion_astar`` + ``weighted_intelligent`` + predictive reroute on

Outputs a strict JSON report and a pure-stdlib SVG bar chart using measured
software-simulation values only. Nothing is fabricated or threshold-forced.

Usage:
  python tools/benchmark_intelligence.py
  python tools/benchmark_intelligence.py --report generated/intelligence_benchmark_report.json
"""
from __future__ import annotations

import argparse
import html
import json
import os
import platform
import sys
from pathlib import Path
from typing import Any

from valtoryn_facility.intelligence_scenarios import run_intelligence_scenario

ROOT = Path(__file__).resolve().parent.parent
SCENARIO_SUITE = ("multiple_simultaneous_tasks", "high_traffic", "blocked_aisle", "high_congestion")


def aggregate(rows: list[dict[str, Any]]) -> dict[str, Any]:
    n = max(1, len(rows))
    return {
        "scenarios": len(rows),
        "total_task_completion_time_s": round(sum(r["sim_time_s"] for r in rows), 2),
        "avg_robot_travel_distance_m": round(sum(r["avg_robot_distance_m"] for r in rows) / n, 2),
        "task_completion_rate_pct": round(sum(r["completion_rate_pct"] for r in rows) / n, 1),
        "fleet_utilization_pct": round(sum(r["fleet_utilization_pct"] for r in rows) / n, 1),
        "congestion_duration_s": round(sum(r["congestion_duration_s"] for r in rows), 2),
        "deadlocks": sum(r["deadlocks"] for r in rows),
        "reassignments": sum(r["reassignments"] for r in rows),
        "reroutes": sum(r["reroutes"] for r in rows),
        "avg_task_wait_s": round(sum(r["avg_task_wait_s"] for r in rows) / n, 2),
        "violations": sum(r["violations"] for r in rows),
    }


def render_svg_chart(base_agg: dict[str, Any], opt_agg: dict[str, Any], path: Path) -> None:
    """Render a clean pure-stdlib SVG comparison chart from measured aggregates."""
    metrics = [
        ("Total Time (s)", base_agg["total_task_completion_time_s"], opt_agg["total_task_completion_time_s"]),
        ("Avg Robot Dist (m)", base_agg["avg_robot_travel_distance_m"], opt_agg["avg_robot_travel_distance_m"]),
        ("Completion (%)", base_agg["task_completion_rate_pct"], opt_agg["task_completion_rate_pct"]),
        ("Congestion Dur (s)", base_agg["congestion_duration_s"], opt_agg["congestion_duration_s"]),
        ("Avg Wait (s)", base_agg["avg_task_wait_s"], opt_agg["avg_task_wait_s"]),
    ]
    w, h = 760, 320
    margin_l, margin_r, margin_t, margin_b = 50, 30, 56, 60
    plot_w = w - margin_l - margin_r
    plot_h = h - margin_t - margin_b
    group_w = plot_w / len(metrics)

    parts = [
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}">',
        '<rect width="100%" height="100%" fill="#0b1220"/>',
        '<text x="24" y="28" fill="#e2e8f0" font-family="sans-serif" font-size="15" font-weight="bold">Fleet Intelligence Benchmark (Simulated, Baseline vs Intelligent)</text>',
        '<rect x="520" y="16" width="12" height="12" fill="#64748b"/><text x="538" y="27" fill="#cbd5e1" font-family="sans-serif" font-size="12">Baseline</text>',
        '<rect x="615" y="16" width="12" height="12" fill="#06b6d4"/><text x="633" y="27" fill="#cbd5e1" font-family="sans-serif" font-size="12">Intelligent</text>',
    ]
    for i, (label, bv, ov) in enumerate(metrics):
        max_v = max(1.0, float(bv), float(ov))
        gx = margin_l + i * group_w
        bw = group_w * 0.32
        bh_b = (float(bv) / max_v) * (plot_h - 24)
        bh_o = (float(ov) / max_v) * (plot_h - 24)
        base_y = margin_t + plot_h
        parts.append(f'<rect x="{gx + 10:.1f}" y="{base_y - bh_b:.1f}" width="{bw:.1f}" height="{bh_b:.1f}" fill="#64748b" rx="3"/>')
        parts.append(f'<text x="{gx + 10 + bw / 2:.1f}" y="{base_y - bh_b - 5:.1f}" fill="#cbd5e1" text-anchor="middle" font-family="monospace" font-size="10">{bv}</text>')
        parts.append(f'<rect x="{gx + 16 + bw:.1f}" y="{base_y - bh_o:.1f}" width="{bw:.1f}" height="{bh_o:.1f}" fill="#06b6d4" rx="3"/>')
        parts.append(f'<text x="{gx + 16 + bw * 1.5:.1f}" y="{base_y - bh_o - 5:.1f}" fill="#67e8f9" text-anchor="middle" font-family="monospace" font-size="10">{ov}</text>')
        parts.append(f'<text x="{gx + group_w * 0.5:.1f}" y="{base_y + 20}" fill="#94a3b8" text-anchor="middle" font-family="sans-serif" font-size="11">{html.escape(label)}</text>')
    parts.append(f'<line x1="{margin_l}" y1="{margin_t + plot_h}" x2="{w - margin_r}" y2="{margin_t + plot_h}" stroke="#334155"/>')
    parts.append("</svg>")
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text("\n".join(parts) + "\n", encoding="utf-8")


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--report", type=Path, default=ROOT / "generated" / "intelligence_benchmark_report.json")
    parser.add_argument("--chart", type=Path, default=ROOT / "generated" / "intelligence_benchmark_chart.svg")
    args = parser.parse_args(argv)

    base_rows = [
        run_intelligence_scenario(sid, algorithm="dijkstra", strategy="baseline_nearest", enable_dynamic_reroute=False)
        for sid in SCENARIO_SUITE
    ]
    opt_rows = [
        run_intelligence_scenario(sid, algorithm="congestion_astar", strategy="weighted_intelligent", enable_dynamic_reroute=True)
        for sid in SCENARIO_SUITE
    ]
    base_agg = aggregate(base_rows)
    opt_agg = aggregate(opt_rows)

    report: dict[str, Any] = {
        "evidence": "simulated",
        "disclaimer": "Deterministic software simulation measurement only; no physical hardware, ROS 2, or Gazebo involved.",
        "host": {
            "python": platform.python_version(),
            "platform": platform.platform(),
            "machine": platform.machine(),
            "cpu_count": os.cpu_count(),
        },
        "suite": list(SCENARIO_SUITE),
        "baseline": {"summary": base_agg, "scenarios": base_rows},
        "intelligent": {"summary": opt_agg, "scenarios": opt_rows},
        "delta": {
            "total_task_completion_time_s": round(opt_agg["total_task_completion_time_s"] - base_agg["total_task_completion_time_s"], 2),
            "avg_robot_travel_distance_m": round(opt_agg["avg_robot_travel_distance_m"] - base_agg["avg_robot_travel_distance_m"], 2),
            "task_completion_rate_pct": round(opt_agg["task_completion_rate_pct"] - base_agg["task_completion_rate_pct"], 1),
            "congestion_duration_s": round(opt_agg["congestion_duration_s"] - base_agg["congestion_duration_s"], 2),
            "avg_task_wait_s": round(opt_agg["avg_task_wait_s"] - base_agg["avg_task_wait_s"], 2),
        },
    }
    args.report.parent.mkdir(parents=True, exist_ok=True)
    args.report.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    render_svg_chart(base_agg, opt_agg, args.chart)

    print(f"host: {report['host']['platform']} / Python {report['host']['python']}")
    for name, agg in (("baseline", base_agg), ("intelligent", opt_agg)):
        print(
            f"{name:12s} comp={agg['task_completion_rate_pct']:5.1f}% "
            f"total_t={agg['total_task_completion_time_s']:6.1f}s "
            f"avg_dist={agg['avg_robot_travel_distance_m']:5.1f}m "
            f"util={agg['fleet_utilization_pct']:4.1f}% "
            f"cong={agg['congestion_duration_s']:5.1f}s "
            f"deadlocks={agg['deadlocks']} reassign={agg['reassignments']} "
            f"reroutes={agg['reroutes']} wait={agg['avg_task_wait_s']:4.1f}s viol={agg['violations']}"
        )
    print(f"report: {args.report}\nchart:  {args.chart}")
    return 1 if (base_agg["violations"] or opt_agg["violations"]) else 0


if __name__ == "__main__":
    sys.exit(main())
