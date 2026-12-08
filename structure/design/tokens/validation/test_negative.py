#!/usr/bin/env python3
"""
Negative fixture tests for TD-11 extensions to validate_css_tokens.py v3.

Covers the three TD-11 false-pass scenarios:
  a. Wrong token value in CSS that old checks missed (VALUE_MISMATCH — check 12)
  b. Missing required token in a non-professional theme (MISSING_REQUIRED_IN_THEME — check 3b)
  c. Wrong component token override value (VALUE_MISMATCH — check 13)
  d. TSX/CSS source file references undefined custom token (UNDEFINED_VAR_REF — check 14)

Production token files are never mutated. All fixtures are temporary.

Run:
    python3 test_negative.py [-v]
"""

import re
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

SCRIPT_DIR = Path(__file__).parent
sys.path.insert(0, str(SCRIPT_DIR))

import validate_css_tokens as vct


# ── Shared fixture helper ─────────────────────────────────────────────────────

def _make_full_fixture(
    base: Path,
    *,
    premium_tokens: dict[str, str] | None = None,
    gaming_tokens: dict[str, str] | None = None,
    gaming_missing_tokens: set[str] | None = None,
    premium_missing_tokens: set[str] | None = None,
) -> Path:
    """
    Write a minimal valid fixture set to base/themes/.
    premium_tokens / gaming_tokens: extra or override token declarations.
    *_missing_tokens: tokens to omit from that theme file (triggers check 3b).
    Returns the themes_dir path (base/themes/).
    """
    themes = base / "themes"
    themes.mkdir(parents=True, exist_ok=True)

    (themes / "primitives.css").write_text(
        ":root {\n  --primitive-p: #000000;\n}\n"
    )

    decls = "\n".join(
        f"  {t}: var(--primitive-p);"
        for t in vct.REQUIRED_SEMANTIC_TOKENS
    )

    # professional: all required tokens
    (themes / "professional.css").write_text(
        f':root, [data-theme="professional"] {{\n{decls}\n}}\n'
    )

    # premium: all required tokens (with optional omissions / extras)
    premium_missing = premium_missing_tokens or set()
    prem_decls = "\n".join(
        f"  {t}: var(--primitive-p);"
        for t in vct.REQUIRED_SEMANTIC_TOKENS
        if t not in premium_missing
    )
    prem_extra = "\n".join(
        f"  {k}: {v};" for k, v in (premium_tokens or {}).items()
    )
    (themes / "premium.css").write_text(
        f'[data-theme="premium"] {{\n{prem_decls}\n{prem_extra}\n}}\n'
    )

    # gaming: all required tokens (with optional omissions / extras)
    gaming_missing = gaming_missing_tokens or set()
    game_decls = "\n".join(
        f"  {t}: var(--primitive-p);"
        for t in vct.REQUIRED_SEMANTIC_TOKENS
        if t not in gaming_missing
    )
    game_extra = "\n".join(
        f"  {k}: {v};" for k, v in (gaming_tokens or {}).items()
    )
    (themes / "gaming.css").write_text(
        f'[data-theme="gaming"] {{\n{game_decls}\n'
        f'  {vct.GAMING_EXTRA_TOKEN}: var(--primitive-p);\n'
        f'{game_extra}\n}}\n'
    )

    # component-tokens: all 11 required tokens
    comp = "\n".join(f"  {t}: 0px;" for t in vct.REQUIRED_COMPONENT_TOKENS)
    (themes / "component-tokens.css").write_text(f":root {{\n{comp}\n}}\n")

    return themes


