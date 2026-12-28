#!/usr/bin/env python3
"""Unit, integration, simulation, persistence, and API tests for battery & charging scheduling."""
from __future__ import annotations

import http.client
import json
import tempfile
import threading
import unittest
from pathlib import Path

from valtoryn_facility.api import API_PREFIX, Credential, OrderService, make_server
from valtoryn_facility.battery_energy import (
    BatteryChargeState,
    BatteryConfig,
    BatteryMonitor,
    classify_charge_state,
    estimate_energy_for_route,
)
from valtoryn_facility.charging_scheduler import (
    ChargingScheduler,
    ChargingSchedulerConfig,
    ChargingStationStatus,
)
from valtoryn_facility.coordinator import FleetCoordinator, OrderState
from valtoryn_facility.dispatch import Capability, OrderRequest, RobotState
from valtoryn_facility.facility_model import load_facility
from valtoryn_facility.sim import FleetSimulator
from valtoryn_facility.state_io import load_state, save_state
from valtoryn_tooling.run_fleet_sim import MOVE_CAPABILITIES

REPO = Path(__file__).resolve().parent.parent
WMS_CRED = Credential("wms", "wms-tok", frozenset({"wms"}))
OP_CRED = Credential("ops", "ops-tok", frozenset({"operator"}))
GW_CRED = Credential("gw", "gw-tok", frozenset({"gateway:amr_01"}))


def _make_fleet(facility, count: int, *, battery: float = 0.90) -> dict[str, RobotState]:
    caps = {
        name: Capability(name=name, kind="behavior", verified=True, verification_ref="sim:test")
        for name in MOVE_CAPABILITIES
    }
    picks = [n for n in sorted(facility.nodes) if n.startswith("pick_")]
    return {
        f"amr_{i + 1:02d}": RobotState(
            robot_id=f"amr_{i + 1:02d}",
            capabilities=dict(caps),
            at_node=picks[i % len(picks)],
            battery=battery,
        )
        for i in range(count)
    }


def _order(oid: str, pickup: str, dropoff: str, *, priority: int = 0, robot_id: str = "") -> OrderRequest:
    return OrderRequest(
        order_id=oid,
        idempotency_key=f"key-{oid}",
        task_type="move_pallet",
        required_capabilities=MOVE_CAPABILITIES,
        pickup_node=pickup,
        dropoff_node=dropoff,
        priority=priority,
        robot_id=robot_id,
    )


