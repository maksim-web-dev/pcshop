#!/usr/bin/env python3
"""
PCShop CSS Token Validator
Validates that frontend/src/themes/*.css files correctly implement the token specification.

Checks:
  1. All required semantic tokens declared in professional.css (:root baseline)
  2. Gaming-only extra token --color-action-primary-bg-end present in gaming.css
  3. No raw hex values in professional.css / premium.css / gaming.css
     (all colors must reference var(--primitive-*) or be explicitly whitelisted hardcoded values)
  4. All required component tokens present in component-tokens.css
  5. Token counts per file match expected ranges
  6. No duplicate token declarations within a single file

Usage:
  python3 validate_css_tokens.py [--strict]

Exit code 0 = no fatal errors. Exit code 1 = one or more fatal errors.
"""

import re
import sys
import os
from pathlib import Path

SCRIPT_DIR = Path(__file__).parent
REPO_ROOT   = SCRIPT_DIR.parent.parent.parent.parent  # /home/max/IdeaProjects/pcshop
THEMES_DIR  = REPO_ROOT / "frontend" / "src" / "themes"

# ── Expected token lists ───────────────────────────────────────────────────

REQUIRED_SEMANTIC_TOKENS = [
    # Surfaces (10)
    "--color-bg-page", "--color-bg-primary", "--color-bg-secondary",
    "--color-bg-elevated", "--color-bg-card", "--color-bg-input",
    "--color-bg-overlay", "--color-bg-footer",
    "--color-bg-skeleton-base", "--color-bg-skeleton-highlight",
    # Text (9)
    "--color-text-primary", "--color-text-secondary", "--color-text-muted",
    "--color-text-inverse", "--color-text-link", "--color-text-disabled",
    "--color-text-footer", "--color-text-footer-muted", "--color-text-heading",
    # Actions (11)
    "--color-action-primary-bg", "--color-action-primary-fg",
    "--color-action-primary-hover", "--color-action-primary-active",
    "--color-action-secondary-bg", "--color-action-secondary-fg",
    "--color-action-secondary-border", "--color-action-secondary-hover",
    "--color-action-disabled-bg", "--color-action-disabled-fg",
    "--color-action-selected",
    # Borders/Focus (6)
    "--color-border-default", "--color-border-interactive",
    "--color-border-active", "--color-focus-ring",
    "--focus-ring-width", "--focus-ring-offset",
    # Status (11)
    "--color-status-success-fg", "--color-status-success-bg",
    "--color-status-warning-fg", "--color-status-warning-bg",
    "--color-status-error-fg", "--color-status-error-bg",
    "--color-status-info-fg", "--color-status-info-bg",
    "--color-status-instock-fg", "--color-status-instock-dot",
    "--color-status-outofstock-fg",
    # Typography (17)
    "--font-display", "--font-body",
    "--size-heading-xl", "--size-heading-lg", "--size-heading-md", "--size-heading-sm",
    "--size-body-lg", "--size-body-base", "--size-body-sm", "--size-caption", "--size-price",
    "--leading-heading", "--leading-body",
    "--tracking-heading", "--tracking-body",
    "--weight-heading", "--weight-body",
    # Layout (9)
    "--layout-page-max-width",
    "--layout-gutter-mobile", "--layout-gutter-tablet", "--layout-gutter-desktop",
    "--layout-section-spacing-mobile", "--layout-section-spacing-tablet",
    "--layout-section-spacing-desktop",
    "--layout-grid-gap", "--layout-component-gap",
    # Effects (12)
    "--radius-card", "--radius-button", "--radius-badge", "--radius-input",
    "--shadow-card", "--shadow-card-hover", "--shadow-dialog",
    "--motion-duration-base", "--motion-duration-fast", "--motion-duration-slow",
    "--motion-easing", "--motion-easing-out",
    # Z-Index (6)
    "--z-raised", "--z-dropdown", "--z-sticky", "--z-overlay", "--z-modal", "--z-toast",
]

GAMING_EXTRA_TOKEN = "--color-action-primary-bg-end"

REQUIRED_COMPONENT_TOKENS = [
    "--header-height-mobile", "--header-height-desktop",
    "--hero-min-height-desktop", "--hero-min-height-mobile",
    "--product-card-image-aspect", "--product-card-min-height",
    "--filter-panel-width",
    "--gallery-image-aspect", "--gallery-thumbnail-size",
    "--dialog-max-width", "--drawer-max-width-tablet",
]

# Hard-coded hex values allowed in theme files (documented exceptions with rationale)
# These cannot be mapped to existing primitives because primitives don't cover them.
ALLOWED_HARDCODED = {
    "#5C5C5C",    # premium text-muted — same as warm-muted, no primitive alias
    "#9E9E9E",    # premium text-disabled — documented decoration-only
    "#B0B0B0",    # premium text-footer-muted — no primitive alias
    "#E5E0DB",    # premium border-default — no primitive alias
    "#2D7A4F",    # premium status-success/instock — no primitive alias
    "#92400E",    # premium status-warning — no primitive alias
    "#B91C1C",    # premium status-error — no primitive alias (also used in professional via primitive-red-700)
    "#000000",    # premium action-primary-active — black
    "#F0F0FF",    # gaming text-primary/heading — no primitive alias
    "#B0B0CC",    # gaming text-secondary/footer — no primitive alias
    "#8989A5",    # gaming text-muted/footer-muted — no primitive alias
    "#505070",    # gaming text-disabled — no primitive alias
    "#7070B0",    # gaming border-interactive — no primitive alias
    "#5B21B6",    # gaming action-primary-active — no primitive alias
    "#FCD34D",    # gaming status-warning — no primitive alias
    "#F87171",    # gaming status-error/outofstock — no primitive alias
    "#93C5FD",    # gaming status-info — no primitive alias
    "1.625rem",   # gaming size-heading-md = 26px — not in primitive scale
}

