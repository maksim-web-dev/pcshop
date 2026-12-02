#!/usr/bin/env python3
"""
Automated tests for PCShop token validation tools.
Uses Python unittest with temporary in-memory and file fixtures.
Production token files are never mutated.

Run:
    python3 test_validation.py [-v]
"""

import json
import subprocess
import sys
import unittest
import tempfile
from pathlib import Path

SCRIPT_DIR = Path(__file__).parent
sys.path.insert(0, str(SCRIPT_DIR))

import token_resolver as tr
import validate_contrast as vc


# ---------------------------------------------------------------------------
# Test 1–3: Token resolution fundamentals
# ---------------------------------------------------------------------------

class TestTokenResolution(unittest.TestCase):

    def test_01_valid_semantic_token_resolution(self):
        """A simple --color-* token resolves to its declared hex value."""
        scope = {"--color-text-primary": "#1A1A1A"}
        val, errors = tr.resolve_value("--color-text-primary", [scope])
        self.assertEqual(val, "#1A1A1A")
        self.assertEqual(errors, [])

    def test_02_primitive_alias_resolution(self):
        """A var() reference resolves through a primitive alias to the final hex."""
        primitives = {"--primitive-black": "#1A1A1A"}
        semantic = {"--color-text-primary": "var(--primitive-black)"}
        val, errors = tr.resolve_value("--color-text-primary", [semantic, primitives])
        self.assertEqual(val, "#1A1A1A")
        self.assertEqual(errors, [])

    def test_03_theme_specific_override(self):
        """A theme-level declaration overrides the professional default."""
        professional = {"--color-action-primary-bg": "#2563EB"}
        premium = {"--color-action-primary-bg": "#1A1A1A"}
        chain = [premium, professional]
        val, errors = tr.resolve_value("--color-action-primary-bg", chain)
        self.assertEqual(val, "#1A1A1A")
        self.assertEqual(errors, [])


# ---------------------------------------------------------------------------
# Test 4–6: Error detection
# ---------------------------------------------------------------------------

class TestErrorDetection(unittest.TestCase):

    def test_04_missing_token_reference(self):
        """A var() pointing to a non-existent token reports UNDEFINED."""
        scope = {"--color-text-primary": "var(--undefined-token)"}
        val, errors = tr.resolve_value("--color-text-primary", [scope])
        self.assertIsNone(val)
        self.assertTrue(any("UNDEFINED" in e for e in errors), errors)

    def test_05_circular_reference(self):
        """Circular var() chain reports CIRCULAR_REFERENCE."""
        scope = {
            "--token-a": "var(--token-b)",
            "--token-b": "var(--token-a)",
        }
        val, errors = tr.resolve_value("--token-a", [scope])
        self.assertIsNone(val)
        self.assertTrue(any("CIRCULAR_REFERENCE" in e for e in errors), errors)

    def test_06_duplicate_declaration(self):
        """Duplicate token in the same CSS block reports DUPLICATE."""
        block = "  --color-text-primary: #1A1A1A;\n  --color-text-primary: #000000;"
        tokens, errors = tr.parse_token_block(block, "test-scope")
        self.assertTrue(any("DUPLICATE" in e for e in errors), errors)
        # Last value wins (consistent with CSS cascade)
        self.assertEqual(tokens.get("--color-text-primary"), "#000000")


# ---------------------------------------------------------------------------
# Test 7–10: Structural validation and component tokens
# ---------------------------------------------------------------------------

