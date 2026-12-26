#!/usr/bin/env python3
"""E4 site-pilot evaluation (VALIDATION_STRATEGY section 4, evidence ladder E0-E4).

Compares mission-level KPIs recorded at a customer site against the same
task mix replayed in simulation, which is what E4 requires: *matched mission
KPIs vs logged fleet operation* (R05 F19/F20). The tool computes no site
results of its own — it only summarises logs produced by a real pilot and by
a simulation of the same tasks, so it can be exercised offline and is safe to
run before hardware exists.

Input is two JSONL files, one JSON object per mission:

    task_id           stable identifier for the mission (required)
    source            "site" | "physical" for the site log,
                      "sim" | "simulated" | "simulation" for the simulation log
    duration_s        mission wall-clock duration / cycle time (s)
    success           mission succeeded (bool)
    wait_s            time waiting for a lane/reservation (s, optional)
    deadlocks         deadlock events observed during the mission (int, optional)
    deviation_m       path/pose deviation during the mission (m, optional)
    interventions     human intervention count during the mission (int, optional)
    downtime_s        unplanned downtime during the mission (s, optional)
    fault_recovery_s  time to recover from a fault (s, optional)
    floor             floor label for envelope checking (str, optional)
    payload_kg        payload mass for envelope checking (float, optional)
    speed_mps         max commanded speed for envelope checking (float, optional)
    robot             robot identifier, part of the pairing key when present (optional)
    run               0-based repeat index for this task/robot (int, optional, default 0)

Repeated runs are first-class: ``(task_id, robot, run)`` identifies one
mission record, so the same task executed N times is represented as run
0..N-1 rather than as a duplicate. Records are paired for comparison by
``(task_id, robot)``, using the mean of the repeats in each log, so a site
campaign and its simulation replay may use different repeat counts.

The evidence gate is fail-closed:

* the site log must be labelled physical/site on every record (a simulation
  log copied into the site slot is refused, never quietly relabelled);
* ``--evidence`` must be E4 for a site claim, and
* ``--safety-case`` must name the ISO 3691-4 workstream output that authorises
  the deployment the pilot is evidence for.

When any gate fails the tool prints a refusal report, writes no KPI claim and
exits 2. Simulation evidence never substitutes for site evidence.

KPIs carry n, mean, sample standard deviation and a 95% interval
(1.96 * s / sqrt(n)); a KPI *matches* when the site and simulation intervals
overlap. Missions present in both logs are additionally paired task by task,
and the mean difference is reported with its own interval. Out-of-envelope
records (when ``--e3-report`` supplies the validated domain) and statistically
weak comparisons (small sample size, few paired groups, or wide confidence
intervals) are explicitly flagged in the report.

Usage::

    python tools/site_pilot_eval.py site.jsonl --sim sim.jsonl --evidence E4 \\
        --safety-case ISO-3691-4-case-<ref> --out generated/site_pilot_report.json
"""

from __future__ import annotations

import argparse
import json
import math
import statistics
from collections import defaultdict
from pathlib import Path

from valtoryn_tooling._common import iter_jsonl_objects

EVIDENCE_LEVELS = ("E0", "E1", "E2", "E3", "E4")
SITE_SOURCES = {"site", "physical"}
SIM_SOURCES = {"sim", "simulated", "simulation"}
REQUIRED_FIELDS = ("task_id", "source", "duration_s", "success")
OPTIONAL_NUMERIC_FIELDS = (
    "wait_s",
    "deadlocks",
    "deviation_m",
    "interventions",
    "downtime_s",
    "fault_recovery_s",
    "payload_kg",
    "speed_mps",
)
KPI_DEFINITIONS = {
    "throughput_missions_per_hr": "successful missions per hour of total logged duration",
    "cycle_time_s": "wall-clock mission duration (mirrors duration_s)",
    "deviation_m": "observed path or pose deviation from planned route (m)",
    "interventions": "human intervention count per mission",
    "availability": "(total_duration_s - total_downtime_s) / total_duration_s, clamped to [0, 1]",
    "fault_recovery_s": "elapsed time from fault onset to resumed operation (s)",
    "success": "mission completion success rate (0..1)",
    "wait_s": "lane or reservation wait time per mission (s)",
    "deadlocks": "deadlock events observed per mission",
}


