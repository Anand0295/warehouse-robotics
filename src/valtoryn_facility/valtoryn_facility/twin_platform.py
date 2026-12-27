#!/usr/bin/env python3
"""Unified multi-warehouse digital-twin platform hub attached to ``TwinEngine``.

Composes:
  - ``TwinSyncEngine`` (state checksums, latency, stale/disconnect detection)
  - ``SessionReplayStore`` (warehouse-scoped persistent recording & replay)
  - ``WarehouseRegistry`` (isolated multi-warehouse management & comparison)
  - ``layout_editor`` (pre-simulation layout validation & import/export)
  - ``deployment_config`` (environment profile checks & version status)
"""
from __future__ import annotations

import os
import threading
from typing import Any

from .deployment_config import evaluate_deployment
from .layout_editor import export_layout, validate_layout
from .replay_sessions import SessionReplayStore
from .twin_sync import SyncConfig, TwinSyncEngine
from .warehouse_registry import WarehouseRegistry


class TwinPlatformHub:
    """Thread-safe platform layer attached to ``TwinEngine`` as ``self.platform``."""

    def __init__(self, twin: Any, *, primary_warehouse_id: str = "site_primary") -> None:
        self.twin = twin
        self.warehouse_id = primary_warehouse_id
        self._lock = threading.RLock()
        sync_hz = _env_float("VALTORYN_SYNC_HZ", 4.0)
        stale_s = _env_float("VALTORYN_STALE_AFTER_S", 5.0)
        self.sync = TwinSyncEngine(
            primary_warehouse_id,
            SyncConfig(update_hz=sync_hz, stale_after_s=stale_s, disconnect_after_s=max(stale_s * 3.0, 15.0)),
        )
        replay_db = os.environ.get("VALTORYN_REPLAY_DB") or None
        max_ses = int(_env_float("VALTORYN_MAX_SESSIONS", 50.0))
        self.replays = SessionReplayStore(replay_db, max_sessions_per_warehouse=max_ses)
        self.registry = WarehouseRegistry(primary_warehouse_id, twin.service)
        self._tick_counter = 0
        self._active_session_id: str | None = None

    def on_tick(self, dt: float) -> None:
        """Sample live simulation state into sync health and active replay session."""
        del dt
        with self._lock:
            self._tick_counter += 1
            sample_every = max(1, int(round(4.0 / max(0.25, self.sync.config.update_hz))))
            if self._tick_counter % sample_every != 1 and self._tick_counter > 1:
                return
            active_sid = self._active_session_id
        st = self.twin.v2_state()
        self.sync.ingest_state(st, origin="simulated")
        if active_sid is not None:
            try:
                self.replays.record_frame(active_sid, self.warehouse_id, st)
            except KeyError:
                with self._lock:
                    self._active_session_id = None

    def start_recording(self, name: str = "", *, seed: int | None = None, warehouse_id: str = "") -> dict[str, Any]:
        wid = warehouse_id.strip() or self.warehouse_id
        self.registry.get_service(wid)  # fail closed on unknown warehouse
        meta = self.replays.start_session(
            wid,
            name,
            data_origin="simulated",
            seed=seed,
            config={"algorithm": self.twin.algorithm, "scenario": self.twin.active_scenario},
        )
        if wid == self.warehouse_id:
            with self._lock:
                self._active_session_id = meta["session_id"]
        return meta

    def stop_recording(self, session_id: str, *, warehouse_id: str = "") -> dict[str, Any]:
        wid = warehouse_id.strip() or self.warehouse_id
        meta = self.replays.stop_session(session_id, wid)
        with self._lock:
            if self._active_session_id == session_id:
                self._active_session_id = None
        return meta

    def summary(self) -> dict[str, Any]:
        with self._lock:
            active_sid = self._active_session_id
        return {
            "warehouse_id": self.warehouse_id,
            "sync": self.sync.health(),
            "active_session_id": active_sid,
            "warehouse_count": len(self.registry._warehouses),
            "session_count": len(self.replays.list_sessions(self.warehouse_id, limit=50)),
            "deployment": evaluate_deployment(),
        }

    def validate_layout(self, layout: dict[str, Any]) -> dict[str, Any]:
        return validate_layout(layout)

    def export_active_layout(self, fmt: str = "json") -> tuple[str, str]:
        return export_layout(self.twin.facility, fmt=fmt)

    def reset(self) -> None:
        with self._lock:
            self._tick_counter = 0
            self.sync.reset()


def _env_float(name: str, default: float) -> float:
    raw = os.environ.get(name, "").strip()
    if not raw:
        return default
    try:
        return float(raw)
    except ValueError:
        return default