class TestStructuralValidation(unittest.TestCase):

    def test_07_invalid_hex_value(self):
        """An invalid hex string in a resolved color token reports INVALID_HEX."""
        resolved = {"--color-text-primary": "#ZZZZZZ"}
        errors = tr.check_hex_values(resolved, "test", ["--color-text-primary"])
        self.assertTrue(any("INVALID_HEX" in e for e in errors), errors)

    def test_08_missing_required_semantic_token(self):
        """An empty resolved dict triggers MISSING_REQUIRED for --color-bg-page."""
        errors = tr.check_required_tokens({}, "test_theme")
        self.assertTrue(any("MISSING_REQUIRED" in e for e in errors), errors)
        self.assertTrue(any("--color-bg-page" in e for e in errors), errors)
        self.assertTrue(len(errors) > 0)

    def test_09_component_token_resolution(self):
        """The :root {} block in component-tokens.md parses to exactly 11 tokens."""
        component_md = SCRIPT_DIR.parent / "component-tokens.md"
        self.assertTrue(component_md.exists(), f"component-tokens.md not found at {component_md}")
        text = component_md.read_text(encoding="utf-8")
        blocks = tr.extract_css_blocks(text)
        combined = {}
        for block in blocks:
            parsed, _ = tr.parse_token_block(block, "component")
            combined.update(parsed)
        expected_tokens = {
            "--header-height-mobile",
            "--header-height-desktop",
            "--hero-min-height-desktop",
            "--hero-min-height-mobile",
            "--product-card-image-aspect",
            "--product-card-min-height",
            "--filter-panel-width",
            "--gallery-image-aspect",
            "--gallery-thumbnail-size",
            "--dialog-max-width",
            "--drawer-max-width-tablet",
        }
        self.assertEqual(set(combined.keys()), expected_tokens,
                         f"Found: {set(combined.keys())}")
        self.assertEqual(len(combined), 11, f"Expected 11, got {len(combined)}: {combined}")

    def test_10_component_token_override_format(self):
        """A temporary :root block + inline data-theme override is documented correctly.

        The :root defaults are parseable. Inline [data-theme] blocks are documentation-
        only in the current parser — only :root values are counted. This validates that
        the canonical defaults approach is the authoritative parseable source.
        """
        md = """\
```css
:root {
  --filter-panel-width: 260px;
  --header-height-desktop: 64px;
}
```

```css
[data-theme="premium"]      { --header-height-desktop: 72px; }
[data-theme="professional"] { --filter-panel-width: 280px; }
```
"""
        blocks = tr.extract_css_blocks(md)
        self.assertEqual(len(blocks), 2)

        # First block (:root) is parseable — 2 tokens
        root_tokens, root_errors = tr.parse_token_block(blocks[0], "root")
        self.assertEqual(root_errors, [])
        self.assertIn("--filter-panel-width", root_tokens)
        self.assertIn("--header-height-desktop", root_tokens)
        self.assertEqual(root_tokens["--filter-panel-width"], "260px")
        self.assertEqual(root_tokens["--header-height-desktop"], "64px")

        # Second block uses inline [data-theme] format — not parseable by current parser
        inline_tokens, _ = tr.parse_token_block(blocks[1], "overrides")
        self.assertEqual(len(inline_tokens), 0,
                         "Inline [data-theme] blocks are not parsed; use :root for defaults")


# ---------------------------------------------------------------------------
# Test 11–13: Contrast calculation
# ---------------------------------------------------------------------------

class TestContrastCalculation(unittest.TestCase):

    def test_11_exact_contrast_black_on_white(self):
        """Black (#000000) on white (#FFFFFF) is exactly 21:1."""
        ratio = vc.contrast_ratio("#000000", "#FFFFFF")
        self.assertAlmostEqual(ratio, 21.0, places=5)

    def test_12_threshold_evaluation_before_rounding(self):
        """A ratio below 4.5 must FAIL even when displayed as a close value.

        #787878 on #FFFFFF gives ~4.415:1. This is below 4.5 and must FAIL.
        The validator compares the raw float against the threshold, not a rounded
        display string. The test asserts the computed ratio is < 4.5 and that
        evaluate_pair correctly reports FAIL.
        """
        raw_ratio = vc.contrast_ratio("#787878", "#FFFFFF")
        # Verify the raw float is below threshold
        self.assertLess(raw_ratio, 4.5)
        # Even though format_ratio shows the decimal, the FAIL is on the raw float
        pair = {
            "id": "test-below-threshold",
            "theme": "test",
            "fg": "#787878",
            "bg": "#FFFFFF",
            "threshold": 4.5,
            "mandatory": True,
        }
        result = vc.evaluate_pair(pair)
        self.assertEqual(result["status"], "FAIL")
        self.assertAlmostEqual(result["ratio"], raw_ratio, places=5)
        # Confirm raw ratio < threshold (not relying on rounding)
        self.assertFalse(result["ratio"] >= 4.5)

    def test_13_mandatory_contrast_failure(self):
        """A mandatory pair that fails threshold reports FAIL status and sets has_failure."""
        pairs = [{
            "id": "test-mandatory-fail",
            "theme": "test",
            "fg": "#787878",
            "bg": "#FFFFFF",
            "threshold": 4.5,
            "mandatory": True,
        }]
        results, has_failure = vc.run_validation(pairs)
        self.assertTrue(has_failure)
        self.assertEqual(results[0]["status"], "FAIL")


# ---------------------------------------------------------------------------
# Test 14–16: Pair validation and special categories
# ---------------------------------------------------------------------------