# ── Helpers ────────────────────────────────────────────────────────────────

TOKEN_DECL_RE = re.compile(r"^\s*(--[\w-]+)\s*:")
HEX_RE = re.compile(r"#([0-9A-Fa-f]{3,8})\b")

def parse_tokens(css_path: Path) -> dict[str, list[int]]:
    """Return {token_name: [line_numbers]} for each declaration found."""
    tokens: dict[str, list[int]] = {}
    with open(css_path, encoding="utf-8") as f:
        for lineno, line in enumerate(f, 1):
            m = TOKEN_DECL_RE.match(line)
            if m:
                name = m.group(1)
                tokens.setdefault(name, []).append(lineno)
    return tokens

def get_raw_hex_values(css_path: Path) -> list[tuple[int, str, str]]:
    """Return [(lineno, token_name, hex_value)] for lines with raw hex that are not allowed.
    Ignores hex values inside CSS comments (/* ... */) and var() references.
    """
    results = []
    current_token = ""
    with open(css_path, encoding="utf-8") as f:
        for lineno, line in enumerate(f, 1):
            m = TOKEN_DECL_RE.match(line)
            if m:
                current_token = m.group(1)
            # Strip CSS comments first (single-line /* ... */)
            no_comments = re.sub(r"/\*.*?\*/", "", line)
            # Strip var(...) references
            no_vars = re.sub(r"var\([^)]+\)", "", no_comments)
            for hex_match in HEX_RE.finditer(no_vars):
                hex_val = "#" + hex_match.group(1).upper()
                if hex_val not in ALLOWED_HARDCODED:
                    results.append((lineno, current_token, hex_val))
    return results

# ── Main validation ────────────────────────────────────────────────────────

def main() -> int:
    strict = "--strict" in sys.argv
    errors: list[str] = []
    warnings: list[str] = []

    files = {
        "primitives":          THEMES_DIR / "primitives.css",
        "professional":        THEMES_DIR / "professional.css",
        "premium":             THEMES_DIR / "premium.css",
        "gaming":              THEMES_DIR / "gaming.css",
        "component-tokens":    THEMES_DIR / "component-tokens.css",
    }

    # Check all files exist
    for name, path in files.items():
        if not path.exists():
            errors.append(f"MISSING FILE: {path}")

    if errors:
        for e in errors:
            print(f"[FATAL] {e}")
        return 1

    # Parse each file
    parsed = {name: parse_tokens(path) for name, path in files.items()}

    # 1. Required semantic tokens in professional.css
    prof_tokens = set(parsed["professional"].keys())
    for token in REQUIRED_SEMANTIC_TOKENS:
        if token not in prof_tokens:
            errors.append(f"professional.css: MISSING required semantic token: {token}")

    # 2. Gaming extra token
    if GAMING_EXTRA_TOKEN not in parsed["gaming"]:
        errors.append(f"gaming.css: MISSING Gaming-only token: {GAMING_EXTRA_TOKEN}")

    # 3. Duplicate declarations within a single file
    for name, token_map in parsed.items():
        for token, linenos in token_map.items():
            if len(linenos) > 1:
                errors.append(
                    f"{name}.css: DUPLICATE declaration of {token} at lines {linenos}"
                )

    # 4. Required component tokens in component-tokens.css
    comp_tokens = set(parsed["component-tokens"].keys())
    for token in REQUIRED_COMPONENT_TOKENS:
        if token not in comp_tokens:
            errors.append(f"component-tokens.css: MISSING required token: {token}")

    # 5. Unexpected raw hex values in theme files (excluding primitives.css)
    for name in ("professional", "premium", "gaming"):
        raw_hex = get_raw_hex_values(files[name])
        for lineno, token, hex_val in raw_hex:
            msg = f"{name}.css:{lineno}: unexpected raw hex {hex_val} in {token}"
            if strict:
                errors.append(msg)
            else:
                warnings.append(msg)

    # 6. Count checks
    prim_count = len(parsed["primitives"])
    if prim_count < 155 or prim_count > 165:
        warnings.append(f"primitives.css: token count {prim_count} outside expected range 155–165")

    prof_count = len(parsed["professional"])
    if prof_count < 88 or prof_count > 95:
        warnings.append(f"professional.css: token count {prof_count} outside expected range 88–95")

    gaming_count = len(parsed["gaming"])
    if gaming_count < 89 or gaming_count > 96:
        warnings.append(f"gaming.css: token count {gaming_count} outside expected range 89–96")

    # ── Report ─────────────────────────────────────────────────────────────
    print(f"\nPCShop CSS Token Validation")
    print(f"{'=' * 50}")
    for name, path in files.items():
        count = len(parsed.get(name, {}))
        print(f"  {name:20s}: {count:3d} tokens  ({path.name})")

    if warnings:
        print(f"\nWARNINGS ({len(warnings)}):")
        for w in warnings:
            print(f"  [WARN] {w}")

    if errors:
        print(f"\nFATAL ERRORS ({len(errors)}):")
        for e in errors:
            print(f"  [FATAL] {e}")
        print("\nResult: FAIL")
        return 1

    print(f"\nResult: PASS — no fatal errors")
    if warnings:
        print(f"  ({len(warnings)} warning(s) — review above)")
    return 0


if __name__ == "__main__":
    sys.exit(main())