def load_jsonl(path: str) -> list[dict]:
    records = []
    for i, record in iter_jsonl_objects(path):
        missing = [k for k in REQUIRED_FIELDS if k not in record]
        if missing:
            raise SystemExit(f"line {i}: missing field(s): {', '.join(missing)}")
        if not isinstance(record["task_id"], str) or not record["task_id"]:
            raise SystemExit(f"line {i}: task_id must be a non-empty string")
        try:
            record["duration_s"] = float(record["duration_s"])
        except (TypeError, ValueError):
            raise SystemExit(f"line {i}: duration_s must be a number")
        if not math.isfinite(record["duration_s"]):
            raise SystemExit(f"line {i}: duration_s must be finite")
        if record["duration_s"] < 0:
            raise SystemExit(f"line {i}: duration_s must not be negative")
        if not isinstance(record["success"], bool):
            raise SystemExit(f"line {i}: success must be true or false")
        if "run" in record:
            run = record["run"]
            if not isinstance(run, int) or isinstance(run, bool) or run < 0:
                raise SystemExit(f"line {i}: run must be a non-negative integer")
        for key in OPTIONAL_NUMERIC_FIELDS:
            if key in record:
                try:
                    record[key] = float(record[key])
                except (TypeError, ValueError):
                    raise SystemExit(f"line {i}: {key} must be a number")
                if not math.isfinite(record[key]):
                    raise SystemExit(f"line {i}: {key} must be finite")
                if record[key] < 0:
                    raise SystemExit(f"line {i}: {key} must not be negative")
        records.append(record)
    return records


def _stats(values: list[float]) -> dict:
    if not values:
        return {"n": 0, "mean": None, "stdev": None, "ci95": None}
    mean = statistics.fmean(values)
    if len(values) < 2:
        return {"n": len(values), "mean": mean, "stdev": None, "ci95": None}
    sd = statistics.stdev(values)
    return {"n": len(values), "mean": mean, "stdev": sd, "ci95": 1.96 * sd / math.sqrt(len(values))}


def _interval(stat: dict) -> list[float] | None:
    if stat["mean"] is None:
        return None
    half = stat["ci95"] or 0.0
    return [stat["mean"] - half, stat["mean"] + half]


def _overlaps(a: list[float] | None, b: list[float] | None) -> bool | None:
    if a is None or b is None:
        return None
    return max(a[0], b[0]) <= min(a[1], b[1])


def _kpi_values(records: list[dict]) -> dict[str, list[float]]:
    values: dict[str, list[float]] = {
        "success": [1.0 if r["success"] else 0.0 for r in records],
        "duration_s": [r["duration_s"] for r in records],
    }
    for key in ("wait_s", "deadlocks", "deviation_m", "interventions", "fault_recovery_s"):
        collected = [r[key] for r in records if key in r]
        if collected:
            values[key] = collected
    return values


def _summary_kpis(records: list[dict]) -> dict[str, float | None]:
    total_duration = sum(r["duration_s"] for r in records)
    n_success = sum(1 for r in records if r["success"])
    throughput = (3600.0 * n_success / total_duration) if total_duration > 0 else None
    cycle_time = statistics.fmean(r["duration_s"] for r in records) if records else None
    downtime_records = [r["downtime_s"] for r in records if "downtime_s" in r]
    if downtime_records and total_duration > 0:
        avail = (total_duration - sum(downtime_records)) / total_duration
        availability: float | None = max(0.0, min(1.0, avail))
    else:
        availability = None
    return {
        "throughput_missions_per_hr": round(throughput, 6) if throughput is not None else None,
        "cycle_time_s": round(cycle_time, 6) if cycle_time is not None else None,
        "availability": round(availability, 6) if availability is not None else None,
    }


