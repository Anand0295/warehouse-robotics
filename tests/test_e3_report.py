#!/usr/bin/env python3
"""Tests for the E3 report schema/validator, the readiness gate tie-in and the
site-pilot envelope check (issues #21, #22, #23).

All fixtures are synthetic test data for the arithmetic and refusal paths.
They are never evidence.
"""

from __future__ import annotations

import copy
import io
import json
import tempfile
import unittest
from contextlib import redirect_stdout
from pathlib import Path

from valtoryn_tooling import e3_campaign, e3_report, site_pilot_eval

ROOT = Path(__file__).resolve().parent.parent
REPORT_TEMPLATE = ROOT / "config" / "e3" / "report-template.json"
CAMPAIGN_TEMPLATE = ROOT / "config" / "e3" / "campaign-template.yaml"


def _pass_report() -> dict:
    return {
        "schema_version": "1.0.0",
        "tool": "e3_campaign",
        "campaign_id": "unit-test-campaign",
        "robot": "valtoryn-ref-amr",
        "variant": "diff-v1",
        "evidence": "E3",
        "evidence_note": "unit test fixture",
        "ground_truth": {
            "method": "total_station",
            "reference": "traverse TS-01 calibration 2026-12",
            "uncertainty_m": 0.005,
            "clock_sync": "PTP",
        },
        "conditions": [
            {
                "id": f"{floor}-0kg-straight",
                "floor": floor,
                "payload_kg": 0.0,
                "speed_mps": 0.6,
                "manoeuvre": "straight_10m",
                "runs": 5,
                "metrics": {
                    "position_rmse_m": {
                        "n": 5, "mean": 0.01, "stdev": 0.001,
                        "upper95": 0.012, "lower95": 0.008,
                    }
                },
                "thresholds": [{
                    "id": "T-F4-01", "field": "position_rmse_m",
                    "status": "MEASURED", "value": 0.05, "comparator": "<=",
                    "tested": 0.012, "verdict": "pass",
                }],
            }
            for floor in ("concrete", "epoxy")
        ],
        "domain": {
            "floors": ["concrete", "epoxy"],
            "payloads_kg": [0.0],
            "speeds_mps": [0.6],
            "manoeuvres": ["straight_10m"],
        },
        "acceptance_criteria": {
            "rows_applied": 2, "rows_unmeasured": 0, "rows_breached": 0,
            "all_measured": True, "all_pass": True,
        },
        "fault_injection": [{
            "id": "FI-01",
            "fault": "CAN cable disconnect during motion",
            "expected_reaction": "drive stop within recorded time",
            "result": "pass",
        }],
        "blockers": [],
        "status": "pass",
    }


def _missions(source: str, duration: float = 100.0, **extra) -> list[dict]:
    return [
        {"task_id": f"task-{i}", "source": source, "duration_s": duration + i,
         "success": True, **extra}
        for i in range(3)
    ]