class BatteryAndEnergyUnitTests(unittest.TestCase):
    def setUp(self) -> None:
        self.facility = load_facility(REPO / "facilities" / "warehouse_ai2.yaml")

    def test_battery_state_classification_and_monitor_totals(self) -> None:
        cfg = BatteryConfig(low_threshold=0.30, critical_threshold=0.15, charge_resume=0.80, full_threshold=0.98)
        self.assertEqual(classify_charge_state(0.99, cfg), BatteryChargeState.FULLY_CHARGED)
        self.assertEqual(classify_charge_state(0.60, cfg), BatteryChargeState.IDLE)
        self.assertEqual(classify_charge_state(0.60, cfg, discharging=True), BatteryChargeState.DISCHARGING)
        self.assertEqual(classify_charge_state(0.25, cfg), BatteryChargeState.LOW_BATTERY)
        self.assertEqual(classify_charge_state(0.10, cfg), BatteryChargeState.CRITICAL_BATTERY)
        self.assertEqual(classify_charge_state(0.45, cfg, charging=True), BatteryChargeState.CHARGING)
        self.assertEqual(classify_charge_state(0.99, cfg, charging=True), BatteryChargeState.FULLY_CHARGED)
        self.assertEqual(classify_charge_state(None, cfg), BatteryChargeState.UNKNOWN)

        mon = BatteryMonitor(cfg)
        mon.record_level("amr_01", 0.80, 0.0)
        mon.record_level("amr_01", 0.50, 10.0, discharging=True)
        rec = mon.record_level("amr_01", 0.65, 20.0, charging=True, charge_rate=0.01, target_soc=0.80)
        self.assertAlmostEqual(rec.energy_consumed_soc, 0.30, places=4)
        self.assertAlmostEqual(rec.energy_charged_soc, 0.15, places=4)
        self.assertAlmostEqual(rec.eta_full_s or 0.0, 15.0, places=2)

    def test_missing_stale_and_invalid_battery_data_handled_safely(self) -> None:
        cfg = BatteryConfig(stale_after_s=10.0)
        mon = BatteryMonitor(cfg)
        mon.record_level("amr_01", 0.70, 0.0)
        self.assertTrue(mon.is_data_usable("amr_01", 5.0))
        self.assertFalse(mon.is_data_usable("amr_01", 25.0))
        self.assertTrue(mon.records["amr_01"].stale)

        bad = mon.record_invalid("amr_02", "sensor_timeout", 5.0)
        self.assertFalse(bad.valid)
        self.assertEqual(bad.charge_state, BatteryChargeState.UNKNOWN)
        self.assertFalse(mon.is_data_usable("amr_02", 5.0))

        est = estimate_energy_for_route(float("nan"), self.facility, config=cfg)
        self.assertFalse(est.sufficient)
        self.assertEqual(est.reason, "missing_or_invalid_battery_data")

    def test_predictive_energy_estimation_checks_task_charger_and_reserve(self) -> None:
        cfg = BatteryConfig(battery_range_m=100.0, loaded_factor=1.5, emergency_reserve=0.10, task_overhead_soc=0.02)
        leg1 = self.facility.shortest_path("pick_1", "pick_4")
        leg2 = self.facility.shortest_path("pick_4", "drop_4")
        assert leg1 is not None and leg2 is not None
        ok_est = estimate_energy_for_route(
            0.95, self.facility, route_to_pickup=leg1, route_to_dropoff=leg2,
            charger_nodes=["charge_1", "charge_4"], config=cfg,
        )
        self.assertTrue(ok_est.sufficient)
        self.assertEqual(ok_est.nearest_charger_node, "charge_4")
        self.assertGreater(ok_est.required_soc, ok_est.task_energy + ok_est.transit_energy)

        low_est = estimate_energy_for_route(
            0.25, self.facility, route_to_pickup=leg1, route_to_dropoff=leg2,
            charger_nodes=["charge_1", "charge_4"], config=cfg,
        )
        self.assertFalse(low_est.sufficient)
        self.assertIn("insufficient_energy", low_est.reason)

    def test_invalid_battery_config_raises(self) -> None:
        with self.assertRaises(ValueError):
            BatteryConfig(low_threshold=0.90, charge_resume=0.50)


class ChargingSchedulerUnitTests(unittest.TestCase):
    def setUp(self) -> None:
        self.facility = load_facility(REPO / "facilities" / "warehouse_ai2.yaml")

    def test_station_selection_conflicts_expiry_and_queue_priority(self) -> None:
        sched = ChargingScheduler(
            self.facility,
            config=ChargingSchedulerConfig(max_stations=2, reservation_ttl_s=20.0),
        )
        self.assertEqual(len(sched.stations), 2)
        sids = sorted(sched.stations)

        sel1 = sched.select_station("amr_01", "pick_1", 0.25)
        assert sel1 is not None
        sched.reserve_station(sel1.station.station_id, "amr_01", 0.0)
        # Cannot double-book the same station.
        with self.assertRaises(ValueError):
            sched.reserve_station(sel1.station.station_id, "amr_02", 1.0)

        # Second robot gets the other free station.
        sel2 = sched.select_station("amr_02", "pick_1", 0.22)
        assert sel2 is not None
        self.assertNotEqual(sel2.station.station_id, sel1.station.station_id)
        sched.reserve_station(sel2.station.station_id, "amr_02", 1.0)

        # No free station remains when allow_busy=False.
        self.assertIsNone(sched.select_station("amr_03", "pick_1", 0.20, allow_busy=False))

        # Critical robot jumps ahead in queue.
        sched.enqueue_robot("amr_03", 2.0, 0.24, priority=0, critical=False, station_id=sids[0])
        sched.enqueue_robot("amr_04", 3.0, 0.08, priority=1, critical=True, station_id=sids[0])
        self.assertEqual([q.robot_id for q in sched.stations[sids[0]].queue], ["amr_04", "amr_03"])

        # Reservation TTL expiry frees un-docked reservation safely.
        expired = sched.expire_reservations(25.0)
        self.assertEqual(len(expired), 2)
        self.assertTrue(all(st.is_free for st in sched.stations.values()))

    def test_station_failure_and_recovery(self) -> None:
        sched = ChargingScheduler(self.facility, config=ChargingSchedulerConfig(max_stations=2))
        sids = sorted(sched.stations)
        sched.mark_occupied(sids[0], "amr_01", 0.0)
        sched.enqueue_robot("amr_02", 1.0, 0.20, station_id=sids[0])
        affected = sched.set_station_failed(sids[0], 2.0, reason="overvoltage")
        self.assertEqual(set(affected), {"amr_01", "amr_02"})
        self.assertEqual(sched.stations[sids[0]].status, ChargingStationStatus.FAULTED)
        self.assertEqual([q.robot_id for q in sched.waiting_queue], ["amr_02"])
        sched.recover_station(sids[0], 5.0)
        self.assertTrue(sched.stations[sids[0]].is_free)