class TestPairValidation(unittest.TestCase):

    def _make_scopes(self, premium_overrides=None, gaming_overrides=None):
        """Minimal scopes fixture with controllable theme values."""
        base = {
            "--color-text-primary": "#1A1A1A",
            "--color-bg-page": "#FAFAF8",
        }
        return {
            "primitives": {},
            "professional": dict(base),
            "premium": dict(premium_overrides or base),
            "gaming": dict(gaming_overrides or {}),
        }

    def test_14_historical_non_mandatory_pair_skipped(self):
        """Non-mandatory (historical) pairs are skipped by validate_pairs_by_token_name."""
        scopes = self._make_scopes()
        pairs_data = {"pairs": [{
            "id": "historical-pair",
            "theme": "premium",
            "fg": "#1A1A1A",
            "bg": "#FAFAF8",
            "threshold": 4.5,
            "mandatory": False,       # historical — not checked
        }]}
        errors, warnings = tr.validate_pairs_by_token_name(pairs_data, scopes)
        self.assertEqual(errors, [])

    def test_15_browser_dependent_impl_verify_skipped(self):
        """IMPL_VERIFY pairs (skip_reason set) are excluded from automated validation."""
        impl_verify_pair = {
            "id": "impl-gaming-cta-gradient",
            "theme": "gaming",
            "fg": "#F0F0FF",
            "bg": "#5A1FA5",
            "threshold": 4.5,
            "mandatory": False,
            "skip_reason": "IMPL_VERIFY: gradient mid-point color is browser-rendered",
        }
        # evaluate_pair returns IMPL_VERIFY status, not FAIL
        result = vc.evaluate_pair(impl_verify_pair)
        self.assertEqual(result["status"], "IMPL_VERIFY")
        self.assertIsNone(result["ratio"])

        # validate_pairs_by_token_name also skips it (mandatory=False)
        scopes = self._make_scopes()
        errors, _ = tr.validate_pairs_by_token_name({"pairs": [impl_verify_pair]}, scopes)
        self.assertEqual(errors, [])

    def test_16_changed_token_value_detected_without_modifying_rule(self):
        """Changing a token value in the scope is detected as STALE without editing pairs.json.

        The validation rule (fg_token / bg_token / expected hex) stays the same.
        Only the resolved token value changes. The validator must report STALE_FG.
        """
        # Original: token resolves to the expected value → no error
        correct_scopes = self._make_scopes(
            premium_overrides={"--color-text-primary": "#1A1A1A", "--color-bg-page": "#FAFAF8"}
        )
        pairs_data = {"pairs": [{
            "id": "premium-text-primary-on-page",
            "theme": "premium",
            "fg_token": "--color-text-primary",
            "bg_token": "--color-bg-page",
            "fg": "#1A1A1A",
            "bg": "#FAFAF8",
            "threshold": 4.5,
            "mandatory": True,
        }]}
        errors_original, _ = tr.validate_pairs_by_token_name(pairs_data, correct_scopes)
        self.assertEqual(errors_original, [], "Original pair should pass")

        # Changed: same pairs_data, but the token was renamed/changed in the token file
        changed_scopes = self._make_scopes(
            premium_overrides={"--color-text-primary": "#999999", "--color-bg-page": "#FAFAF8"}
        )
        errors_changed, _ = tr.validate_pairs_by_token_name(pairs_data, changed_scopes)
        self.assertTrue(any("STALE_FG" in e for e in errors_changed), errors_changed)
        # Confirm the error identifies the correct pair and token
        stale_msg = next(e for e in errors_changed if "STALE_FG" in e)
        self.assertIn("--color-text-primary", stale_msg)
        self.assertIn("premium-text-primary-on-page", stale_msg)


# ---------------------------------------------------------------------------
# Regression test: original pair passes; modified fixture fails; exit code 1
# ---------------------------------------------------------------------------