class TestTD11NegativeFixtures(unittest.TestCase):
    """
    7 negative-fixture tests proving each TD-11 false-pass scenario is now caught.
    """

    def setUp(self) -> None:
        self._tmpdirs: list[Path] = []

    def tearDown(self) -> None:
        for d in self._tmpdirs:
            shutil.rmtree(d, ignore_errors=True)

    def _tmpbase(self) -> Path:
        d = Path(tempfile.mkdtemp())
        self._tmpdirs.append(d)
        return d

    # ── TD-11 fix-b: check 3b — missing required token in premium ────────────

    def test_neg_01_missing_required_token_in_premium(self) -> None:
        """
        False-pass scenario b (premium): premium.css omits --color-bg-page.
        Old validators only checked professional.css — this was a silent miss.
        New check 3b must report MISSING_REQUIRED_IN_THEME for premium.
        """
        base = self._tmpbase()
        themes = _make_full_fixture(
            base,
            premium_missing_tokens={"--color-bg-page"},
        )
        errors, _ = vct.validate_themes_dir(themes, skip_spec_comparison=True)
        relevant = [e for e in errors if "MISSING_REQUIRED_IN_THEME" in e and "premium" in e]
        self.assertTrue(
            len(relevant) > 0,
            f"Expected MISSING_REQUIRED_IN_THEME for premium; got errors={errors}"
        )
        self.assertTrue(
            any("--color-bg-page" in e for e in relevant),
            f"Error must name the missing token; got: {relevant}"
        )

    # ── TD-11 fix-b: check 3b — missing required token in gaming ─────────────

    def test_neg_02_missing_required_token_in_gaming(self) -> None:
        """
        False-pass scenario b (gaming): gaming.css omits --color-text-primary.
        New check 3b must report MISSING_REQUIRED_IN_THEME for gaming.
        """
        base = self._tmpbase()
        themes = _make_full_fixture(
            base,
            gaming_missing_tokens={"--color-text-primary"},
        )
        errors, _ = vct.validate_themes_dir(themes, skip_spec_comparison=True)
        relevant = [e for e in errors if "MISSING_REQUIRED_IN_THEME" in e and "gaming" in e]
        self.assertTrue(
            len(relevant) > 0,
            f"Expected MISSING_REQUIRED_IN_THEME for gaming; got errors={errors}"
        )
        self.assertTrue(
            any("--color-text-primary" in e for e in relevant),
            f"Error must name the missing token; got: {relevant}"
        )

    # ── TD-11 fix-b: check 3b — multiple tokens missing in both themes ────────

    def test_neg_03_multiple_missing_across_themes(self) -> None:
        """
        False-pass scenario b (both themes): several tokens missing.
        Check 3b must report MISSING_REQUIRED_IN_THEME for each missing token
        and each affected theme.
        """
        base = self._tmpbase()
        missing = {"--color-bg-page", "--color-action-primary-bg", "--radius-button"}
        themes = _make_full_fixture(
            base,
            premium_missing_tokens=missing,
            gaming_missing_tokens=missing,
        )
        errors, _ = vct.validate_themes_dir(themes, skip_spec_comparison=True)
        premium_missing = [
            e for e in errors if "MISSING_REQUIRED_IN_THEME" in e and "premium" in e
        ]
        gaming_missing = [
            e for e in errors if "MISSING_REQUIRED_IN_THEME" in e and "gaming" in e
        ]
        self.assertEqual(len(premium_missing), 3,
                         f"Expected 3 missing for premium; got {premium_missing}")
        self.assertEqual(len(gaming_missing), 3,
                         f"Expected 3 missing for gaming; got {gaming_missing}")

    # ── TD-11 fix-a: check 12 — spec vs impl VALUE_MISMATCH ──────────────────

    def test_neg_04_spec_vs_impl_value_mismatch(self) -> None:
        """
        False-pass scenario a: a production theme token has drifted from spec.
        Directly modifies the in-memory all_scopes dict for professional then
        calls _validate_spec_vs_impl — must report VALUE_MISMATCH.
        Requires token_resolver to load spec; test skips if unavailable.
        """
        try:
            import token_resolver as tr  # noqa: PLC0415
            spec_scopes, _ = tr.load_all_tokens()
        except (ImportError, Exception):
            self.skipTest("token_resolver unavailable — check 12 comparison skipped")

        # Build in-memory all_scopes from production, then corrupt one value
        from copy import deepcopy
        prod_themes_dir = vct._DEFAULT_THEMES_DIR
        all_scopes = {
            label: vct.parse_css_scopes(prod_themes_dir / f"{label}.css")
            for label in ("professional", "premium", "gaming", "primitives", "component-tokens")
        }

        # Corrupt --color-bg-page in professional's :root scope
        modified = deepcopy(all_scopes)
        for i, (sel, tokens, dupes) in enumerate(modified["professional"]):
            if "--color-bg-page" in tokens:
                new_tokens = dict(tokens)
                new_tokens["--color-bg-page"] = "var(--wrong-primitive)"
                modified["professional"][i] = (sel, new_tokens, dupes)
                break

        errors = vct._validate_spec_vs_impl(modified)
        relevant = [e for e in errors if "VALUE_MISMATCH" in e and "--color-bg-page" in e]
        self.assertTrue(
            len(relevant) > 0,
            f"Expected VALUE_MISMATCH for corrupted --color-bg-page; got errors={errors}"
        )
        self.assertTrue(
            any("wrong-primitive" in e for e in relevant),
            f"Error must show the wrong impl value; got: {relevant}"
        )

    # ── TD-11 fix-c: check 13 — component override VALUE_MISMATCH ────────────

    def test_neg_05_component_override_value_mismatch(self) -> None:
        """
        False-pass scenario c: component-tokens.css has [data-theme="gaming"]
        --filter-panel-width: 999px but spec says 260px.
        New check 13 must report VALUE_MISMATCH.
        Requires spec component-tokens.md to have gaming filter-panel-width.
        """
        # Verify spec has the gaming override we expect
        spec_overrides = vct._load_spec_component_overrides()
        gaming_width = spec_overrides.get("gaming", {}).get("--filter-panel-width")
        if gaming_width is None:
            self.skipTest("gaming --filter-panel-width not in spec component-tokens.md")

        base = self._tmpbase()
        themes = _make_full_fixture(base)

        # Add a wrong gaming component override
        comp_path = themes / "component-tokens.css"
        existing = comp_path.read_text(encoding="utf-8")
        comp_path.write_text(
            existing
            + '[data-theme="gaming"] { --filter-panel-width: 999px; }\n'
        )

        errors = vct._validate_component_override_values(
            {
                label: vct.parse_css_scopes(themes / f"{label}.css")
                for label in ("professional", "premium", "gaming", "primitives", "component-tokens")
            }
        )
        relevant = [e for e in errors if "VALUE_MISMATCH" in e and "filter-panel-width" in e]
        self.assertTrue(
            len(relevant) > 0,
            f"Expected VALUE_MISMATCH for gaming filter-panel-width; got errors={errors}"
        )
        self.assertTrue(
            any("999px" in e for e in relevant),
            f"Error must show the wrong impl value; got: {relevant}"
        )

    # ── TD-11 fix-b: check 14 — TSX undefined var() ref ─────────────────────

    def test_neg_06_tsx_undefined_var_ref(self) -> None:
        """
        False-pass scenario d (TSX): a React component file uses
        var(--color-action-primary) which does not exist as a declared token.
        New check 14 must report UNDEFINED_VAR_REF.
        """
        base = self._tmpbase()
        themes = _make_full_fixture(base)

        # Create a TSX file in base/ (themes_dir.parent = base) with a bad token ref
        (base / "BadComponent.tsx").write_text(
            "export function Bad() {\n"
            "  return <div style={{ color: 'var(--color-action-primary)' }} />;\n"
            "}\n"
        )

        all_scopes = {
            label: vct.parse_css_scopes(themes / f"{label}.css")
            for label in ("professional", "premium", "gaming", "primitives", "component-tokens")
        }
        known_names = vct.build_known_names(all_scopes)

        errors = vct._validate_tsx_var_refs(themes.parent, known_names)
        relevant = [e for e in errors if "UNDEFINED_VAR_REF" in e and "color-action-primary" in e]
        self.assertTrue(
            len(relevant) > 0,
            f"Expected UNDEFINED_VAR_REF for --color-action-primary; got errors={errors}"
        )
        self.assertTrue(
            any("BadComponent.tsx" in e for e in relevant),
            f"Error must name the source file; got: {relevant}"
        )

    # ── TD-11 fix-b: check 14 — CSS source file undefined var() ref ──────────

    def test_neg_07_css_source_undefined_var_ref(self) -> None:
        """
        False-pass scenario d (CSS): a CSS source file (not theme file) uses
        var(--color-does-not-exist) which is not declared in any theme.
        New check 14 must report UNDEFINED_VAR_REF.
        """
        base = self._tmpbase()
        themes = _make_full_fixture(base)

        # Create a CSS file in base/styles/ with an undefined token ref
        styles = base / "styles"
        styles.mkdir(exist_ok=True)
        (styles / "layout.css").write_text(
            ".page { background: var(--color-does-not-exist-xyzzy); }\n"
        )

        all_scopes = {
            label: vct.parse_css_scopes(themes / f"{label}.css")
            for label in ("professional", "premium", "gaming", "primitives", "component-tokens")
        }
        known_names = vct.build_known_names(all_scopes)

        errors = vct._validate_tsx_var_refs(themes.parent, known_names)
        relevant = [
            e for e in errors
            if "UNDEFINED_VAR_REF" in e and "color-does-not-exist-xyzzy" in e
        ]
        self.assertTrue(
            len(relevant) > 0,
            f"Expected UNDEFINED_VAR_REF for undefined CSS token; got errors={errors}"
        )
        self.assertTrue(
            any("layout.css" in e for e in relevant),
            f"Error must name the source file; got: {relevant}"
        )


    # ── CLI negative tests with production file copies ────────────────────────

    def _copy_production_themes(self, base: Path) -> Path:
        """Copy the actual production themes dir to base/themes/. Returns the themes path."""
        dest = base / "themes"
        shutil.copytree(str(vct._DEFAULT_THEMES_DIR), str(dest))
        return dest

    def test_neg_08_primitive_value_mismatch(self) -> None:
        """
        CLI negative test: changing --primitive-gaming-border value to #FFFFFF
        (spec: #2A2A3E) in a complete copy of the production themes files
        must trigger VALUE_MISMATCH (check 15) and exit code 1.
        """
        base = self._tmpbase()
        themes = self._copy_production_themes(base)

        prim_path = themes / "primitives.css"
        text = prim_path.read_text(encoding="utf-8")
        modified = re.sub(
            r"(--primitive-gaming-border\s*:)\s*#2A2A3E",
            r"\1 #FFFFFF",
            text,
        )
        self.assertNotEqual(modified, text,
                            "Substitution must change --primitive-gaming-border in primitives.css")
        prim_path.write_text(modified, encoding="utf-8")

        result = subprocess.run(
            [sys.executable, str(SCRIPT_DIR / "validate_css_tokens.py"),
             "--themes-dir", str(themes)],
            capture_output=True, text=True,
        )
        self.assertEqual(
            result.returncode, 1,
            f"Expected exit 1 for primitive VALUE_MISMATCH:\n{result.stdout}\n{result.stderr}",
        )
        self.assertIn(
            "VALUE_MISMATCH",
            result.stdout,
            f"Expected VALUE_MISMATCH in stdout:\n{result.stdout}",
        )
        self.assertIn(
            "--primitive-gaming-border",
            result.stdout,
            f"Error must name the modified token:\n{result.stdout}",
        )

    def test_neg_09_component_root_default_mismatch(self) -> None:
        """
        CLI negative test: changing :root --header-height-desktop to 73px
        (spec: 64px) in a complete copy of the production themes files
        must trigger VALUE_MISMATCH (check 16) and exit code 1.
        """
        base = self._tmpbase()
        themes = self._copy_production_themes(base)

        comp_path = themes / "component-tokens.css"
        text = comp_path.read_text(encoding="utf-8")
        # Only change the :root default line, not the [data-theme] override lines
        modified = re.sub(
            r"(--header-height-desktop\s*:)\s*64px(\s*;)",
            r"\g<1> 73px\2",
            text,
            count=1,       # first occurrence is the :root default
        )
        self.assertNotEqual(modified, text,
                            "Substitution must change --header-height-desktop :root default")
        comp_path.write_text(modified, encoding="utf-8")

        result = subprocess.run(
            [sys.executable, str(SCRIPT_DIR / "validate_css_tokens.py"),
             "--themes-dir", str(themes)],
            capture_output=True, text=True,
        )
        self.assertEqual(
            result.returncode, 1,
            f"Expected exit 1 for component VALUE_MISMATCH:\n{result.stdout}\n{result.stderr}",
        )
        self.assertIn(
            "VALUE_MISMATCH",
            result.stdout,
            f"Expected VALUE_MISMATCH in stdout:\n{result.stdout}",
        )
        self.assertIn(
            "--header-height-desktop",
            result.stdout,
            f"Error must name the modified token:\n{result.stdout}",
        )


if __name__ == "__main__":
    unittest.main()