def _check_envelope(site: list[dict], e3_domain: dict | None) -> dict:
    if not e3_domain:
        return {"checked": False, "out_of_envelope_count": 0, "violations": []}
    e3_floors = {str(f) for f in (e3_domain.get("floors") or [])}
    e3_payloads = [
        float(p) for p in (e3_domain.get("payloads_kg") or [])
        if isinstance(p, (int, float)) and not isinstance(p, bool) and math.isfinite(p)
    ]
    e3_speeds = [
        float(s) for s in (e3_domain.get("speeds_mps") or [])
        if isinstance(s, (int, float)) and not isinstance(s, bool) and math.isfinite(s)
    ]
    max_payload = max(e3_payloads) if e3_payloads else None
    max_speed = max(e3_speeds) if e3_speeds else None

    violations: list[dict] = []
    for r in site:
        reasons = []
        if "floor" in r and e3_floors and str(r["floor"]) not in e3_floors:
            reasons.append(f"floor {r['floor']!r} not in E3 domain {sorted(e3_floors)}")
        if "payload_kg" in r and max_payload is not None and r["payload_kg"] > max_payload:
            reasons.append(f"payload_kg {r['payload_kg']:g} > E3 max {max_payload:g}")
        if "speed_mps" in r and max_speed is not None and r["speed_mps"] > max_speed:
            reasons.append(f"speed_mps {r['speed_mps']:g} > E3 max {max_speed:g}")
        if reasons:
            violations.append({
                "task_id": r["task_id"],
                "robot": r.get("robot", ""),
                "run": r.get("run", 0),
                "reasons": reasons,
            })
    return {
        "checked": True,
        "out_of_envelope_count": len(violations),
        "violations": violations,
    }


def _statistical_flags(
    site: list[dict],
    sim: list[dict],
    comparisons: dict[str, dict],
    paired: dict,
    min_samples: int = 5,
    min_paired_groups: int = 3,
) -> list[dict]:
    flags: list[dict] = []
    if len(site) < min_samples or len(sim) < min_samples:
        flags.append({
            "type": "statistically_weak",
            "metric": "sample_size",
            "detail": (
                f"site n={len(site)}, sim n={len(sim)}; "
                f"E4-T5 recommends at least {min_samples} observations per side"
            ),
        })
    paired_groups = int(paired.get("paired_groups", 0))
    if paired_groups < min_paired_groups:
        flags.append({
            "type": "statistically_weak",
            "metric": "paired_groups",
            "detail": (
                f"only {paired_groups} paired task group(s); "
                f"recommend at least {min_paired_groups}"
            ),
        })
    for name, comp in comparisons.items():
        for side in ("site", "sim"):
            stat = comp.get(side) or {}
            mean = stat.get("mean")
            ci95 = stat.get("ci95")
            if mean is not None and ci95 is not None and abs(mean) > 0 and ci95 / abs(mean) > 0.25:
                flags.append({
                    "type": "statistically_weak",
                    "metric": f"{name}.{side}",
                    "detail": (
                        f"wide 95% interval half-width ({ci95:.3f} > 25% of mean {mean:.3f})"
                    ),
                })
    return flags


def _key(record: dict) -> tuple[str, str, int]:
    """Identity of one mission record: repeats differ only by ``run``."""
    return (record["task_id"], str(record.get("robot", "")), int(record.get("run", 0)))


def _group_key(record: dict) -> tuple[str, str]:
    """Pairing identity: every repeat of the same task on the same robot."""
    return (record["task_id"], str(record.get("robot", "")))


def _group_mean(records: list[dict], field: str) -> float | None:
    values = [r[field] for r in records if field in r]
    return statistics.fmean(values) if values else None


