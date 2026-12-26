#!/usr/bin/env python3
"""Validate an E3 vehicle-validation report (issue #21, protocol VS-1).

`tools/e3_campaign.py` writes a report from a manifest and real hardware logs.
This module checks that a report is machine-valid and internally consistent
before anything trusts it:

* schema check against ``schemas/e3-report.schema.json`` (when ``jsonschema``
  is installed) plus the semantic checks below, which run either way;
* the report must be an ``e3_campaign`` report labelled ``E3`` with a known
  status, a non-placeholder campaign id, robot, variant and ground-truth
  reference (VS-2), and at least one measured condition;
* the declared domain must match the conditions actually measured, so a report
  cannot widen the envelope by editing the summary block;
* a ``pass`` status needs positive evidence: no blockers, at least five repeats
  per condition (VS-1 provisional floor), every applied threshold ``MEASURED``
  with verdict ``pass``, and at least one fault-injection check recorded as
  ``pass`` (VALIDATION_STRATEGY section 2.6).

It cannot verify that the logs exist or came from a real robot; that remains
the reviewer's job. It refuses a report with missing or invalid evidence.

Exit status: 0 valid, 1 invalid.

Usage::

    python tools/e3_report.py generated/e3_campaign.json
    python tools/e3_report.py config/e3/report-template.json   # refused (template)
"""

from __future__ import annotations

import argparse
import json
import math
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SCHEMA_PATH = ROOT / "schemas" / "e3-report.schema.json"
E3_STATUSES = ("pass", "breach", "incomplete", "thresholds_unmeasured", "no_threshold_match")
GT_METHODS = ("motion_capture", "surveyed_marks", "total_station")
MIN_REPEATS = 5


def _is_placeholder(value) -> bool:
    text = str(value or "").strip()
    return not text or text.startswith("<") or "TEMPLATE" in text.upper()