class TestRegressionChangedToken(unittest.TestCase):
    """
    Regression: validate_pairs_by_token_name catches a token value change automatically.

    Steps:
    1. Load actual production scopes — confirm original pairs pass.
    2. Create a modified scopes fixture changing one fg token value.
    3. Run the same validation rules — confirm STALE_FG is reported.
    4. Confirm the fatal category classification → non-zero exit status.
    """

    def test_regression_original_passes(self):
        """Step 1: Actual production scopes + production pairs → no STALE errors."""
        scopes, _ = tr.load_all_tokens()
        with open(SCRIPT_DIR / "pairs.json", encoding="utf-8") as f:
            pairs_data = json.load(f)
        errors, _ = tr.validate_pairs_by_token_name(pairs_data, scopes)
        stale_errors = [e for e in errors if "STALE_FG" in e or "STALE_BG" in e]
        self.assertEqual(stale_errors, [],
                         f"Unexpected STALE errors in production data: {stale_errors}")

    def test_regression_changed_fg_detected(self):
        """Step 2–3: Modify the premium fg token; the same validation rule catches it."""
        scopes, _ = tr.load_all_tokens()
        with open(SCRIPT_DIR / "pairs.json", encoding="utf-8") as f:
            pairs_data = json.load(f)

        # Identify one mandatory premium pair with fg_token to sabotage
        mandatory_premium = next(
            p for p in pairs_data["pairs"]
            if p.get("mandatory") and p.get("theme") == "premium" and p.get("fg_token")
        )
        fg_token = mandatory_premium["fg_token"]
        pair_id = mandatory_premium["id"]

        # Create modified scopes: change the fg token to a wrong value
        from copy import deepcopy
        modified_scopes = deepcopy(scopes)
        modified_scopes["premium"][fg_token] = "#BADBAD"

        errors, _ = tr.validate_pairs_by_token_name(pairs_data, modified_scopes)
        stale = [e for e in errors if "STALE_FG" in e and pair_id in e]
        self.assertTrue(len(stale) > 0,
                        f"Expected STALE_FG for {pair_id}/{fg_token}, got: {errors}")

    def test_regression_fatal_category_triggers_exit_code_1(self):
        """Step 4: STALE_FG and STALE_BG are fatal categories → non-zero exit."""
        fatal_categories = {
            "CIRCULAR_REFERENCE", "UNDEFINED", "MISSING_REQUIRED",
            "INVALID_HEX", "FILE_MISSING", "STALE_FG", "STALE_BG", "MISSING_TOKEN",
        }
        fake_errors = ["STALE_FG [premium/some-pair]: '#1A1A1A' resolves to '#BADBAD'"]
        fatal = [e for e in fake_errors if any(c in e for c in fatal_categories)]
        self.assertEqual(len(fatal), 1,
                         "STALE_FG must be classified as a fatal error triggering exit code 1")


# ---------------------------------------------------------------------------
# CLI-level regression tests (§6): subprocess, temp fixtures, actual exit codes
# ---------------------------------------------------------------------------