def _paired(site: list[dict], sim: list[dict]) -> dict:
    site_groups: dict[tuple[str, str], list[dict]] = defaultdict(list)
    sim_groups: dict[tuple[str, str], list[dict]] = defaultdict(list)
    for record in site:
        site_groups[_group_key(record)].append(record)
    for record in sim:
        sim_groups[_group_key(record)].append(record)
    shared = sorted(set(site_groups) & set(sim_groups))

    def spread(groups: dict[tuple[str, str], list[dict]]) -> dict:
        counts = [len(groups[k]) for k in shared]
        return {"min": min(counts), "max": max(counts)} if counts else {}

    out: dict[str, dict | int] = {
        "paired_groups": len(shared),
        "repeats_per_group": {"site": spread(site_groups), "sim": spread(sim_groups)},
    }
    for field in ("duration_s", "wait_s", "deviation_m", "interventions", "fault_recovery_s"):
        deltas = []
        for key in shared:
            site_mean = _group_mean(site_groups[key], field)
            sim_mean = _group_mean(sim_groups[key], field)
            if site_mean is not None and sim_mean is not None:
                deltas.append((key, site_mean - sim_mean))
        if not deltas:
            continue
        stat = _stats([d for _, d in deltas])
        interval = _interval(stat)
        if stat["ci95"] is None:
            spans_zero = None
        else:
            spans_zero = bool(interval and interval[0] <= 0.0 <= interval[1])
        out[f"{field}_delta"] = {
            **stat,
            "ci95_interval": interval,
            "spans_zero": spans_zero,
            "per_group": {f"{k[0]}/{k[1]}": round(d, 6) for k, d in deltas},
        }
    return out


def check_claim(
    site: list[dict],
    sim: list[dict],
    evidence: str,
    safety_case: str | None,
) -> list[str]:
    """Return the reasons an E4 site claim may not be made (empty = allowed)."""
    problems: list[str] = []
    if evidence != "E4":
        problems.append(
            f"evidence level {evidence} cannot support a site claim; pass --evidence E4"
        )
    if not safety_case:
        problems.append(
            "--safety-case is required: deployment claims need the ISO 3691-4 "
            "safety-case workstream output"
        )
    if not site:
        problems.append("site log is empty")
    if not sim:
        problems.append("simulation log is empty")

    def mislabelled(records: list[dict], allowed: set[str], slot: str) -> list[str]:
        return [
            f"{slot} log record {r['task_id']!r} is labelled {r['source']!r}, "
            f"expected one of {sorted(allowed)}"
            for r in records
            if str(r["source"]).lower() not in allowed
        ]

    problems.extend(mislabelled(site, SITE_SOURCES, "site"))
    problems.extend(mislabelled(sim, SIM_SOURCES, "simulation"))

    for records, slot in ((site, "site"), (sim, "simulation")):
        for r in records:
            bad = [
                key
                for key in ("duration_s", *OPTIONAL_NUMERIC_FIELDS)
                if isinstance(r.get(key), (int, float))
                and not isinstance(r.get(key), bool)
                and not math.isfinite(r[key])
            ]
            if bad:
                problems.append(
                    f"{slot} log record {r['task_id']!r} has non-finite "
                    f"field(s): {', '.join(bad)}"
                )

    duplicates = []
    for records in (site, sim):
        counts: dict[tuple[str, str, int], int] = defaultdict(int)
        for r in records:
            counts[_key(r)] += 1
        duplicates.extend(k for k, count in counts.items() if count > 1)
    if duplicates:
        problems.append(f"duplicate mission keys in a log: {sorted(duplicates)!r}")
    return problems


