"""Tests for the E4 site-pilot readiness gate (issue #22, SP-G1).

The gate must refuse a pilot on incomplete evidence, stale/unsigned/unmeasured
E3 reports, out-of-envelope site conditions, or undefined hardware fault
reactions, and must never claim the safety case itself was verified.
"""

from __future__ import annotations

import copy
import io
import json
import tempfile
import unittest
from contextlib import redirect_stdout
from datetime import datetime, timezone
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent

from valtoryn_tooling import site_pilot_eval as spe  # noqa: E402
from valtoryn_tooling import site_pilot_readiness as spr  # noqa: E402

TEMPLATE = ROOT / "config" / "e4" / "site-pilot-template.yaml"
FIXED_NOW = datetime(2026, 12, 26, 12, 0, 0, tzinfo=timezone.utc)


def _e3_report(
    status: str = "pass",
    tool: str = "e3_campaign",
    evidence: str = "E3",
    **overrides,
) -> dict:
    report = {
        "tool": tool,
        "evidence": evidence,
        "status": status,
        "campaign_id": "e3-unit-test",
        "robot": "valtoryn-ref-amr",
        "variant": "diff-v1",
        "generated_at": "2026-12-20T10:00:00Z",
        "signature": {"signed_by": "qa-lead", "value": "sig-abc123"},
        "ground_truth": {"method": "motion_capture", "reference": "rig-A"},
        "domain": {
            "floors": ["concrete", "epoxy"],
            "payloads_kg": [0.0, 25.0, 50.0],
            "speeds_mps": [0.3, 0.6],
            "min_aisle_width_m": 1.7,
        },
        "conditions": [
            {
                "id": "concrete-50kg",
                "floor": "concrete",
                "payload_kg": 50.0,
                "speed_mps": 0.6,
                "runs": 5,
                "metrics": {"position_rmse_m": {"n": 5, "mean": 0.02}},
            }
        ],
        "blockers": [],
    }
    report.update(overrides)
    return report


def _write_resolved_matrix(tmp: Path) -> Path:
    path = tmp / "FAULT_REACTION_MATRIX.md"
    path.write_text(
        "# Fault-reaction matrix\n\n"
        "## 1. Software\n\n"
        "## 2. Hardware reactions\n\n"
        "| # | Fault / condition | Intended owner | Status |\n"
        "|---|---|---|---|\n"
        "| 12 | Emergency stop pressed | Safety controller | DEFINED (HW-01) |\n\n"
        "## 3. E4 enforcement\n",
        encoding="utf-8",
    )
    return path


def _record(tmp: Path, e3: dict | None = None, **overrides) -> dict:
    e3_path = tmp / "e3_campaign.json"
    e3_path.write_text(json.dumps(e3 if e3 is not None else _e3_report()), encoding="utf-8")
    record = {
        "schema_version": "1.0.0",
        "pilot_id": "pilot-unit-test",
        "site": "warehouse-A",
        "phase5_closure": "phase5-closure-2026-12",
        "e3_report": str(e3_path),
        "site_agreement": "agreement-2026-12",
        "safety_case": "iso-3691-4-case-ref",
        "site_survey": "survey-2026-12",
        "logging_plan": "both logs JSONL per SITE_PILOT section 3",
        "domain": {
            "floors": ["concrete", "epoxy"],
            "max_payload_kg": 50,
            "max_speed_mps": 0.6,
            "min_aisle_width_m": 1.8,
        },
        "task_mix": [
            {"class": "pick_drop", "missions": 4, "repeats": 5},
            {"class": "aisle_transit", "missions": 3, "repeats": 5},
            {"class": "cross_aisle", "missions": 3, "repeats": 5},
        ],
    }
    record.update(overrides)
    return record


def _checks(report: dict, cid: str) -> dict:
    return next(c for c in report["checks"] if c["id"] == cid)