class E3ReportValidatorTests(unittest.TestCase):
    def test_valid_pass_report_is_accepted(self):
        self.assertEqual(e3_report.validate_report(_pass_report()), [])

    def test_template_is_rejected(self):
        template = json.loads(REPORT_TEMPLATE.read_text(encoding="utf-8"))
        errors = e3_report.validate_report(template)
        self.assertTrue(errors)
        self.assertTrue(any("placeholder" in e for e in errors), errors)
        self.assertTrue(any("blocker" in e for e in errors), errors)

    def test_missing_tool_evidence_or_status_is_rejected(self):
        for field in ("tool", "evidence", "status", "campaign_id", "ground_truth",
                      "conditions", "domain", "acceptance_criteria", "fault_injection"):
            with self.subTest(field=field):
                report = _pass_report()
                del report[field]
                self.assertTrue(e3_report.validate_report(report))

    def test_wrong_tool_or_evidence_is_rejected(self):
        for override in ({"tool": "eval_run"}, {"evidence": "E1"}, {"evidence": "E2"}):
            with self.subTest(override=override):
                report = _pass_report()
                report.update(override)
                self.assertTrue(e3_report.validate_report(report))

    def test_placeholder_ground_truth_is_rejected(self):
        report = _pass_report()
        report["ground_truth"]["reference"] = "<replace me>"
        errors = e3_report.validate_report(report)
        self.assertTrue(any("ground_truth.reference" in e for e in errors), errors)

    def test_hand_edited_domain_is_rejected(self):
        report = _pass_report()
        report["domain"]["floors"].append("expansion_joint")
        errors = e3_report.validate_report(report)
        self.assertTrue(any("does not match the measured conditions" in e for e in errors), errors)

    def test_pass_with_unmeasured_threshold_is_rejected(self):
        report = _pass_report()
        row = report["conditions"][0]["thresholds"][0]
        row["status"] = "PROPOSED"
        row["verdict"] = "unmeasured"
        errors = e3_report.validate_report(report)
        self.assertTrue(any("not MEASURED" in e or "verdict" in e for e in errors), errors)

    def test_pass_with_too_few_repeats_is_rejected(self):
        report = _pass_report()
        report["conditions"][0]["runs"] = 2
        errors = e3_report.validate_report(report)
        self.assertTrue(any("repeat" in e for e in errors), errors)

    def test_pass_without_fault_injection_is_rejected(self):
        report = _pass_report()
        report["fault_injection"] = []
        errors = e3_report.validate_report(report)
        self.assertTrue(any("fault-injection" in e for e in errors), errors)

    def test_pass_with_non_passing_fault_injection_is_rejected(self):
        report = _pass_report()
        report["fault_injection"].append({
            "id": "FI-02", "fault": "e-stop pressed",
            "expected_reaction": "controlled stop", "result": "fail",
        })
        errors = e3_report.validate_report(report)
        self.assertTrue(any("FI-02" in e for e in errors), errors)

    def test_pass_with_blockers_is_rejected(self):
        report = _pass_report()
        report["blockers"] = ["still incomplete"]
        self.assertTrue(any("blocker" in e for e in e3_report.validate_report(report)))

    def test_non_object_report_is_rejected(self):
        self.assertTrue(e3_report.validate_report([]))

    def test_cli_exit_codes(self):
        with tempfile.TemporaryDirectory() as tmp:
            valid = Path(tmp) / "report.json"
            valid.write_text(json.dumps(_pass_report()), encoding="utf-8")
            buf = io.StringIO()
            with redirect_stdout(buf):
                self.assertEqual(e3_report.main([str(valid)]), 0)
            self.assertIn("valid E3 report", buf.getvalue())

            invalid = Path(tmp) / "invalid.json"
            invalid.write_text(json.dumps({"tool": "e3_campaign"}), encoding="utf-8")
            with redirect_stdout(io.StringIO()):
                self.assertEqual(e3_report.main([str(invalid)]), 1)


class E3CampaignReportTests(unittest.TestCase):
    def test_campaign_report_carries_acceptance_and_fault_injection(self):
        manifest = e3_campaign.load_manifest(CAMPAIGN_TEMPLATE)
        manifest = copy.deepcopy(manifest)
        manifest["fault_injection"] = [{
            "id": "FI-01", "fault": "cable pull",
            "expected_reaction": "controlled stop", "result": "not_run",
        }]
        self.assertEqual(e3_campaign._semantic_errors(manifest), [])
        self.assertEqual(manifest["fault_injection"][0]["result"], "not_run")

    def test_manifest_template_validates(self):
        self.assertEqual(e3_campaign.validate_manifest(e3_campaign.load_manifest(CAMPAIGN_TEMPLATE)), [])

    def test_report_has_schema_version_and_is_strict_json(self):
        manifest = e3_campaign.load_manifest(CAMPAIGN_TEMPLATE)
        report, code, _ = e3_campaign.evaluate(manifest)
        self.assertEqual(code, 2)  # missing logs
        self.assertEqual(report["schema_version"], "1.0.0")
        self.assertIn("acceptance_criteria", report)
        self.assertIn("fault_injection", report)
        json.dumps(report, allow_nan=False)