def _semantic_errors(report: dict) -> list[str]:
    errors: list[str] = []
    if report.get("tool") != "e3_campaign":
        errors.append(f"tool must be 'e3_campaign', got {report.get('tool')!r}")
    if report.get("evidence") != "E3":
        errors.append(f"evidence must be 'E3', got {report.get('evidence')!r}")
    status = report.get("status")
    if status not in E3_STATUSES:
        errors.append(f"unknown status {status!r}")
    for field in ("campaign_id", "robot", "variant"):
        if _is_placeholder(report.get(field)):
            errors.append(f"{field} is missing or still a placeholder")

    gt = report.get("ground_truth")
    if not isinstance(gt, dict):
        errors.append("ground_truth must be an object (VS-2)")
    else:
        if gt.get("method") not in GT_METHODS:
            errors.append(f"ground_truth.method must be one of {list(GT_METHODS)}")
        if _is_placeholder(gt.get("reference")):
            errors.append("ground_truth.reference is missing or a placeholder")
        uncertainty = gt.get("uncertainty_m")
        if uncertainty is not None and (
            not isinstance(uncertainty, (int, float))
            or isinstance(uncertainty, bool)
            or not math.isfinite(uncertainty)
            or uncertainty <= 0
        ):
            errors.append("ground_truth.uncertainty_m must be a positive number")

    blockers = report.get("blockers")
    if not isinstance(blockers, list) or any(not isinstance(b, str) for b in blockers):
        errors.append("blockers must be a list of strings")
    elif any(_is_placeholder(b) for b in blockers):
        errors.append("blockers contains a template placeholder")

    conditions = report.get("conditions")
    if not isinstance(conditions, list) or not conditions:
        errors.append("report has no measured conditions")
        conditions = []

    seen: set[str] = set()
    floors, payloads, speeds, manoeuvres = set(), set(), set(), set()
    applied = unmeasured = breached = 0
    for index, cond in enumerate(conditions):
        if not isinstance(cond, dict):
            errors.append(f"condition {index} is not an object")
            continue
        cid = str(cond.get("id") or f"#{index}")
        if cid in seen:
            errors.append(f"duplicate condition id {cid!r}")
        seen.add(cid)
        floor = cond.get("floor")
        if _is_placeholder(floor):
            errors.append(f"{cid}: floor is missing")
        else:
            floors.add(str(floor))
        manoeuvre = cond.get("manoeuvre")
        if _is_placeholder(manoeuvre):
            errors.append(f"{cid}: manoeuvre is missing")
        else:
            manoeuvres.add(str(manoeuvre))
        payload = cond.get("payload_kg")
        if (
            not isinstance(payload, (int, float))
            or isinstance(payload, bool)
            or not math.isfinite(payload)
            or payload < 0
        ):
            errors.append(f"{cid}: payload_kg must be a finite non-negative number")
        else:
            payloads.add(float(payload))
        speed = cond.get("speed_mps")
        if (
            not isinstance(speed, (int, float))
            or isinstance(speed, bool)
            or not math.isfinite(speed)
            or speed <= 0
        ):
            errors.append(f"{cid}: speed_mps must be a finite positive number")
        else:
            speeds.add(float(speed))
        runs = cond.get("runs")
        if not isinstance(runs, int) or isinstance(runs, bool) or runs < 1:
            errors.append(f"{cid}: runs must be a positive integer")
        if not isinstance(cond.get("metrics"), dict) or not cond["metrics"]:
            errors.append(f"{cid}: no aggregated metrics recorded")
        thresholds = cond.get("thresholds")
        if not isinstance(thresholds, list):
            errors.append(f"{cid}: thresholds must be a list")
            continue
        for row in thresholds:
            if not isinstance(row, dict):
                errors.append(f"{cid}: threshold row is not an object")
                continue
            verdict = row.get("verdict")
            if verdict == "pass":
                if row.get("status") != "MEASURED":
                    errors.append(f"{cid}: passing threshold {row.get('id')} is not MEASURED")
                else:
                    applied += 1
                tested = row.get("tested")
                if not isinstance(tested, (int, float)) or isinstance(tested, bool) or not math.isfinite(tested):
                    errors.append(f"{cid}: passing threshold {row.get('id')} has no finite measured value")
            elif verdict == "breach":
                breached += 1
                applied += 1
            elif verdict in ("unmeasured", "insufficient_repeats"):
                unmeasured += 1
            else:
                errors.append(f"{cid}: unknown threshold verdict {verdict!r}")
            if status == "pass" and verdict != "pass":
                errors.append(f"{cid}: pass report has a threshold with verdict {verdict!r}")

    domain = report.get("domain")
    if not isinstance(domain, dict):
        errors.append("domain must be an object")
    else:
        checks = (
            ("floors", {str(f) for f in (domain.get("floors") or [])}, floors),
            ("payloads_kg", {float(p) for p in (domain.get("payloads_kg") or [])}, payloads),
            ("speeds_mps", {float(s) for s in (domain.get("speeds_mps") or [])}, speeds),
            ("manoeuvres", {str(m) for m in (domain.get("manoeuvres") or [])}, manoeuvres),
        )
        for field, declared, measured in checks:
            if not isinstance(domain.get(field), list) or not domain.get(field):
                errors.append(f"domain.{field} is empty")
            elif declared != measured:
                errors.append(
                    f"domain.{field} {sorted(declared)} does not match the measured conditions "
                    f"{sorted(measured)}"
                )

    criteria = report.get("acceptance_criteria")
    if not isinstance(criteria, dict):
        errors.append("acceptance_criteria must be an object")
    else:
        if criteria.get("rows_applied") != applied:
            errors.append(
                f"acceptance_criteria.rows_applied={criteria.get('rows_applied')!r} "
                f"does not match {applied} scored threshold row(s)"
            )
        if criteria.get("rows_unmeasured") != unmeasured:
            errors.append(
                f"acceptance_criteria.rows_unmeasured={criteria.get('rows_unmeasured')!r} "
                f"does not match {unmeasured}"
            )
        if criteria.get("rows_breached") != breached:
            errors.append(
                f"acceptance_criteria.rows_breached={criteria.get('rows_breached')!r} "
                f"does not match {breached}"
            )
        if criteria.get("all_measured") is not (unmeasured == 0):
            errors.append("acceptance_criteria.all_measured is inconsistent with the threshold rows")
        expected_pass = unmeasured == 0 and breached == 0 and applied > 0
        if criteria.get("all_pass") is not expected_pass:
            errors.append("acceptance_criteria.all_pass is inconsistent with the threshold rows")

    fault_injection = report.get("fault_injection")
    if not isinstance(fault_injection, list):
        errors.append("fault_injection must be a list")
        fault_injection = []
    for entry in fault_injection:
        if not isinstance(entry, dict):
            errors.append("fault_injection entry is not an object")
            continue
        fid = str(entry.get("id") or "?")
        for field in ("fault", "expected_reaction"):
            if _is_placeholder(entry.get(field)):
                errors.append(f"fault_injection {fid}: {field} is missing or a placeholder")
        if entry.get("result") not in ("pass", "fail", "not_run"):
            errors.append(f"fault_injection {fid}: result must be pass, fail or not_run")

    if status == "pass":
        if blockers:
            errors.append(f"pass report still lists blocker(s): {blockers[0]}")
        if not conditions:
            errors.append("pass report has no measured conditions")
        for cond in conditions:
            if not isinstance(cond, dict):
                continue
            cid = cond.get("id")
            if isinstance(cond.get("runs"), int) and cond["runs"] < MIN_REPEATS:
                errors.append(
                    f"{cid}: {cond['runs']} repeat(s); a pass needs at least {MIN_REPEATS} (VS-1)"
                )
            if not cond.get("thresholds"):
                errors.append(f"{cid}: pass condition has no MEASURED threshold verdicts")
        if not fault_injection:
            errors.append("pass report records no passing fault-injection check (VALIDATION_STRATEGY 2.6)")
        for entry in fault_injection:
            if isinstance(entry, dict) and entry.get("result") != "pass":
                errors.append(
                    f"fault_injection {entry.get('id')}: result is {entry.get('result')!r}; "
                    "a pass needs every recorded fault-injection check to pass"
                )
        if isinstance(criteria, dict) and criteria.get("all_pass") is not True:
            errors.append("pass status but acceptance_criteria.all_pass is not true")
    return errors


def validate_report(report) -> list[str]:
    """Schema (when available) plus semantic checks. Returns [] when valid."""
    if not isinstance(report, dict):
        return ["report must be a JSON object"]
    errors: list[str] = []
    try:
        import jsonschema
    except ImportError:
        jsonschema = None
    if jsonschema is not None:
        schema = json.loads(SCHEMA_PATH.read_text(encoding="utf-8"))
        validator = jsonschema.Draft202012Validator(schema)
        for err in sorted(validator.iter_errors(report), key=lambda e: list(e.path)):
            path = "/".join(str(p) for p in err.path) or "<root>"
            errors.append(f"schema: {path}: {err.message}")
    errors += _semantic_errors(report)
    return errors


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("report", type=Path, help="E3 campaign report JSON")
    args = parser.parse_args(argv)

    try:
        report = json.loads(args.report.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        print(f"ERROR:  {args.report}: {exc}")
        return 1
    errors = validate_report(report)
    if errors:
        for err in errors:
            print("ERROR:  ", err)
        print(f"{args.report}: invalid E3 report ({len(errors)} error(s))")
        return 1
    print(f"{args.report}: valid E3 report (status {report.get('status')})")
    return 0


if __name__ == "__main__":
    sys.exit(main())