class ChargingIntegrationAndSimTests(unittest.TestCase):
    def setUp(self) -> None:
        self.facility = load_facility(REPO / "facilities" / "warehouse_ai2.yaml")

    def test_low_battery_task_exclusion_and_emergency_reassignment(self) -> None:
        robots = _make_fleet(self.facility, 2, battery=0.90)
        bcfg = BatteryConfig(
            battery_range_m=120.0, low_threshold=0.30, critical_threshold=0.15,
            charge_resume=0.80, emergency_reserve=0.10, enforce_energy_checks=True,
            allow_emergency_reassignment=True,
        )
        coord = FleetCoordinator(self.facility, robots, battery_config=bcfg)
        # amr_01 lacks energy for pick_1->drop_4+charger+reserve; amr_02 handles it.
        robots["amr_01"].battery = 0.28
        coord.submit(_order("ord-e1", "pick_1", "drop_4"), t=0.0)
        started = coord.assign_pending(t=0.0)
        self.assertEqual(len(started), 1)
        self.assertEqual(started[0].robot_id, "amr_02")

        # Robot with enough energy is allowed to finish safely without interruption.
        robots["amr_02"].battery = 0.85
        res_ok = coord.evaluate_charging_and_energy(1.0)
        self.assertEqual(res_ok["emergency_reassignments"], [])

        # If amr_02 drops below critical mid-route, task reassigns to healthy robot.
        robots["amr_01"].battery = 0.90
        robots["amr_02"].battery = 0.10
        res_em = coord.evaluate_charging_and_energy(2.0)
        self.assertIn("amr_02", res_em["emergency_reassignments"])
        self.assertEqual(coord.order("ord-e1").robot_id, "amr_01")
        self.assertEqual(coord.order("ord-e1").state, OrderState.IN_PROGRESS)

    def test_multi_robot_competing_for_limited_chargers_and_failover(self) -> None:
        robots = _make_fleet(self.facility, 4, battery=0.35)
        bcfg = BatteryConfig(
            battery_range_m=120.0, low_threshold=0.30, critical_threshold=0.12,
            charge_resume=0.82, emergency_reserve=0.08, enforce_energy_checks=True,
        )
        ccfg = ChargingSchedulerConfig(max_stations=2, reservation_ttl_s=120.0, default_charge_rate=0.025)
        coord = FleetCoordinator(
            self.facility, robots, battery_config=bcfg, charging_config=ccfg,
            charge_threshold=0.30, charge_resume=0.82, charge_rate=0.025,
        )
        # Send all 4 robots below threshold simultaneously: 2 reserve, 2 queue.
        for rid, soc in (("amr_01", 0.24), ("amr_02", 0.22), ("amr_03", 0.18), ("amr_04", 0.26)):
            coord.set_battery(rid, soc, 0.0)
        self.assertEqual(len(coord.charge_tasks), 2)
        self.assertGreaterEqual(len(coord.charging_scheduler.all_queued()), 2)

        # Submit 2 orders and run deterministic simulation until charging + orders complete.
        coord.submit(_order("ord-s1", "pick_1", "drop_1"), t=1.0)
        coord.submit(_order("ord-s2", "pick_2", "drop_2"), t=1.0)
        sim = FleetSimulator(coord, dt=0.5)
        report = sim.run(max_seconds=300.0)
        self.assertTrue(report["converged"], report["violations"])
        self.assertEqual(report["violations"], [])
        self.assertTrue(all(o["state"] == "COMPLETED" for o in report["orders"]))
        self.assertTrue(all(r["battery"] >= 0.30 for r in report["robots"].values()))

        # Station failure failover & persistence round-trip.
        sid = sorted(coord.charging_scheduler.stations)[0]
        coord.set_battery("amr_01", 0.20, sim.time + 1.0)
        coord.fail_charging_station(sid, sim.time + 2.0, reason="connector fault")
        self.assertEqual(coord.charging_scheduler.stations[sid].status, ChargingStationStatus.FAULTED)
        with tempfile.TemporaryDirectory() as tmp:
            p = Path(tmp) / "state.json"
            save_state(coord, p)
            loaded = load_state(self.facility, p)
        self.assertEqual(loaded.charging_scheduler.stations[sid].status, ChargingStationStatus.FAULTED)
        self.assertIn("amr_01", loaded.battery_monitor.records)


