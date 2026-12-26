#!/usr/bin/env python3
"""Regression tests for field validation on POST /api/v1/v2/obstacles."""
from __future__ import annotations

import unittest

from tests.test_api_scopes import OPERATOR, ScopeTestBase, bearer


class V2ObstacleValidationTests(ScopeTestBase):
    def setUp(self) -> None:
        self.serve(credentials=(OPERATOR,))

    def _obstacle_count(self) -> int:
        status, payload = self.request("GET", "/v2/obstacles", headers=bearer(OPERATOR.token))
        self.assertEqual(status, 200, payload)
        return payload["count"]

    def test_invalid_active_returns_400_and_adds_nothing(self) -> None:
        before = self._obstacle_count()
        for bad_active in (None, 0, 1, "false", "true"):
            with self.subTest(active=bad_active):
                status, payload = self.request(
                    "POST",
                    "/v2/obstacles",
                    {"label": "Bad active", "active": bad_active},
                    headers=bearer(OPERATOR.token),
                )
                self.assertEqual(status, 400, payload)
                self.assertEqual(payload["error"]["code"], "INVALID_REQUEST")
                self.assertIn("active", payload["error"]["detail"])
        self.assertEqual(self._obstacle_count(), before)

    def test_invalid_radius_returns_400_and_adds_nothing(self) -> None:
        before = self._obstacle_count()
        for bad_radius in (None, True, False, 0, -1.0, "not-a-number", "NaN", "inf"):
            with self.subTest(radius=bad_radius):
                status, payload = self.request(
                    "POST",
                    "/v2/obstacles",
                    {"label": "Bad radius", "radius": bad_radius},
                    headers=bearer(OPERATOR.token),
                )
                self.assertEqual(status, 400, payload)
                self.assertEqual(payload["error"]["code"], "INVALID_REQUEST")
                self.assertIn("radius", payload["error"]["detail"])
        self.assertEqual(self._obstacle_count(), before)

    def test_valid_active_and_radius_values_are_accepted(self) -> None:
        headers = bearer(OPERATOR.token)

        status, default_obs = self.request("POST", "/v2/obstacles", {"label": "Default"}, headers=headers)
        self.assertEqual(status, 201, default_obs)
        self.assertIs(default_obs["obstacle"]["active"], True)
        self.assertEqual(default_obs["obstacle"]["radius"], 0.9)

        status, disabled_obs = self.request(
            "POST",
            "/v2/obstacles",
            {"label": "Disabled", "active": False, "radius": 1.25},
            headers=headers,
        )
        self.assertEqual(status, 201, disabled_obs)
        self.assertIs(disabled_obs["obstacle"]["active"], False)
        self.assertEqual(disabled_obs["obstacle"]["radius"], 1.25)

        status, enabled_obs = self.request(
            "POST",
            "/v2/obstacles",
            {"label": "Enabled", "active": True, "radius": 0.5},
            headers=headers,
        )
        self.assertEqual(status, 201, enabled_obs)
        self.assertIs(enabled_obs["obstacle"]["active"], True)
        self.assertEqual(enabled_obs["obstacle"]["radius"], 0.5)


if __name__ == "__main__":
    unittest.main()