class RecordValidationTest(unittest.TestCase):
    def test_template_is_structurally_valid(self):
        self.assertEqual(spr.validate_record(spr.load_record(TEMPLATE)), [])

    def test_duplicate_floors_are_rejected(self):
        record = copy.deepcopy(spr.load_record(TEMPLATE))
        record["domain"]["floors"] = ["concrete", "concrete"]
        self.assertTrue(any("duplicates" in e for e in spr._semantic_errors(record)))

    def test_duplicate_task_classes_are_rejected(self):
        record = copy.deepcopy(spr.load_record(TEMPLATE))
        record["task_mix"][1]["class"] = record["task_mix"][0]["class"]
        self.assertTrue(any("duplicate task classes" in e for e in spr._semantic_errors(record)))

    def test_validate_only_cli(self):
        buf = io.StringIO()
        with redirect_stdout(buf):
            code = spr.main([str(TEMPLATE), "--validate-only"])
        self.assertEqual(code, 0, buf.getvalue())
        self.assertIn("valid readiness record", buf.getvalue())


class ReadinessTest(unittest.TestCase):
    def test_complete_record_on_a_passing_e3_is_ready(self):
        with tempfile.TemporaryDirectory() as tmp:
            t = Path(tmp)
            report, code, lines = spr.evaluate(
                _record(t),
                as_of=FIXED_NOW,
                fault_matrix_path=_write_resolved_matrix(t),
            )
            self.assertEqual(code, 0, lines)
            self.assertEqual(report["status"], "ready")
            self.assertEqual(report["decision"], "READY")
            self.assertEqual(report["blocked_checks"], [])
            self.assertEqual(report["reasons"], [])
            self.assertTrue(all(c["status"] == "pass" for c in report["checks"]),
                            report["checks"])
            self.assertEqual(report["warnings"], [])
            self.assertFalse(report["safety_boundary"]["safety_certified"])
            self.assertFalse(report["safety_boundary"]["production_ready"])

    def test_real_repo_fault_matrix_blocks_readiness(self):
        with tempfile.TemporaryDirectory() as tmp:
            report, code, lines = spr.evaluate(_record(Path(tmp)), as_of=FIXED_NOW)
            self.assertEqual(code, 2)
            self.assertEqual(report["decision"], "BLOCKED")
            self.assertEqual(_checks(report, "FRM-1")["status"], "blocked")
            self.assertIn("FRM-1", report["blocked_checks"])
            self.assertTrue(any("FRM-1" in line for line in lines))

    def test_template_is_blocked_by_placeholders(self):
        report, code, lines = spr.evaluate(spr.load_record(TEMPLATE), as_of=FIXED_NOW)
        self.assertEqual(code, 2)
        self.assertEqual(report["status"], "blocked")
        self.assertEqual(report["decision"], "BLOCKED")
        self.assertTrue(any("placeholder" in line for line in lines), lines)
        self.assertFalse(any(c["id"] == "SP-2a" for c in report["checks"]),
                         "a placeholder E3 path must not be opened")

    def test_unmeasured_e3_campaign_blocks_the_pilot(self):
        with tempfile.TemporaryDirectory() as tmp:
            t = Path(tmp)
            report, code, lines = spr.evaluate(
                _record(t, e3=_e3_report(status="thresholds_unmeasured")),
                as_of=FIXED_NOW,
                fault_matrix_path=_write_resolved_matrix(t),
            )
            self.assertEqual(code, 2)
            self.assertEqual(_checks(report, "SP-2a")["status"], "blocked")
            self.assertTrue(any("SP-2a" in line for line in lines), lines)

    def test_missing_measured_data_blocks(self):
        with tempfile.TemporaryDirectory() as tmp:
            t = Path(tmp)
            e3 = _e3_report(conditions=[])
            report, code, _ = spr.evaluate(
                _record(t, e3=e3),
                as_of=FIXED_NOW,
                fault_matrix_path=_write_resolved_matrix(t),
            )
            self.assertEqual(code, 2)
            self.assertEqual(_checks(report, "SP-2b")["status"], "blocked")

    def test_synthetic_e3_report_blocks(self):
        with tempfile.TemporaryDirectory() as tmp:
            t = Path(tmp)
            e3 = _e3_report(synthetic=True)
            report, code, _ = spr.evaluate(
                _record(t, e3=e3),
                as_of=FIXED_NOW,
                fault_matrix_path=_write_resolved_matrix(t),
            )
            self.assertEqual(code, 2)
            self.assertEqual(_checks(report, "DOM-0")["status"], "blocked")
            self.assertEqual(_checks(report, "SP-2b")["status"], "blocked")

    def test_stale_and_missing_timestamp_block(self):
        with tempfile.TemporaryDirectory() as tmp:
            t = Path(tmp)
            matrix = _write_resolved_matrix(t)
            stale = _e3_report(generated_at="2025-01-01T00:00:00Z")
            report, code, _ = spr.evaluate(_record(t, e3=stale), as_of=FIXED_NOW, fault_matrix_path=matrix)
            self.assertEqual(code, 2)
            self.assertEqual(_checks(report, "SP-2c")["status"], "blocked")
            self.assertIn("stale", _checks(report, "SP-2c")["detail"])

            missing = _e3_report()
            del missing["generated_at"]
            report, code, _ = spr.evaluate(_record(t, e3=missing), as_of=FIXED_NOW, fault_matrix_path=matrix)
            self.assertEqual(code, 2)
            self.assertEqual(_checks(report, "SP-2c")["status"], "blocked")

    def test_unsigned_or_placeholder_signature_blocks(self):
        with tempfile.TemporaryDirectory() as tmp:
            t = Path(tmp)
            matrix = _write_resolved_matrix(t)
            unsigned = _e3_report()
            del unsigned["signature"]
            report, code, _ = spr.evaluate(_record(t, e3=unsigned), as_of=FIXED_NOW, fault_matrix_path=matrix)
            self.assertEqual(code, 2)
            self.assertEqual(_checks(report, "SP-2d")["status"], "blocked")

            placeholder = _e3_report(signature="<unsigned>")
            report, code, _ = spr.evaluate(_record(t, e3=placeholder), as_of=FIXED_NOW, fault_matrix_path=matrix)
            self.assertEqual(code, 2)
            self.assertEqual(_checks(report, "SP-2d")["status"], "blocked")

    def test_string_signature_accepted(self):
        with tempfile.TemporaryDirectory() as tmp:
            t = Path(tmp)
            e3 = _e3_report(signature="gpg:abc123def456")
            report, code, lines = spr.evaluate(
                _record(t, e3=e3),
                as_of=FIXED_NOW,
                fault_matrix_path=_write_resolved_matrix(t),
            )
            self.assertEqual(code, 0, lines)
            self.assertEqual(_checks(report, "SP-2d")["status"], "pass")

    def test_missing_e3_report_blocks(self):
        with tempfile.TemporaryDirectory() as tmp:
            record = _record(Path(tmp))
            Path(record["e3_report"]).unlink()
            report, code, _ = spr.evaluate(record, as_of=FIXED_NOW)
            self.assertEqual(code, 2)
            self.assertEqual(_checks(report, "DOM-0")["status"], "blocked")

    def test_wrong_report_type_blocks(self):
        with tempfile.TemporaryDirectory() as tmp:
            t = Path(tmp)
            matrix = _write_resolved_matrix(t)
            for kwargs in ({"tool": "eval_run"}, {"evidence": "E1"}):
                report, code, _ = spr.evaluate(
                    _record(t, e3=_e3_report(**kwargs)),
                    as_of=FIXED_NOW,
                    fault_matrix_path=matrix,
                )
                self.assertEqual(code, 2, kwargs)
                self.assertEqual(_checks(report, "DOM-0")["status"], "blocked", kwargs)

    def test_floor_outside_the_e3_domain_blocks(self):
        with tempfile.TemporaryDirectory() as tmp:
            t = Path(tmp)
            record = _record(t)
            record["domain"]["floors"] = ["concrete", "expansion_joint"]
            report, code, _ = spr.evaluate(
                record, as_of=FIXED_NOW, fault_matrix_path=_write_resolved_matrix(t)
            )
            self.assertEqual(code, 2)
            detail = _checks(report, "DOM-1")["detail"]
            self.assertIn("expansion_joint", detail)

    def test_payload_above_the_e3_domain_blocks(self):
        with tempfile.TemporaryDirectory() as tmp:
            t = Path(tmp)
            record = _record(t)
            record["domain"]["max_payload_kg"] = 75
            report, code, _ = spr.evaluate(
                record, as_of=FIXED_NOW, fault_matrix_path=_write_resolved_matrix(t)
            )
            self.assertEqual(code, 2)
            self.assertEqual(_checks(report, "DOM-2")["status"], "blocked")

    def test_speed_above_the_e3_domain_blocks(self):
        with tempfile.TemporaryDirectory() as tmp:
            t = Path(tmp)
            record = _record(t)
            record["domain"]["max_speed_mps"] = 1.0
            report, code, _ = spr.evaluate(
                record, as_of=FIXED_NOW, fault_matrix_path=_write_resolved_matrix(t)
            )
            self.assertEqual(code, 2)
            self.assertEqual(_checks(report, "DOM-3")["status"], "blocked")

    def test_aisle_narrower_than_e3_blocks(self):
        with tempfile.TemporaryDirectory() as tmp:
            t = Path(tmp)
            record = _record(t)
            record["domain"]["min_aisle_width_m"] = 1.4
            report, code, _ = spr.evaluate(
                record, as_of=FIXED_NOW, fault_matrix_path=_write_resolved_matrix(t)
            )
            self.assertEqual(code, 2)
            self.assertEqual(_checks(report, "DOM-4")["status"], "blocked")

    def test_incomplete_site_survey_checklist_blocks(self):
        with tempfile.TemporaryDirectory() as tmp:
            t = Path(tmp)
            record = _record(
                t,
                site_survey_checklist={
                    "floor_condition": True,
                    "aisle_widths_measured": True,
                    "obstacles_mapped": False,
                    "charging_zones_verified": True,
                    "network_coverage_logged": True,
                },
            )
            report, code, _ = spr.evaluate(
                record, as_of=FIXED_NOW, fault_matrix_path=_write_resolved_matrix(t)
            )
            self.assertEqual(code, 2)
            self.assertEqual(_checks(report, "SP-5c")["status"], "blocked")
            self.assertIn("obstacles_mapped", _checks(report, "SP-5c")["detail"])

    def test_small_task_mix_is_a_warning_not_a_blocker(self):
        with tempfile.TemporaryDirectory() as tmp:
            t = Path(tmp)
            record = _record(t)
            record["task_mix"] = [{"class": "pick_drop", "missions": 2, "repeats": 3}]
            report, code, _ = spr.evaluate(
                record, as_of=FIXED_NOW, fault_matrix_path=_write_resolved_matrix(t)
            )
            self.assertEqual(code, 0)
            self.assertEqual(report["status"], "ready")
            self.assertEqual(len(report["warnings"]), 3, report["warnings"])

    def test_e3_report_without_domain_blocks(self):
        with tempfile.TemporaryDirectory() as tmp:
            t = Path(tmp)
            e3 = _e3_report()
            e3["domain"] = {}
            report, code, _ = spr.evaluate(
                _record(t, e3=e3),
                as_of=FIXED_NOW,
                fault_matrix_path=_write_resolved_matrix(t),
            )
            self.assertEqual(code, 2)
            self.assertEqual(_checks(report, "DOM-2")["status"], "blocked")
            self.assertEqual(_checks(report, "DOM-3")["status"], "blocked")

    def test_report_is_deterministic_and_strict_json(self):
        with tempfile.TemporaryDirectory() as tmp:
            t = Path(tmp)
            matrix = _write_resolved_matrix(t)
            record = _record(t)
            first, _, _ = spr.evaluate(record, as_of=FIXED_NOW, fault_matrix_path=matrix)
            second, _, _ = spr.evaluate(record, as_of=FIXED_NOW, fault_matrix_path=matrix)
            self.assertEqual(json.dumps(first, sort_keys=True), json.dumps(second, sort_keys=True))
            json.dumps(first, allow_nan=False)

    def test_cli_blocked_exits_two(self):
        with tempfile.TemporaryDirectory() as tmp:
            record = _record(Path(tmp), e3=_e3_report(status="thresholds_unmeasured"))
            path = Path(tmp) / "record.yaml"
            path.write_text(yaml.safe_dump(record), encoding="utf-8")
            buf = io.StringIO()
            with redirect_stdout(buf):
                code = spr.main([str(path)])
            self.assertEqual(code, 2, buf.getvalue())
            self.assertIn("status: blocked", buf.getvalue())

    def test_note_never_claims_safety_verification(self):
        with tempfile.TemporaryDirectory() as tmp:
            t = Path(tmp)
            report, _, _ = spr.evaluate(
                _record(t), as_of=FIXED_NOW, fault_matrix_path=_write_resolved_matrix(t)
            )
            self.assertIn("cannot verify", report["note"])