class SitePilotEnvelopeTests(unittest.TestCase):
    def test_no_domain_fields_keeps_previous_behaviour(self):
        report = site_pilot_eval.evaluate(
            _missions("site"), _missions("sim"), evidence="E4", safety_case="SC-001"
        )
        self.assertTrue(report["claim_allowed"], report["claim_blockers"])
        self.assertEqual(report["envelope"]["status"], "not_exercised")

    def test_domain_fields_without_e3_report_are_refused(self):
        site = _missions("site", floor="concrete", payload_kg=0.0, speed_mps=0.6)
        report = site_pilot_eval.evaluate(
            site, _missions("sim"), evidence="E4", safety_case="SC-001"
        )
        self.assertFalse(report["claim_allowed"])
        self.assertEqual(report["envelope"]["status"], "missing_e3_report")
        self.assertNotIn("kpis", report)

    def test_in_envelope_missions_are_allowed(self):
        site = _missions("site", floor="concrete", payload_kg=0.0, speed_mps=0.6)
        report = site_pilot_eval.evaluate(
            site, _missions("sim"), evidence="E4", safety_case="SC-001",
            e3_report=_pass_report(),
        )
        self.assertTrue(report["claim_allowed"], report["claim_blockers"])
        self.assertEqual(report["envelope"]["status"], "in_envelope")
        self.assertEqual(report["envelope"]["checked_missions"], 3)
        self.assertTrue(report["claim_allowed"])

    def test_out_of_envelope_floor_payload_speed_are_refused(self):
        cases = (
            {"floor": "expansion_joint", "payload_kg": 0.0, "speed_mps": 0.6},
            {"floor": "concrete", "payload_kg": 25.0, "speed_mps": 0.6},
            {"floor": "concrete", "payload_kg": 0.0, "speed_mps": 1.0},
        )
        for extra in cases:
            with self.subTest(extra=extra):
                site = _missions("site", **extra)
                report = site_pilot_eval.evaluate(
                    site, _missions("sim"), evidence="E4", safety_case="SC-001",
                    e3_report=_pass_report(),
                )
                self.assertFalse(report["claim_allowed"])
                self.assertEqual(report["envelope"]["status"], "out_of_envelope")
                self.assertTrue(report["envelope"]["violations"])
                self.assertNotIn("kpis", report)

    def test_invalid_or_non_pass_e3_report_is_refused(self):
        site = _missions("site", floor="concrete", payload_kg=0.0, speed_mps=0.6)
        invalid = _pass_report()
        invalid["ground_truth"]["reference"] = "<placeholder>"
        report = site_pilot_eval.evaluate(
            site, _missions("sim"), evidence="E4", safety_case="SC-001",
            e3_report=invalid,
        )
        self.assertFalse(report["claim_allowed"])
        self.assertEqual(report["envelope"]["status"], "invalid_e3_report")

        incomplete = _pass_report()
        incomplete["status"] = "thresholds_unmeasured"
        report = site_pilot_eval.evaluate(
            site, _missions("sim"), evidence="E4", safety_case="SC-001",
            e3_report=incomplete,
        )
        self.assertFalse(report["claim_allowed"])
        self.assertEqual(report["envelope"]["status"], "e3_not_pass")

    def test_non_finite_envelope_fields_are_refused(self):
        site = [{"task_id": "t-0", "source": "site", "duration_s": 100.0,
                 "success": True, "payload_kg": float("nan")}]
        report = site_pilot_eval.evaluate(
            site, _missions("sim"), evidence="E4", safety_case="SC-001",
            e3_report=_pass_report(),
        )
        self.assertFalse(report["claim_allowed"])
        self.assertTrue(any("non-finite" in b for b in report["claim_blockers"]))

    def test_loader_rejects_bad_envelope_fields(self):
        for row in (
            {"floor": ""},
            {"floor": 5},
            {"payload_kg": -1.0},
            {"speed_mps": "fast"},
            {"speed_mps": float("inf")},
        ):
            with self.subTest(row=row):
                with tempfile.NamedTemporaryFile(
                    "w", suffix=".jsonl", delete=False, encoding="utf-8"
                ) as f:
                    f.write(json.dumps(
                        {"task_id": "t", "source": "site", "duration_s": 1.0,
                         "success": True, **row}
                    ) + "\n")
                with self.assertRaises(SystemExit):
                    site_pilot_eval.load_jsonl(f.name)

    def test_cli_enforces_envelope(self):
        with tempfile.TemporaryDirectory() as tmp:
            site = Path(tmp) / "site.jsonl"
            sim = Path(tmp) / "sim.jsonl"
            e3 = Path(tmp) / "e3.json"
            site.write_text("\n".join(json.dumps(r) for r in _missions(
                "site", floor="expansion_joint", payload_kg=0.0, speed_mps=0.6
            )) + "\n", encoding="utf-8")
            sim.write_text("\n".join(json.dumps(r) for r in _missions("sim")) + "\n",
                           encoding="utf-8")
            e3.write_text(json.dumps(_pass_report()), encoding="utf-8")
            with redirect_stdout(io.StringIO()):
                code = site_pilot_eval.main([
                    str(site), "--sim", str(sim), "--evidence", "E4",
                    "--safety-case", "SC-001", "--e3-report", str(e3),
                ])
            self.assertEqual(code, 2)


if __name__ == "__main__":
    unittest.main()
