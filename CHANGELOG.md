# Changelog

Changes that matter to someone who runs the software, connects to it or builds on it, newest first. The maintainers write this file. There has been no release yet, so everything is under *Unreleased*; the package version is 0.1.0.

This file starts on 22 December 2026. Earlier changes, and internal work such as module splits, are in the [work log](docs/WORK_PROGRESS.md). What works today, and with which evidence, is in the [implementation status](docs/engineering/IMPLEMENTATION_STATUS.md). Nothing listed here has been tested on a physical robot.

## Unreleased

### Added: E3 validation enablement and E4 gate ([#392](https://github.com/valtoryn/warehouse-robotics/pull/392))

- **E3 report schema and validator:** `tools/e3_report.py` checks a campaign report against `schemas/e3-report.schema.json` and the evidence rules: a `pass` report needs non-placeholder ground truth, at least five repeats per condition, `MEASURED` passing thresholds, matching domain and a passing fault-injection check. Invalid or incomplete reports are refused with exit 1. `tools/e3_campaign.py` now records `schema_version`, `acceptance_criteria` and `fault_injection` in its report, and campaign manifests accept an optional `fault_injection` list. Start from `config/e3/report-template.json` (deliberately rejected until filled in).
- **Readiness gate checks the E3 report:** `tools/site_pilot_readiness.py` validates the E3 report with the new validator (exit 2 on invalid evidence) and still blocks unless the report is a `pass` and the site floor, payload and speed are inside the E3 domain.
- **Site-pilot envelope check:** `tools/site_pilot_eval.py` accepts `--e3-report`. When a site mission records `floor`, `payload_kg` or `speed_mps`, the tool blocks the claim unless the E3 report is valid and passing and every mission is inside the E3-validated envelope. Without an E3 report such records fail closed.
- **Documents:** the [E3 campaign plan](docs/engineering/E3_CAMPAIGN_PLAN.md) and the supervised [drive/CAN bench bring-up runbook](docs/engineering/DRIVE_BENCH_BRINGUP_RUNBOOK.md). The runbook states that virtual-bus evidence is E1 only and lists the E-stop, STO and protective-scanner prerequisites, which are not implemented in this repository.

No physical hardware has been validated by these changes; the E3 and E4 evidence gates remain blocked until measured data exists.

### Changed: check these if you use the API, the gateway or the tools