class SitePilotEvalExtendedTest(unittest.TestCase):
    def _mission(self, source: str, task_id: str, run: int, duration_s: float, **extra) -> dict:
        rec = {
            "task_id": task_id,
            "robot": "amr01",
            "run": run,
            "source": source,
            "duration_s": duration_s,
            "success": True,
            "deviation_m": 0.03,
            "interventions": 0,
            "downtime_s": 5.0,
            "fault_recovery_s": 12.0,
            "floor": "concrete",
            "payload_kg": 25.0,
            "speed_mps": 0.5,
        }
        rec.update(extra)
        return rec

    def test_extended_kpis_and_summary_metrics(self):
        site = [self._mission("site", f"t{i}", r, 100.0) for i in range(3) for r in range(2)]
        sim = [self._mission("sim", f"t{i}", r, 100.0, downtime_s=0.0) for i in range(3) for r in range(2)]
        report = spe.evaluate(
            site,
            sim,
            evidence="E4",
            safety_case="SC-001",
            e3_domain={"floors": ["concrete"], "payloads_kg": [0.0, 50.0], "speeds_mps": [0.6]},
        )
        self.assertTrue(report["claim_allowed"])
        self.assertAlmostEqual(report["summary_kpis"]["site"]["throughput_missions_per_hr"], 36.0)
        self.assertAlmostEqual(report["summary_kpis"]["site"]["availability"], 0.95)
        self.assertAlmostEqual(report["summary_kpis"]["sim"]["availability"], 1.0)
        for kpi in ("deviation_m", "interventions", "fault_recovery_s"):
            self.assertIn(kpi, report["kpis"])
        self.assertEqual(report["envelope_check"]["out_of_envelope_count"], 0)
        self.assertEqual(report["flags"], [])

    def test_flags_out_of_envelope_and_statistically_weak(self):
        site = [
            self._mission("site", "t0", 0, 100.0, floor="gravel", payload_kg=80.0, speed_mps=1.2),
            self._mission("site", "t0", 1, 300.0),
        ]
        sim = [
            self._mission("sim", "t0", 0, 100.0),
            self._mission("sim", "t0", 1, 105.0),
        ]
        report = spe.evaluate(
            site,
            sim,
            evidence="E4",
            safety_case="SC-001",
            e3_domain={"floors": ["concrete"], "payloads_kg": [0.0, 50.0], "speeds_mps": [0.6]},
        )
        self.assertTrue(report["claim_allowed"])
        self.assertEqual(report["envelope_check"]["out_of_envelope_count"], 1)
        flag_types = {f["type"] for f in report["flags"]}
        self.assertIn("out_of_envelope", flag_types)
        self.assertIn("statistically_weak", flag_types)


if __name__ == "__main__":
    unittest.main()