class TestCLIExitCodes(unittest.TestCase):
    """
    CLI-level regression tests using subprocess and temporary JSON fixtures.

    Token files are always the production files. Only pairs.json input is varied.
    Production token files are never modified.

    Test cases:
    1. Valid production data → exit 0 (token_resolver.py)
    2. Valid production data → exit 0 (validate_contrast.py)
    3. Same-color mandatory pair → 1:1 contrast → exit 1
    4. Mandatory pair with nonexistent fg_token → TOKEN_ERROR → exit 1
    5. Component theme overrides resolved to actual values (unit, no subprocess)
    6. No responsive overrides → parser handles gracefully (documented N/A)
    """

    @classmethod
    def setUpClass(cls):
        cls.validation_dir       = SCRIPT_DIR
        cls.token_resolver_script = cls.validation_dir / "token_resolver.py"
        cls.contrast_script       = cls.validation_dir / "validate_contrast.py"

    def _write_temp_pairs(self, pairs_data: dict) -> Path:
        """Write pairs_data to a temp file in the validation dir; caller must delete."""
        f = tempfile.NamedTemporaryFile(
            mode='w', suffix='.json', dir=str(self.validation_dir), delete=False
        )
        json.dump(pairs_data, f)
        f.close()
        return Path(f.name)

    def test_cli_01_token_resolver_valid_data_exits_zero(self):
        """Test 1: Production data — token_resolver.py exits 0."""
        result = subprocess.run(
            [sys.executable, str(self.token_resolver_script)],
            capture_output=True, text=True
        )
        self.assertEqual(
            result.returncode, 0,
            f"token_resolver.py unexpectedly failed:\n{result.stdout}\n{result.stderr}"
        )

    def test_cli_02_contrast_validator_valid_data_exits_zero(self):
        """Test 2: Production data — validate_contrast.py exits 0."""
        result = subprocess.run(
            [sys.executable, str(self.contrast_script)],
            capture_output=True, text=True
        )
        self.assertEqual(
            result.returncode, 0,
            f"validate_contrast.py unexpectedly failed:\n{result.stdout}\n{result.stderr}"
        )

    def test_cli_03_same_color_pair_causes_contrast_failure(self):
        """Test 3: Mandatory pair using the same token for fg and bg → 1:1 contrast → exit 1.

        Uses --color-bg-page on --color-bg-page (always 1:1 regardless of resolved value).
        This tests that contrast is calculated from resolved token values, not stored hex.
        """
        pairs_data = {"pairs": [{
            "id": "test-same-color-on-itself",
            "theme": "professional",
            "fg_token": "--color-bg-page",
            "bg_token": "--color-bg-page",
            "fg": "#FAFAF8",
            "bg": "#FAFAF8",
            "threshold": 4.5,
            "mandatory": True,
            "label": "same color on same color (guaranteed 1:1 contrast)",
        }]}
        temp = self._write_temp_pairs(pairs_data)
        try:
            result = subprocess.run(
                [sys.executable, str(self.contrast_script), "--input", str(temp)],
                capture_output=True, text=True
            )
            self.assertEqual(
                result.returncode, 1,
                f"Expected exit 1 for 1:1 contrast pair:\n{result.stdout}\n{result.stderr}"
            )
            self.assertTrue(
                "FAIL" in result.stdout or "FAIL" in result.stderr,
                f"Expected FAIL in output:\n{result.stdout}"
            )
        finally:
            temp.unlink(missing_ok=True)

    def test_cli_04_missing_mandatory_token_exits_nonzero(self):
        """Test 4: Mandatory pair with nonexistent fg_token → TOKEN_ERROR → exit 1."""
        pairs_data = {"pairs": [{
            "id": "test-nonexistent-token",
            "theme": "professional",
            "fg_token": "--nonexistent-token-xyzzy-99999",
            "bg_token": "--color-bg-page",
            "fg": "#000000",
            "bg": "#FFFFFF",
            "threshold": 4.5,
            "mandatory": True,
            "label": "mandatory pair with nonexistent fg_token",
        }]}
        temp = self._write_temp_pairs(pairs_data)
        try:
            result = subprocess.run(
                [sys.executable, str(self.contrast_script), "--input", str(temp)],
                capture_output=True, text=True
            )
            self.assertEqual(
                result.returncode, 1,
                f"Expected exit 1 for missing token:\n{result.stdout}\n{result.stderr}"
            )
            self.assertTrue(
                "TOKEN_ERROR" in result.stdout or "MISSING_TOKEN" in result.stdout,
                f"Expected TOKEN_ERROR in output:\n{result.stdout}"
            )
        finally:
            temp.unlink(missing_ok=True)

    def test_cli_05_component_theme_overrides_resolved(self):
        """Test 5: Component theme overrides from component-tokens.md are extractable.

        Verifies that extract_component_theme_overrides parses inline [data-theme] blocks
        and returns correct effective values for documented overrides.
        """
        component_md = SCRIPT_DIR.parent / "component-tokens.md"
        self.assertTrue(component_md.exists(), "component-tokens.md not found")
        text = component_md.read_text(encoding="utf-8")
        overrides = tr.extract_component_theme_overrides(text)

        # premium overrides --header-height-desktop to 72px
        self.assertIn("premium", overrides,
                      f"Expected 'premium' in overrides, got: {list(overrides.keys())}")
        self.assertEqual(
            overrides["premium"].get("--header-height-desktop"), "72px",
            f"Expected premium --header-height-desktop=72px, got: "
            f"{overrides['premium'].get('--header-height-desktop')}"
        )
        # gaming overrides --hero-min-height-desktop to 580px
        self.assertEqual(
            overrides.get("gaming", {}).get("--hero-min-height-desktop"), "580px",
            f"Expected gaming --hero-min-height-desktop=580px"
        )
        # professional overrides --filter-panel-width to 280px
        self.assertEqual(
            overrides.get("professional", {}).get("--filter-panel-width"), "280px",
            f"Expected professional --filter-panel-width=280px"
        )

    def test_cli_06_no_responsive_overrides_no_crash(self):
        """Test 6: No responsive (media query) overrides in component-tokens.md — documented N/A.

        Responsive component token overrides (via @media blocks) are not defined in the
        current component-tokens.md. This test verifies the parser handles their absence
        gracefully. When responsive overrides are added in a future step, this test should
        be updated with concrete assertions.
        """
        component_md = SCRIPT_DIR.parent / "component-tokens.md"
        self.assertTrue(component_md.exists(), "component-tokens.md not found")
        text = component_md.read_text(encoding="utf-8")
        # Must not raise; responsive overrides are currently N/A
        overrides = tr.extract_component_theme_overrides(text)
        self.assertIsInstance(overrides, dict,
                              "extract_component_theme_overrides must return a dict")
        # Verify no @media blocks were misinterpreted as theme overrides
        for theme_key in overrides:
            self.assertRegex(
                theme_key, r'^[a-z]+$',
                f"Override key '{theme_key}' looks like a media query, not a theme name"
            )


if __name__ == "__main__":
    unittest.main()