- **VDA 5050 orders:** an order that is not fully released is refused. Before, the robot was driven past the released part. An order update is refused, and so is an `orderId` that another robot already uses. A repeated message is ignored. ([#280](https://github.com/valtoryn/warehouse-robotics/pull/280))
- **VDA 5050 orders with one node:** accepted when the robot is on that node, and completed at dispatch without driving. Refused when the robot is elsewhere or the node has actions. Before, every such order was refused. (osamaPY, [#358](https://github.com/valtoryn/warehouse-robotics/pull/358))
- **Whole numbers in the API:** `priority`, `quantity` and other integer fields refuse text, `true`/`false`, `null` and fractions with 400. `1.0` is still accepted. (osamaPY, [#285](https://github.com/valtoryn/warehouse-robotics/pull/285))
- **Switches in the API:** `active` for the stop of one robot, `enabled` for auto-assign and `auto_dispatch` for a new task accept only `true` and `false`. Everything else is refused with 400. Before, `null` or `0` released a stopped robot. Leave `auto_dispatch` out to follow the auto-assign setting; `null` no longer does that. (z4forzubair, [#378](https://github.com/valtoryn/warehouse-robotics/pull/378))
- **Obstacles:** `active` accepts only `true` and `false`, and `radius` must be a number above 0. Everything else is refused with 400. Before, `"radius": null` caused a 500. (Nurik0016, [#388](https://github.com/valtoryn/warehouse-robotics/pull/388))
- **Robot ids:** a new robot id must have 1 to 64 letters, digits or `. _ : -` and start with a letter or digit. The scenario builder checks this too. ([#356](https://github.com/valtoryn/warehouse-robotics/pull/356); DankOMaster, [#374](https://github.com/valtoryn/warehouse-robotics/pull/374))
- **Inventory items:** a new item with an unknown `location_node`, a negative weight or threshold, or a text field that is blank or not text is refused with 400. Fields that are left out keep their defaults. (tsomoore, [#367](https://github.com/valtoryn/warehouse-robotics/pull/367))
- **Scenario builder:** numbers sent as text, fractions for whole numbers, `null` for a list and list entries of the wrong type are refused with 400. Before, they were converted, dropped or caused a 500. (tsomoore, [#366](https://github.com/valtoryn/warehouse-robotics/pull/366))
- **Running a custom scenario:** two robots with the same id, and an unknown node or edge, are refused with 400, and the running simulation is kept. Before, an unknown node was replaced by another one, or the simulation was reset before the request was refused. An empty `at_node` still means "choose a node". (DankOMaster, [#374](https://github.com/valtoryn/warehouse-robotics/pull/374))
- **Customer orders:** an order line without a `sku` is refused with 400. Before, it silently became `SKU-102`. ([#242](https://github.com/valtoryn/warehouse-robotics/pull/242))
- **Server token:** `serve_fleet_api.py` and `fleet_ros_bridge.py` stop with an error when the token on the command line is empty. (osamaPY, [#355](https://github.com/valtoryn/warehouse-robotics/pull/355))
- **Safety certification track groundwork (`L0`–`L4`):** added `schemas/l0-l4-mapping.schema.json`, `schemas/hazard-log.schema.json`, `config/safety/hazard-log.yaml` (10 preliminary unassessed AMR hazards mapped to target safety functions, hardware owners, and fault-matrix rows), and `tools/check_safety_track.py` (validates schemas/artifact paths, rejects unbacked `L1`–`L4` or certification claims, verifies `DockRobotStub`/`PayloadPickStub`/`PayloadDropStub` stay fail-closed, and exits `2` on `--check-certification-gate`). Expanded `config/safety/l0-l4-mapping.yaml` (adding `motion_gate.py`, `safety_monitor_node.py`, `lifecycle_supervisor.py` defect `#281`, and `daemon.py` / `SAF-HW-05`), `docs/engineering/FAULT_REACTION_MATRIX.md` (explicit `L-level`, non-protective software action, and hazard/SF cross-references), `docs/engineering/SAFETY_CERTIFICATION_TRACK.md` (full architecture, software audit, and third-party review plan), `SAFETY_DISCLAIMER.md`, and `tests/test_safety_track.py`. Wired `check_safety_track.py --validate-only` into `.github/scripts/python-checks.sh`. **No certified safety function exists (`L1`–`L4` unachieved).**
- **Multi-site configuration model, fleet-scale checks, interoperability matrix, and VDA 5050 live-test procedure:** added `schemas/multi-site.schema.json`, `config/sites/multi-site-demo.yaml` (two simulated sites, Config A + Config B), and `tools/gen_multi_site.py` (enforces unique `site_id`, `mqtt_namespace`, `api_bind`, `coordinator.port`, `wms_endpoint`, `robot_id`, per-site `start_node`, TLS scheme rules, `FacilityMap.validate()`, optional `facility_map_version` match, charging bay node typing, and `check_config.py` C1/C2 checks; emits `E0` isolated per-site JSON bundles). Added `tools/run_fleet_scale_check.py` (deterministic `E1` checks at 6 and 12 robots on `warehouse_ai2.yaml`, 4-robot contention on `warehouse_ref.yaml`, 8-robot / 4-bay charging at scale, and degraded-coordinator behavior; transparently reports `yield_egress_overlap_ticks` and `SLO-FC-01` latency overruns — `tick_p99_ms` = 35.7 ms at 6 robots and 105.7 ms at 12 robots on the measured dev host). Added `schemas/interoperability-matrix.schema.json`, `config/interop/interoperability-matrix.yaml`, and `docs/engineering/VDA5050_LIVE_INTEROP.md` (explicitly `BLOCKED-HW/LIVE` untested, with real `tools/run_vda_bridge.py` CLI flags). Wired `gen_multi_site.py --validate-only` and `run_fleet_scale_check.py --fleet-sizes 6,12` into `.github/scripts/python-checks.sh` and added `tests/test_multi_site_and_fleet_scale.py`. No physical multi-site deployment, live VDA 5050 master test, or safety certification exists.
- **Facility routing cache snapshot:** `FacilityMap.search_route()` now snapshots `_zone_state()` once per search instead of recomputing `_zone_signature()` on every candidate edge, reducing `run_fleet_scale_check.py` step time ~5× without changing routing semantics.
- **Post-pilot hardening, platform generalization, and L0–L4 safety track:** added `config/slos/fleet-slos.yaml`, `schemas/slo-definitions.schema.json`, and `tools/check_slo.py` (with `--check-production-gate` blocking on `[UNRESOLVED]` hardware rows in `FAULT_REACTION_MATRIX.md`); added `config/safety/l0-l4-mapping.yaml` and `docs/engineering/{PRODUCTION_HARDENING,SAFETY_CERTIFICATION_TRACK,FLEET_SCALE_AND_MULTI_SITE}.md`; documented differential-drive assumptions (`#346`) in `HARDWARE_ABSTRACTION.md`, added the Config A vs Config B validated-configurations table in `IMPLEMENTATION_STATUS.md`, updated `SAFETY_DISCLAIMER.md`, and recorded the post-pilot review note on `ADR-017` (still `Proposed`). Software groundwork and documentation only; no certified safety function or production deployment exists.
- **E4 site-pilot readiness gate and KPI evaluation:** `tools/site_pilot_readiness.py` now validates E3 reports against `schemas/e3-campaign-report.schema.json`, requires measured condition data, a fresh `generated_at` timestamp, and a `signature`, enforces aisle width when declared (`DOM-4`), checks optional `site_survey_checklist` items (`SP-5c`), blocks pilot readiness when `docs/engineering/FAULT_REACTION_MATRIX.md` has `[UNRESOLVED]` Section 2 hardware reactions (`FRM-1`), and emits a machine-readable `decision`, `blocked_checks`, `reasons`, `evidence_labels`, and `safety_boundary`. `tools/site_pilot_eval.py` adds throughput, cycle time, deviation, interventions, availability, and fault recovery time KPIs, optional `--e3-report` out-of-envelope flagging, and statistically weak comparison flags. Software groundwork only; no physical E3/E4 data exists.
- **Checks without evidence:** `run_scenarios.py` fails when scenario metrics are missing or unreadable, `check_identity.py` fails when a motion module declares no identity, and `check_config.py` refuses a version range it cannot read. ([#276](https://github.com/valtoryn/warehouse-robotics/pull/276))
- **Simulated robot:** the base has two driven wheels and two passive casters, like the reference specification. ([#235](https://github.com/valtoryn/warehouse-robotics/pull/235))

### Fixed

Orders and fleet

- A cancelled order stays cancelled. Clearing tasks or cancelling a customer order used to leave it in the queue, and it was dispatched later. ([#276](https://github.com/valtoryn/warehouse-robotics/pull/276))
- A robot that is paused or on its way to a charger is no longer sent to a siding to let others pass. ([#276](https://github.com/valtoryn/warehouse-robotics/pull/276))
- A paused robot is no longer assigned new orders by `select_robot()` / `FleetCoordinator.assign_pending()`; orders queue with a retryable `PAUSED` denial until a robot resumes or another free robot is available ([#278](https://github.com/valtoryn/warehouse-robotics/issues/278)).
- The shift log keeps recording after the event buffer is full. ([#276](https://github.com/valtoryn/warehouse-robotics/pull/276))
- The simulated clock continues after a restart from a state file. Older state files still load. ([#279](https://github.com/valtoryn/warehouse-robotics/pull/279))
- Battery levels and distances that are not finite numbers in range are refused, so a battery level stays between 0 and 1. (DankOMaster, [#290](https://github.com/valtoryn/warehouse-robotics/pull/290))

HTTP API and server

- A request with a robot id, start node or SKU that is not text is refused before anything changes. Before, such a robot id could make later requests fail with 500. ([#356](https://github.com/valtoryn/warehouse-robotics/pull/356))
- A maintenance fault or service job for an unknown robot returns 404, and an id that is not text returns 400. Before, both were recorded. (tsomoore, [#364](https://github.com/valtoryn/warehouse-robotics/pull/364))
- Adding or replenishing an item without a valid `sku` returns 400. An unknown SKU still returns 404 when replenishing. (DankOMaster, [#289](https://github.com/valtoryn/warehouse-robotics/pull/289); osamaPY, [#288](https://github.com/valtoryn/warehouse-robotics/pull/288))
- An empty, missing or unreadable token file stops the server with one clear line. (osamaPY, [#355](https://github.com/valtoryn/warehouse-robotics/pull/355))

ROS 2 and simulation

- With `safety_gate:=True`, the motion gate is the only publisher of the drive command, and each robot has its own gate. Before, Nav2's collision monitor published next to it, and the extra robots had no gate. The gate is a software function, not a certified safety function. ([#277](https://github.com/valtoryn/warehouse-robotics/pull/277))
- The gate sends zero velocity when the last request is older than 0.5 s. Before, it repeated the last request without end. ([#277](https://github.com/valtoryn/warehouse-robotics/pull/277))
- The Nav2 dock is at the charger and names the right plugin. No docking run has been done yet. ([#279](https://github.com/valtoryn/warehouse-robotics/pull/279))
- The task executor refuses a `loop_rate_hz` that is zero, negative or not finite, and shuts down on every exit path. (Muzzy5150, [#283](https://github.com/valtoryn/warehouse-robotics/pull/283))

Tools

- `run_scenarios.py --runs` with a simulation that is already running resets the robot's position estimate between runs, and prints a warning when that fails. Before, the reset message was malformed and the error was hidden. Not yet run in a live simulation. ([#373](https://github.com/valtoryn/warehouse-robotics/pull/373))
- The ROS and Gazebo check launchers work from a folder whose name has spaces or shell characters, and do not run such a name as a command. ([#371](https://github.com/valtoryn/warehouse-robotics/pull/371))
- `check_params.py` uses the path it is given. (Nurik0016, [#234](https://github.com/valtoryn/warehouse-robotics/pull/234))
- `check_params.py` prints a readable error for broken YAML, a file it cannot read and a directory. All errors go to stderr; schema errors went to stdout before. (Nurik0016, [#381](https://github.com/valtoryn/warehouse-robotics/pull/381))
- `check_params.py` refuses a file whose `parameters` is missing or not a list, and entries that are not mappings, with or without `jsonschema` installed. (Nurik0016, [#387](https://github.com/valtoryn/warehouse-robotics/pull/387))
- `benchmark_fleet.py` prints `n/a` for orders per simulated hour when no simulated time has passed. Before, the summary failed. (luxiaoyu070, [#376](https://github.com/valtoryn/warehouse-robotics/pull/376))
- `check_docs.py` checks only files that git knows, so a virtual environment in the checkout is not scanned. (omar-aloush, [#240](https://github.com/valtoryn/warehouse-robotics/pull/240))
- `check_docs.py` keeps underscores in heading anchors, as GitHub does. (Vuap12, [#253](https://github.com/valtoryn/warehouse-robotics/pull/253))
- `check_docs.py --build-sources` no longer deletes sources. ([#247](https://github.com/valtoryn/warehouse-robotics/pull/247))

### Known gaps

- The gateway does not follow the route of a VDA 5050 order. It plans its own way from the first to the last node, and reports an order that returns to its start as completed without driving ([#363](https://github.com/valtoryn/warehouse-robotics/issues/363)).
- Nothing tells the drive to stop when the drive daemon dies ([#334](https://github.com/valtoryn/warehouse-robotics/issues/334)).
- The gateway accepts VDA 5050 orders of two or more nodes with actions, but does not perform the actions ([#323](https://github.com/valtoryn/warehouse-robotics/issues/323)).
- Adding an SKU that already exists overwrites the stored item ([#291](https://github.com/valtoryn/warehouse-robotics/issues/291)).

The other open work is in the [roadmap](ROADMAP.md).
