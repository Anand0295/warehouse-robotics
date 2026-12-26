# Safety certification track (L0–L4)

> **Status:** Architecture and evidence-ladder mapping only. **No certified safety function exists in this repository today.** Every software safety module is groundwork at **L0 at most**. Passing unit tests, Gazebo simulations, or E4 site-pilot KPIs is never safety certification or conformity evidence.
> **Basis:** [R08 — Safety, Standards and Verification](../research/08-safety-and-verification.md) §4–5, [ADR-010](../architecture/ARCHITECTURE_DECISION_RECORDS.md), [FAULT_REACTION_MATRIX.md](FAULT_REACTION_MATRIX.md). Machine-readable state: [`config/safety/l0-l4-mapping.yaml`](../../config/safety/l0-l4-mapping.yaml).

## 1. Current L0–L4 evidence mapping

The engineering validation ladder (**E0–E4**) and the safety evidence ladder (**L0–L4**, `[FACT R08-S01]` / R08 §5.1) are independent axes.

| Item | Component | Current level | Target | Role / status | Gap to next level |
|---|---|---|---|---|---|
| `SAF-SW-01` | `src/valtoryn_safety/valtoryn_safety/safety_gate.py` | **L0** (simulated / unit-tested) | L0 | Non-protective software groundwork | Stays non-protective; certified logic belongs outside ROS (ADR-010) |
| `SAF-SW-02` | `src/valtoryn_safety/valtoryn_safety/safety_gate_consumer_node.py` | **L0** (simulated / CI check) | L0 | Fail-closed velocity gate (non-protective) | Relies on `simulated_safety_status_node` in CI |
| `SAF-SW-03` | `src/valtoryn_safety/valtoryn_safety/sim_safety_status_node.py` | **L0** (simulation fixture) | L0 | Simulated `SafetyStatus` source | Never deploy on physical hardware; replace with HA-6 read-only link |
| `SAF-BT-01` | `src/valtoryn_task_bt/include/valtoryn_task_bt/dock_robot_stub.hpp` | **NONE** | L3 | Fail-closed docking stub | Physical dock mechanism, charger interlock, L1–L3 validation |
| `SAF-BT-02` | `src/valtoryn_task_bt/include/valtoryn_task_bt/payload_stubs.hpp` | **NONE** | L3 | Fail-closed pick/drop stub | Physical payload actuator, retention sensing, hazard analysis, L1–L3 |
| `SAF-HW-01` | Independent safety controller | **NONE** | L4 | Certified protective logic (outside ROS) | Hardware selection, wiring, L1 HIL, L2 bench, L3 system, L4 assessor |
| `SAF-HW-02` | Protective safety scanner | **NONE** | L4 | Certified personnel detection (IEC 61496-3) | Selection, mounting, ISO 13855 field sizing, L2–L4 verification |
| `SAF-HW-03` | Emergency-stop chain | **NONE** | L4 | Hardwired E-stop (ISO 13850) | Circuit, reset interlock, L1–L4 verification |
| `SAF-HW-04` | Drive STO/SS1 & holding brake | **NONE** | L4 | Torque removal & power-off brake | Selection, stopping-distance measurement across loads/floors, L1–L4 |
| `SAF-PROC-01` | Risk assessment & conformity dossier | **NONE** | L4 | ISO 12100 / ISO 3691-4 / regulatory | Licensed standards, hazard log, accredited lab / notified-body review |

Behavior-tree docking (`dock_robot_stub.hpp`) and payload pick/drop (`payload_stubs.hpp`) remain intentionally **fail-closed** until physical mechanisms are implemented and validated.

## 2. Functional safety architecture (target boundary)

Per ADR-010 and R08 §4:

- **Non-safety domain (ROS 2, untrusted):** Nav2, perception, localization, fleet coordination, digital twin, navigation LiDAR, and `valtoryn_safety` nodes. Output velocity/mode *requests* only; never actuate protective functions.
- **Independent safety domain (certified hardware, outside ROS):** certified safety controller (PLC/safety module), protective safety scanner(s) distinct from nav LiDAR, hardwired E-stop chain (`[R08-S06]`), drive STO/SS1 outputs (`[R08-S49]`-style external safety chain), spring-applied power-off holding brake, and BMS hardware protection.
- **One-way trust:** the safety domain exposes read-only status (mode, stop reason, protective field state, fault) to ROS (`HA-6`, issue `#20`). ROS cannot override or mute a protective stop.
- **No ML in the safety domain:** learned models stay strictly on the non-safety side.

## 3. Required conformity assessment and third-party review

Any claim of functional safety, CE conformity, or deployment around people requires **external qualified assessment** — never self-certification:

1. **Risk assessment (`ISO 12100:2010`, `[R08-S05]`):** formal hazard identification, risk estimation, and risk reduction across all life phases (supplemented by STPA/HAZOP/FMEA per R08 §2.4).
2. **Type-C industrial-truck safety (`ISO 3691-4:2023`, `[R08-S01]`):** purchase the licensed full text and verify exact PLr allocations, person-detection tests, braking/stopping distances, stability, modes, and commissioning (items R08 §7 remain unresolved until inspected).
3. **SRP/CS validation (`ISO 13849-1:2023`, `[R08-S03]`):** architecture categories, MTTFd, DC, CCF, and PFH calculations for the assembled hardware chain (e.g. via SISTEMA).
4. **Regulatory conformity (EU Machinery Regulation `(EU) 2023/1230`, `[R08-S27]`):** compile technical documentation (10-year retention), execute the applicable conformity module, and engage a **notified body / accredited test lab** where required. For North American deployments, evaluate ANSI/A3 R15.08 (`[R08-S12]`) and applicable third-party standards with a qualified assessor.
5. **Re-validation trigger:** any change to safety-relevant fields (speed limits, field geometry, brake, payload mass, safety software/config) resets affected requirements down the L0–L4 ladder for re-verification.

Note: this repository does not provide legal advice or a compliance determination. All regulatory applicability decisions rest with a qualified assessor.
