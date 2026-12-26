# Fleet-scale and multi-site readiness

> **Status:** Post-pilot engineering blueprint and gap inventory. Software simulation runs at small fleet sizes (2–3 robots in Gazebo CI, 6+ robots in Python simulator). No multi-site physical deployment or live third-party VDA 5050 master interoperability has been validated.
> **Related:** [IMPLEMENTATION_STATUS.md](IMPLEMENTATION_STATUS.md), [FACILITY_AND_FLEET_LAYER.md](../architecture/FACILITY_AND_FLEET_LAYER.md), [PRODUCTION_HARDENING.md](PRODUCTION_HARDENING.md), [ADR-017](../architecture/ARCHITECTURE_DECISION_RECORDS.md#adr-017--consolidated-operator-ui-shell-python-312-floor-and-language-boundary).

## 1. Fleet scale: facility graph and dispatch behavior

Current design (`src/valtoryn_facility/valtoryn_facility/coordinator.py`, `dispatch.py`, `pathfinding.py`):

- Whole-route reservation trades concurrency for a simple deadlock-free baseline (zero double-granted reservations invariant, `SLO-FC-03`).
- Offline robots finish their already-released base and are excluded from new dispatch (`#38`).
- Robots below `DEFAULT_MIN_BATTERY` (25%) are excluded from new order dispatch (`#42`).

Known scaling gaps (tracked openly in GitHub issues):

- `#330` — keeping orders waiting cleanly when every robot is busy.
- `#331` / `#332` / `#333` / `#348` — moving reservation window design, optional rollout, and policy comparison on shared maps/seeds.
- `#260` — slow coordinator step when large queues wait.
- Measure-first trigger (`ADR-017`): run `python tools/benchmark_fleet.py --report generated/bench.json` at `30` AMRs on `facilities/warehouse_ai2.yaml`; revisit coordinator implementation only if `coordinator_tick_p99_ms > 20 ms`.

## 2. Lane and node reservation under contention

- Current contention checks live in `tools/deadlock_stress_scenario.py`, `tools/single_lane_stall.py` (unit level, mocked Nav2 goal futures; no Gazebo run yet), and `tools/run_3robot_gazebo_check.py` (weekly Simulation workflow only).
- On the two-wheel simulated base, `run_3robot_gazebo_check.py` passed 5 of 7 live runs (`IMPLEMENTATION_STATUS.md`); live Gazebo results are informational and never physical validation.
- Required before higher-density site deployment: deterministic policy comparisons (`#333`), Gazebo single-lane stall verification (`SLS-1`), and measured `SLO-FC-02` / `SLO-FC-03` compliance across representative traffic.

## 3. Multi-site configuration and deployment model

Target isolation model (blueprint — **not yet deployed across multiple physical sites**):

| Concern | Isolation unit | Implementation note |
|---|---|---|
| Facility map & routes | Per-site `facilities/<site>.yaml` with independent `facility_map_version` | Validated via `tools/check_facility.py` |
| Robot variants & domain bounds | Per-site `config/robots/<variant>.yaml` + E4 readiness record (`config/e4/`) | E3 envelope checked per variant/floor/payload/speed |
| SLO targets & alerting | Per-site copy of `config/slos/fleet-slos.yaml` | Checked via `tools/check_slo.py` |
| Security credentials & TLS | Separate bearer tokens, TLS certs, and MQTT credentials per site | No shared credentials across sites |
| VDA 5050 MQTT namespaces | `vda5050/v3/{manufacturer}/{serialNumber}/...` scoped per site broker | Separate broker instance/ACL per facility |
| Backups & audit logs | Per-site encrypted snapshots and 5-year intervention/version log retention | See [PRODUCTION_HARDENING.md](PRODUCTION_HARDENING.md#5-backup-and-restore) |

## 4. VDA 5050 gateway interoperability

- Current CI evidence: unit tests plus an automated container test against Eclipse Mosquitto 2 (`tests.test_vda_mqtt_live`, `tools/mosquitto_smoke_check.py`).
- **Not yet validated:** testing against a live independent VDA 5050 fleet master (open under `#259` / `#347`).
- Known conformance gaps remain open: route following (`#363`), order horizon/updates (`#329`), unsupported actions (`#323`), last-will value (`#256`), and 3.0.1 schema checks (`#322`).
- Treat VDA 5050 as an optional external gateway — never as the internal architecture (`FR-F2`).