def evaluate(
    site: list[dict],
    sim: list[dict],
    evidence: str = "E4",
    safety_case: str | None = None,
    *,
    e3_domain: dict | None = None,
) -> dict:
    problems = check_claim(site, sim, evidence, safety_case)
    report: dict = {
        "tool": "site_pilot_eval",
        "evidence": evidence,
        "safety_case": safety_case,
        "claim_allowed": not problems,
        "claim_blockers": problems,
        "evidence_note": (
            "E4 requires site data. Simulation runs, including Gazebo fleet "
            "checks, are not site evidence and are never relabelled here "
            "(VALIDATION_STRATEGY section 3)."
        ),
        "missions": {"site": len(site), "sim": len(sim)},
    }
    if problems:
        return report

    site_kpis = _kpi_values(site)
    sim_kpis = _kpi_values(sim)
    comparisons: dict[str, dict] = {}
    for name in sorted(set(site_kpis) & set(sim_kpis)):
        site_stat = _stats(site_kpis[name])
        sim_stat = _stats(sim_kpis[name])
        site_interval = _interval(site_stat)
        sim_interval = _interval(sim_stat)
        comparable = site_stat["ci95"] is not None and sim_stat["ci95"] is not None
        comparisons[name] = {
            "site": {**site_stat, "ci95_interval": site_interval},
            "sim": {**sim_stat, "ci95_interval": sim_interval},
            "intervals_overlap": (
                _overlaps(site_interval, sim_interval) if comparable else None
            ),
        }

    paired = _paired(site, sim)
    envelope = _check_envelope(site, e3_domain)
    flags = _statistical_flags(site, sim, comparisons, paired)
    if envelope["out_of_envelope_count"] > 0:
        flags.append({
            "type": "out_of_envelope",
            "metric": "e3_domain",
            "detail": (
                f"{envelope['out_of_envelope_count']} site mission record(s) exceed "
                "the E3-validated envelope"
            ),
        })

    report["kpi_definitions"] = KPI_DEFINITIONS
    report["summary_kpis"] = {
        "site": _summary_kpis(site),
        "sim": _summary_kpis(sim),
    }
    report["kpis"] = comparisons
    report["paired"] = paired
    report["envelope_check"] = envelope
    report["flags"] = flags

    reasons: list[str] = []
    overlaps = {name: c["intervals_overlap"] for name, c in comparisons.items()}
    undetermined = [name for name, ok in overlaps.items() if ok is None]
    for name, ok in overlaps.items():
        if ok is False:
            reasons.append(f"{name} intervals do not overlap")
    for name, delta in paired.items():
        if not isinstance(delta, dict) or "spans_zero" not in delta:
            continue
        if delta["spans_zero"] is False:
            reasons.append(
                f"paired {name} excludes zero (mean {delta['mean']:+.3f}, "
                f"95% interval {delta['ci95_interval']})"
            )
        elif delta["spans_zero"] is None:
            undetermined.append(name)

    if reasons:
        verdict = "divergent"
    elif not comparisons or all(ok is None for ok in overlaps.values()) or undetermined:
        verdict = "insufficient_data"
        reasons = [
            f"{name}: needs at least two repeats per side to compare"
            for name in (undetermined or list(overlaps))
        ]
    else:
        verdict = "match"
    report["verdict"] = verdict
    report["verdict_reasons"] = reasons
    report["verdict_note"] = (
        "Verdict combines interval overlap with paired per-task differences; "
        "it is descriptive only — thresholds are set from measured data "
        "(VALIDATION_STRATEGY open item VS-1), not by this tool."
    )
    report["safety_note"] = (
        "This report is not a safety validation or production approval. "
        "Protective functions follow the independent L0-L4 ladder."
    )
    return report


def _load_e3_domain(path: Path | None) -> dict | None:
    if path is None:
        return None
    data = json.loads(path.read_text(encoding="utf-8"))
    if not isinstance(data, dict) or not isinstance(data.get("domain"), dict):
        raise SystemExit(f"{path}: E3 report must contain a 'domain' mapping")
    return data["domain"]


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("site_log", help="site mission log (JSONL), or '-' for stdin")
    parser.add_argument("--sim", required=True, help="simulation mission log (JSONL)")
    parser.add_argument("--evidence", required=True, choices=EVIDENCE_LEVELS,
                        help="evidence level label for the claim")
    parser.add_argument("--safety-case", help="ISO 3691-4 safety-case reference authorising the pilot")
    parser.add_argument("--e3-report", type=Path,
                        help="optional E3 campaign report JSON to flag out-of-envelope site missions")
    parser.add_argument("--out", type=Path, help="write JSON report here (default stdout)")
    args = parser.parse_args(argv)

    e3_domain = _load_e3_domain(args.e3_report)
    report = evaluate(
        load_jsonl(args.site_log),
        load_jsonl(args.sim),
        evidence=args.evidence,
        safety_case=args.safety_case,
        e3_domain=e3_domain,
    )
    text = json.dumps(report, indent=2, allow_nan=False)
    if args.out:
        args.out.parent.mkdir(parents=True, exist_ok=True)
        args.out.write_text(text + "\n", encoding="utf-8")
        print(f"wrote {args.out}")
    else:
        print(text)
    return 0 if report["claim_allowed"] else 2


if __name__ == "__main__":
    raise SystemExit(main())
