# Fleet Intelligence & Multi-Robot Optimization

> Status: **implemented and software-simulated only**. Not physically validated, not safety-rated, and not trained on real-world warehouse telemetry. See [IMPLEMENTATION_STATUS.md](IMPLEMENTATION_STATUS.md).

## Architecture

The fleet intelligence layer attaches cleanly to `TwinEngine` as `self.intelligence` (`FleetIntelligence`) without altering existing `TwinEngine` mixin methods, `WarehouseAssistant` rule ordering, or `FleetCoordinator` safety/reservation guarantees:

| File | Responsibility |
|---|---|
| `config/intelligence/fleet-intelligence.yaml` | Tunable parameters for EWMA forecasting, severity thresholds, allocator weights, and dynamic rerouting cooldowns. |
| `src/valtoryn_facility/valtoryn_facility/congestion_predictor.py` | Deterministic EWMA + reserved-route inflow congestion predictor (`LOW`, `MEDIUM`, `HIGH`, `CRITICAL`), congestion duration tracking, hot-edge weights, and alternative route suggestions. |
| `src/valtoryn_facility/valtoryn_facility/task_allocator.py` | Modular task allocator supporting `baseline_nearest` and `weighted_intelligent` strategies (distance, battery headroom, workload, zone congestion, priority), duplicate guards, reassignment cooldowns, and assignment rationale explanations. |
| `src/valtoryn_facility/valtoryn_facility/dynamic_router.py` | Multi-robot route conflict detection and safe congestion-aware recalculation delegating through `FleetCoordinator.reroute_robot` (never bypassing holds, pauses, or e-stop). |
| `src/valtoryn_facility/valtoryn_facility/intelligence_assistant.py` | Read-only grounded query engine answering operational questions from live state, refusing safety-bypass prompts, with an optional modular LLM adapter callable (default: `deterministic_query_engine`). |
| `src/valtoryn_facility/valtoryn_facility/fleet_intelligence.py` | Orchestrator integrating predictor, allocator, router, assistant, battery analytics, delayed task detection, zone occupancy, and unavailable-robot reassignment. |
| `src/valtoryn_facility/valtoryn_facility/intelligence_scenarios.py` | Nine reproducible simulation scenarios kept separate from the seven legacy `scenarios.py` specs. |

## API Endpoints (under `/api/v1/v2/intelligence`)

| Method | Path | Scope | Purpose |
|---|---|---|---|
| `GET` | `/intelligence/state` | any authenticated | Combined congestion forecast, allocator, routing, battery, delayed tasks, and zone occupancy (`?zone=`, `?robot=`) |
| `GET` | `/intelligence/congestion` | any authenticated | Zone severity levels, hot edges, and alternative route suggestions |
| `GET` | `/intelligence/allocator` | any authenticated | Active strategy, recent decisions, and reassignment history |
| `GET` | `/intelligence/explain/{order_id}` | any authenticated | Rationale for why a task was assigned to its robot |
| `POST` | `/intelligence/allocate` | `wms`, `operator` | Score eligible robots and create a task |
| `POST` | `/intelligence/strategy` | `operator` | Switch between `baseline_nearest` and `weighted_intelligent` |
| `POST` | `/intelligence/route-recommend` | compute (unscoped) | Compare A* vs congestion-aware A* using live predicted edge penalties |
| `POST` | `/intelligence/assistant` | read-only (unscoped) | Answer operational questions from live state (never bypasses safety) |
| `GET` | `/intelligence/scenarios` | any authenticated | List the 9 reproducible intelligence scenarios |
| `POST` | `/intelligence/scenarios/run` | `operator` | Execute one intelligence scenario |

## Commands

```bash
# Run intelligence unit, integration, scenario, and HTTP tests
python -m unittest tests.test_fleet_intelligence -v

# List or run all 9 reproducible intelligence scenarios
python tools/run_intelligence_scenarios.py --list
python tools/run_intelligence_scenarios.py --all

# Compare baseline vs intelligent across 4 multi-robot scenarios (JSON + SVG chart)
python tools/benchmark_intelligence.py
```

Generated reports (`generated/intelligence_benchmark_report.json` and `generated/intelligence_benchmark_chart.svg`) stay untracked and contain software-simulation measurements only.

## Known Limitations

- Congestion prediction uses deterministic statistical EWMA + reserved-route inflow rather than a trained ML model.
- Dynamic rerouting delegates to `FleetCoordinator.reroute_robot`, which safely declines to reroute when no conflict-free path exists or a robot is held/paused/e-stopped.
- ROS 2 / Gazebo live physics verification is run separately in CI workflows and was not executed on this Windows host.