class ChargingApiTests(unittest.TestCase):
    def setUp(self) -> None:
        self.facility = load_facility(REPO / "facilities" / "warehouse_ai2.yaml")
        self.coord = FleetCoordinator(self.facility, _make_fleet(self.facility, 2, battery=0.50))
        self.service = OrderService(self.facility, self.coord)
        self.server = make_server(
            self.service, host="127.0.0.1", port=0, log=None,
            credentials=(WMS_CRED, OP_CRED, GW_CRED),
        )
        self.thread = threading.Thread(target=self.server.serve_forever, daemon=True)
        self.thread.start()
        self.host, self.port = self.server.server_address[:2]

    def tearDown(self) -> None:
        self.server.shutdown()
        self.server.server_close()
        self.service.recorder.close()
        self.thread.join(timeout=5)

    def _req(self, method: str, path: str, body: dict | None = None, token: str = "") -> tuple[int, dict]:
        conn = http.client.HTTPConnection(self.host, self.port, timeout=10)
        hdrs = {"Content-Type": "application/json", "Connection": "close"}
        if token:
            hdrs["Authorization"] = f"Bearer {token}"
        payload = None if body is None else json.dumps(body).encode("utf-8")
        try:
            conn.request(method, f"{API_PREFIX}{path}", body=payload, headers=hdrs)
            resp = conn.getresponse()
            raw = resp.read().decode("utf-8")
            return resp.status, json.loads(raw or "{}")
        finally:
            conn.close()

    def test_charging_routes_rbac_and_dashboard_snapshot(self) -> None:
        st, _ = self._req("POST", "/charging/stations", {"action": "fail", "station_id": "charger_1"}, token=WMS_CRED.token)
        self.assertEqual(st, 403)
        st, _ = self._req("POST", "/charging/schedule", {}, token=GW_CRED.token)
        self.assertEqual(st, 403)

        st, snap = self._req("GET", "/charging", token=WMS_CRED.token)
        self.assertEqual(st, 200)
        self.assertEqual(snap["summary"]["total_stations"], 4)

        st, res = self._req(
            "POST", "/charging/stations", {"action": "fail", "station_id": "charger_1", "reason": "breaker trip"},
            token=OP_CRED.token,
        )
        self.assertEqual(st, 200)
        self.assertEqual(res["charging"]["summary"]["faulted_stations"], 1)

        st, res = self._req(
            "POST", "/charging/stations", {"action": "recover", "station_id": "charger_1"}, token=OP_CRED.token
        )
        self.assertEqual(st, 200)
        self.assertEqual(res["charging"]["summary"]["faulted_stations"], 0)

        st, res = self._req("POST", "/charging/schedule", {}, token=OP_CRED.token)
        self.assertEqual(st, 200)
        self.assertIn("dispatched", res["result"])

        st, dash = self._req("GET", "/dashboard/state", token=OP_CRED.token)
        self.assertEqual(st, 200)
        self.assertIn("charging", dash)


if __name__ == "__main__":
    unittest.main()
