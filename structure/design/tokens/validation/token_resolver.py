#!/usr/bin/env python3
"""
PCShop Design Token Resolver
Parses markdown token files and resolves CSS custom property values.

Detects:
- Undefined references (var() pointing to non-existent token)
- Circular references
- Duplicate declarations in the same scope
- Missing required semantic tokens
- Invalid hex color values
- Stale pairs.json inputs (token-name mismatch, missing token reference)

Usage:
  python3 token_resolver.py [--report] [--counts]
  python3 token_resolver.py --help

Pair validation (pairs.json) runs by default for all mandatory pairs.
"""

import re
import sys
import json
import os
from pathlib import Path

# ---------------------------------------------------------------------------
# Paths
# ---------------------------------------------------------------------------
SCRIPT_DIR = Path(__file__).parent
TOKENS_DIR = SCRIPT_DIR.parent

PRIMITIVES_FILE  = TOKENS_DIR / "primitives.md"
SEMANTIC_FILE    = TOKENS_DIR / "semantic-tokens.md"
PREMIUM_FILE     = TOKENS_DIR / "premium.md"
GAMING_FILE      = TOKENS_DIR / "gaming.md"
PROFESSIONAL_FILE= TOKENS_DIR / "professional.md"
COMPONENT_FILE   = TOKENS_DIR / "component-tokens.md"
PAIRS_FILE       = SCRIPT_DIR / "pairs.json"

# ---------------------------------------------------------------------------
# Regex helpers
# ---------------------------------------------------------------------------
# Matches:  --token-name:   var(--other) or #HEX or literal  /* comment */
TOKEN_LINE_RE = re.compile(
    r"^\s*(--[\w-]+)\s*:\s*(.*?)\s*(?:/\*.*?\*/)?\s*;?\s*$"
)
# Extracts var(--token-name) references
VAR_REF_RE = re.compile(r"var\((--[\w-]+)\)")
# Validates hex color  (#RGB #RRGGBB #RRGGBBAA)
HEX_COLOR_RE = re.compile(r"^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$")
# rgba() or other CSS functions that are not var() – treated as literal values
LITERAL_VALUE_RE = re.compile(r"^(rgba?\(|linear-gradient\(|#)", re.IGNORECASE)
# Matches inline [data-theme="X"] { ... } override blocks (single or multi-property)
THEME_SELECTOR_RE = re.compile(r'\[data-theme=["\'](\w+)["\'][^{]*\{([^}]+)\}')

# ---------------------------------------------------------------------------
# Parser
# ---------------------------------------------------------------------------

def extract_css_blocks(md_text: str) -> list[str]:
    """Return all fenced ```css ... ``` block contents from a markdown file."""
    blocks = []
    in_block = False
    current: list[str] = []
    for line in md_text.splitlines():
        if line.strip().startswith("```css"):
            in_block = True
            current = []
            continue
        if in_block:
            if line.strip().startswith("```"):
                blocks.append("\n".join(current))
                in_block = False
            else:
                current.append(line)
    return blocks


def parse_token_block(block: str, scope_name: str) -> tuple[dict[str, str], list[str]]:
    """
    Parse a CSS block and return (token_dict, errors).
    Handles both single-line and multi-line CSS custom property declarations.

    Single-line:  --token: value; /* optional comment */
    Multi-line:   --token:\n    line1,\n    line2;
    token_dict maps token name → raw value string (comment-stripped, semicolon-stripped).
    errors contains duplicate-declaration warnings.
    """
    tokens: dict[str, str] = {}
    errors: list[str] = []
    lines = block.splitlines()
    i = 0
    while i < len(lines):
        line = lines[i]
        # Match start of a CSS custom property: "  --name: rest" or "  --name:"
        m = re.match(r"^\s*(--[\w-]+)\s*:(.*)", line)
        if not m:
            i += 1
            continue

        name = m.group(1).strip()
        rest_raw = m.group(2)  # keep raw to detect semicolon before comment stripping

        # Strip comment from rest to get the value part
        rest_no_comment = re.sub(r"/\*.*?\*/", "", rest_raw).strip()

        # Determine if the declaration is complete on this line
        # A line is complete if it contains ";" (after the colon)
        if ";" in rest_no_comment:
            # Single-line complete declaration
            value = rest_no_comment.replace(";", "").strip()
            if value:
                if name in tokens:
                    errors.append(f"DUPLICATE in [{scope_name}]: {name} declared more than once")
                tokens[name] = value
            i += 1
            continue

        # Multi-line: value starts on this line or the next line
        # Collect lines until we find one ending with ";"
        value_lines = [rest_no_comment] if rest_no_comment else []
        i += 1
        while i < len(lines):
            next_line = re.sub(r"/\*.*?\*/", "", lines[i]).strip()
            if ";" in next_line:
                value_lines.append(next_line.replace(";", "").strip())
                i += 1
                break
            if next_line:
                value_lines.append(next_line)
            i += 1

        raw = " ".join(v for v in value_lines if v).strip()
        if raw:
            if name in tokens:
                errors.append(f"DUPLICATE in [{scope_name}]: {name} declared more than once")
            tokens[name] = raw
    return tokens, errors


def load_all_tokens() -> tuple[dict[str, dict[str, str]], list[str]]:
    """
    Returns (scopes, errors).
    scopes = {
        "primitives":    {--primitive-*: value, ...},
        "professional":  {--color-*: value, ...},   # :root baseline
        "premium":       {--color-*: value, ...},
        "gaming":        {--color-*: value, ...},
        "component":     {--*: value, ...},
    }
    """
    scopes: dict[str, dict[str, str]] = {}
    all_errors: list[str] = []

    file_map = {
        "primitives":   PRIMITIVES_FILE,
        "professional": PROFESSIONAL_FILE,
        "premium":      PREMIUM_FILE,
        "gaming":       GAMING_FILE,
        "component":    COMPONENT_FILE,
    }

    for scope, path in file_map.items():
        if not path.exists():
            all_errors.append(f"FILE_MISSING: {path}")
            scopes[scope] = {}
            continue
        text = path.read_text(encoding="utf-8")
        blocks = extract_css_blocks(text)
        combined: dict[str, str] = {}
        for block in blocks:
            parsed, errs = parse_token_block(block, scope)
            all_errors.extend(errs)
            # Merge; later blocks overwrite earlier (e.g., :root then [data-theme])
            combined.update(parsed)
        scopes[scope] = combined

    return scopes, all_errors


# ---------------------------------------------------------------------------
# Resolver
# ---------------------------------------------------------------------------

def resolve_value(
    token_name: str,
    scopes_chain: list[dict[str, str]],
    visited: set[str] | None = None,
) -> tuple[str | None, list[str]]:
    """
    Resolve a token to its final literal value, following var() references.
    scopes_chain: list of dicts searched left-to-right (most specific first).
    Returns (resolved_value, errors).
    """
    if visited is None:
        visited = set()

    if token_name in visited:
        return None, [f"CIRCULAR_REFERENCE: {token_name} → {' → '.join(visited)}"]

    visited = visited | {token_name}
    errors: list[str] = []

    # Find raw value in chain
    raw = None
    for scope in scopes_chain:
        if token_name in scope:
            raw = scope[token_name]
            break

    if raw is None:
        return None, [f"UNDEFINED: {token_name}"]

    # If it's a var() reference, resolve recursively
    var_match = re.fullmatch(r"var\((--[\w-]+)\)", raw)
    if var_match:
        ref_name = var_match.group(1)
        return resolve_value(ref_name, scopes_chain, visited)

    # Multiple var() refs (e.g., var(--a) or var(--b)) — take first
    var_refs = VAR_REF_RE.findall(raw)
    if var_refs:
        # Treat raw as a compound value; resolve each reference inline
        resolved_raw = raw
        for ref in var_refs:
            ref_val, ref_errs = resolve_value(ref, scopes_chain, visited)
            errors.extend(ref_errs)
            if ref_val:
                resolved_raw = resolved_raw.replace(f"var({ref})", ref_val, 1)
            else:
                resolved_raw = resolved_raw.replace(f"var({ref})", "UNRESOLVED", 1)
        return resolved_raw, errors

    # Literal value (hex, rgba, etc.)
    return raw, errors


def resolve_theme(
    theme_name: str,
    scopes: dict[str, dict[str, str]],
) -> tuple[dict[str, str], list[str]]:
    """
    Resolve all tokens for a given theme to their final hex/literal values.
    Returns (resolved_map, errors).
    Theme resolution chain (most specific → least specific):
      theme override → professional (:root) → primitives
    """
    errors: list[str] = []
    resolved: dict[str, str] = {}

    if theme_name == "professional":
        chain = [scopes["professional"], scopes["primitives"]]
    else:
        chain = [scopes[theme_name], scopes["professional"], scopes["primitives"]]

    # Collect all token names defined in this theme (or inherited from professional)
    all_names: set[str] = set()
    for scope in chain:
        all_names.update(scope.keys())

    for name in sorted(all_names):
        val, errs = resolve_value(name, chain)
        errors.extend(errs)
        if val is not None:
            resolved[name] = val

    return resolved, errors


# ---------------------------------------------------------------------------
# Validation
# ---------------------------------------------------------------------------

REQUIRED_SEMANTIC_TOKENS = [
    "--color-bg-page", "--color-bg-primary", "--color-bg-secondary",
    "--color-bg-elevated", "--color-bg-card", "--color-bg-input",
    "--color-bg-overlay", "--color-bg-footer",
    "--color-bg-skeleton-base", "--color-bg-skeleton-highlight",
    "--color-text-primary", "--color-text-secondary", "--color-text-muted",
    "--color-text-inverse", "--color-text-link", "--color-text-disabled",
    "--color-text-footer", "--color-text-footer-muted", "--color-text-heading",
    "--color-action-primary-bg", "--color-action-primary-fg",
    "--color-action-primary-hover", "--color-action-primary-active",
    "--color-action-secondary-bg", "--color-action-secondary-fg",
    "--color-action-secondary-border", "--color-action-secondary-hover",
    "--color-action-disabled-bg", "--color-action-disabled-fg",
    "--color-action-selected",
    "--color-border-default", "--color-border-interactive",
    "--color-border-active", "--color-focus-ring",
    "--focus-ring-width", "--focus-ring-offset",
    "--color-status-success-fg", "--color-status-success-bg",
    "--color-status-warning-fg", "--color-status-warning-bg",
    "--color-status-error-fg", "--color-status-error-bg",
    "--color-status-info-fg", "--color-status-info-bg",
    "--color-status-instock-fg", "--color-status-instock-dot",
    "--color-status-outofstock-fg",
    "--font-display", "--font-body",
    "--size-heading-xl", "--size-heading-lg", "--size-heading-md",
    "--size-heading-sm", "--size-body-lg", "--size-body-base",
    "--size-body-sm", "--size-caption", "--size-price",
    "--leading-heading", "--leading-body",
    "--tracking-heading", "--tracking-body",
    "--weight-heading", "--weight-body",
    "--layout-page-max-width",
    "--layout-gutter-mobile", "--layout-gutter-tablet", "--layout-gutter-desktop",
    "--layout-section-spacing-mobile", "--layout-section-spacing-tablet",
    "--layout-section-spacing-desktop",
    "--layout-grid-gap", "--layout-component-gap",
    "--radius-card", "--radius-button", "--radius-badge", "--radius-input",
    "--shadow-card", "--shadow-card-hover", "--shadow-dialog",
    "--motion-duration-base", "--motion-duration-fast", "--motion-duration-slow",
    "--motion-easing", "--motion-easing-out",
    "--z-raised", "--z-dropdown", "--z-sticky", "--z-overlay", "--z-modal", "--z-toast",
]


def check_required_tokens(
    resolved: dict[str, str],
    theme_name: str,
) -> list[str]:
    errors = []
    for token in REQUIRED_SEMANTIC_TOKENS:
        if token not in resolved:
            errors.append(f"MISSING_REQUIRED [{theme_name}]: {token}")
    return errors


def validate_hex(value: str) -> bool:
    """Return True if value is a valid #HEX color."""
    return bool(HEX_COLOR_RE.match(value.strip()))


def check_hex_values(
    resolved: dict[str, str],
    theme_name: str,
    color_tokens: list[str],
) -> list[str]:
    """Check that resolved color tokens contain valid hex values."""
    errors = []
    for name in color_tokens:
        if name not in resolved:
            continue
        val = resolved[name].strip()
        # Skip rgba, linear-gradient, transparent, etc.
        if val.startswith("rgba(") or val.startswith("rgb(") or val.startswith("linear-gradient("):
            continue
        if val == "transparent" or val == "inherit" or val == "currentColor":
            continue
        if val.startswith("#") and not validate_hex(val):
            errors.append(f"INVALID_HEX [{theme_name}]: {name} = {val!r}")
    return errors


# ---------------------------------------------------------------------------
# Stale-pairs detection
# ---------------------------------------------------------------------------

def check_stale_pairs(
    pairs_data: dict,
    scopes: dict[str, dict[str, str]],
) -> list[str]:
    """
    Superseded by validate_pairs_by_token_name(). Retained for reference only.

    Original approach: checks whether pair fg/bg hex values exist ANYWHERE in
    resolved theme tokens. Does not verify by token name — may miss renames and
    accept accidental hex collisions. Use validate_pairs_by_token_name() instead.
    """
    errors = []
    resolved_themes: dict[str, dict[str, str]] = {}
    for theme in ("premium", "gaming", "professional"):
        resolved_themes[theme], _ = resolve_theme(theme, scopes)

    for pair in pairs_data.get("pairs", []):
        theme = pair.get("theme", "")
        pid   = pair.get("id", "?")
        fg_hex = pair.get("fg", "").upper()
        bg_hex = pair.get("bg", "").upper()

        if theme not in resolved_themes:
            continue

        resolved = resolved_themes[theme]

        # Check if fg_hex appears as a resolved value for any color token in this theme
        # (best-effort staleness: not a full semantic-name mapping, but catches gross mismatches)
        fg_found = any(v.upper() == fg_hex for v in resolved.values())
        bg_found = any(v.upper() == bg_hex for v in resolved.values())

        # Only report stale for mandatory pairs where the value is NOT found at all
        if pair.get("mandatory") and not fg_found:
            errors.append(
                f"STALE_FG [{theme}/{pid}]: {fg_hex!r} not found in resolved {theme} tokens"
            )
        if pair.get("mandatory") and not bg_found:
            errors.append(
                f"STALE_BG [{theme}/{pid}]: {bg_hex!r} not found in resolved {theme} tokens"
            )

    return errors


def validate_pairs_by_token_name(
    pairs_data: dict,
    scopes: dict[str, dict[str, str]],
) -> tuple[list[str], list[str]]:
    """
    Validate mandatory pairs.json entries against resolved token values by name.
    Returns (errors, warnings).

    For each mandatory pair with fg_token / bg_token defined:
    - Resolves the named token in the pair's declared theme
    - Compares the resolved hex value to the stored fg / bg hex

    Fatal errors: STALE_FG, STALE_BG, MISSING_TOKEN
    Warnings:     NO_TOKEN_REF (mandatory pair missing a token reference)
    """
    errors: list[str] = []
    warnings: list[str] = []

    resolved_themes: dict[str, dict[str, str]] = {}
    for theme in ("premium", "gaming", "professional"):
        resolved_themes[theme], _ = resolve_theme(theme, scopes)

    for pair in pairs_data.get("pairs", []):
        if not pair.get("mandatory"):
            continue
        if pair.get("skip_reason"):
            continue

        pid = pair.get("id", "?")
        theme = pair.get("theme", "")
        fg_token = pair.get("fg_token")
        bg_token = pair.get("bg_token")
        fg_hex = pair.get("fg", "").upper().strip()
        bg_hex = pair.get("bg", "").upper().strip()

        if theme not in resolved_themes:
            warnings.append(
                f"UNKNOWN_THEME [{pid}]: theme '{theme}' not in resolved themes"
            )
            continue

        resolved = resolved_themes[theme]

        for field, token_name, expected_hex in [
            ("fg", fg_token, fg_hex),
            ("bg", bg_token, bg_hex),
        ]:
            if token_name:
                actual = resolved.get(token_name)
                if actual is None:
                    errors.append(
                        f"MISSING_TOKEN [{theme}/{pid}]: {field}_token '{token_name}'"
                        f" not found in resolved {theme} tokens"
                    )
                else:
                    actual_upper = actual.upper().strip()
                    if actual_upper != expected_hex:
                        errors.append(
                            f"STALE_{field.upper()} [{theme}/{pid}]: '{token_name}'"
                            f" resolves to {actual_upper!r},"
                            f" pair expects {expected_hex!r}"
                        )
            else:
                warnings.append(
                    f"NO_TOKEN_REF [{theme}/{pid}]: mandatory pair has no {field}_token"
                )

    return errors, warnings


# ---------------------------------------------------------------------------
# Component token validation
# ---------------------------------------------------------------------------

COMPONENT_TOKENS_REQUIRED = [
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
]

COMPONENT_TOKENS_REJECTED = [
    "--product-name-font-size",
    "--badge-font-size",
    "--nav-link-font-size",
    "--cart-badge-size",
    "--pagination-button-size",
    "--price-font-weight",
]


def extract_component_theme_overrides(md_text: str) -> dict[str, dict[str, str]]:
    """
    Extract inline [data-theme="X"] { --token: value; } overrides from markdown CSS blocks.

    Handles single-line and multi-property inline selector blocks, e.g.:
        [data-theme="premium"]  { --header-height-desktop: 72px; }

    Returns {theme_name: {token_name: raw_value}}.
    """
    overrides: dict[str, dict[str, str]] = {}
    for block in extract_css_blocks(md_text):
        for line in block.splitlines():
            m = THEME_SELECTOR_RE.search(line)
            if not m:
                continue
            theme_name = m.group(1)
            props_str  = m.group(2)
            # Parse each token declaration within the braces using semicolon splits
            for declaration in props_str.split(';'):
                decl = re.sub(r'/\*.*?\*/', '', declaration).strip()
                if ':' not in decl:
                    continue
                name_part, _, value_part = decl.partition(':')
                name_part  = name_part.strip()
                value_part = value_part.strip()
                if name_part.startswith('--') and value_part:
                    overrides.setdefault(theme_name, {})[name_part] = value_part
    return overrides


def validate_component_tokens(
    scopes: dict[str, dict[str, str]],
    component_md_text: str,
) -> tuple[list[str], list[str]]:
    """
    Validate component token defaults and theme-specific overrides.

    Checks:
    - All required component tokens present in :root defaults.
    - No explicitly rejected tokens have been accidentally defined.
    - Theme overrides reference known tokens and known themes.
    - Duplicate override declarations are detected.

    Returns (errors, warnings).
    """
    errors:   list[str] = []
    warnings: list[str] = []

    component_scope = scopes.get("component", {})

    # 1. Required defaults
    for token in COMPONENT_TOKENS_REQUIRED:
        if token not in component_scope:
            errors.append(f"MISSING_COMPONENT_TOKEN: {token} not found in :root defaults")

    # 2. Rejected tokens must not be defined
    for token in COMPONENT_TOKENS_REJECTED:
        if token in component_scope:
            errors.append(
                f"REJECTED_TOKEN_DEFINED: {token} is in the rejected list but is declared"
            )

    # 3. Theme-specific overrides
    known_themes = {"premium", "gaming", "professional"}
    seen_overrides: dict[str, set[str]] = {}
    theme_overrides = extract_component_theme_overrides(component_md_text)

    for theme, tokens in theme_overrides.items():
        if theme not in known_themes:
            warnings.append(
                f"UNKNOWN_THEME_OVERRIDE: [data-theme='{theme}'] found in component-tokens"
            )
        for token in tokens:
            if token not in COMPONENT_TOKENS_REQUIRED:
                warnings.append(
                    f"UNDOCUMENTED_OVERRIDE [{theme}]: {token} has a theme override"
                    f" but is not in the required component token list"
                )
            # Duplicate detection per theme
            key = f"{theme}/{token}"
            if key in seen_overrides.setdefault(theme, set()):
                errors.append(f"DUPLICATE_OVERRIDE [{theme}]: {token} declared more than once")
            seen_overrides[theme].add(token)

    return errors, warnings


# ---------------------------------------------------------------------------
# Count tokens
# ---------------------------------------------------------------------------

def count_tokens(scopes: dict[str, dict[str, str]]) -> dict[str, int]:
    """Return a count summary."""
    primitive_count  = len(scopes.get("primitives", {}))
    semantic_count   = len([t for t in REQUIRED_SEMANTIC_TOKENS if t in scopes.get("professional", {})])
    # Count tokens that appear in professional scope (which is the :root semantic baseline)
    professional_total = len(scopes.get("professional", {}))
    premium_overrides  = len(scopes.get("premium", {}))
    gaming_overrides   = len(scopes.get("gaming", {}))
    component_count    = len(scopes.get("component", {}))
    return {
        "primitives":          primitive_count,
        "semantic_required":   len(REQUIRED_SEMANTIC_TOKENS),
        "professional_total":  professional_total,
        "premium_overrides":   premium_overrides,
        "gaming_overrides":    gaming_overrides,
        "component_tokens":    component_count,
    }


# ---------------------------------------------------------------------------
# Main
# ---------------------------------------------------------------------------

def main():
    import argparse
    parser = argparse.ArgumentParser(description="PCShop token resolver and validator")
    parser.add_argument("--report", action="store_true", help="Print full resolved token report")
    parser.add_argument("--counts", action="store_true", help="Print token counts")
    args = parser.parse_args()

    print("PCShop Token Resolver")
    print("=" * 60)

    # 1. Load all scopes
    scopes, load_errors = load_all_tokens()
    if load_errors:
        print("\n[LOAD ERRORS]")
        for e in load_errors:
            print(f"  {e}")

    # 2. Resolve each theme
    all_validation_errors: list[str] = []
    all_validation_errors.extend(load_errors)

    themes = ["professional", "premium", "gaming"]
    resolved_themes: dict[str, dict[str, str]] = {}

    for theme in themes:
        resolved, resolve_errors = resolve_theme(theme, scopes)
        resolved_themes[theme] = resolved
        all_validation_errors.extend(resolve_errors)

        # Check required tokens
        missing = check_required_tokens(resolved, theme)
        all_validation_errors.extend(missing)

        # Check hex validity for color tokens
        color_tokens = [t for t in resolved if t.startswith("--color-")]
        hex_errors = check_hex_values(resolved, theme, color_tokens)
        all_validation_errors.extend(hex_errors)

        if args.report:
            print(f"\n[{theme.upper()} RESOLVED TOKENS]")
            for name, val in sorted(resolved.items()):
                print(f"  {name}: {val}")

    # 3. Count tokens
    counts = count_tokens(scopes)
    print("\n[TOKEN COUNTS]")
    print(f"  Primitive tokens:          {counts['primitives']}")
    print(f"  Semantic tokens (required):{counts['semantic_required']}")
    print(f"  Professional total tokens: {counts['professional_total']}")
    print(f"  Premium override tokens:   {counts['premium_overrides']}")
    print(f"  Gaming override tokens:    {counts['gaming_overrides']}")
    print(f"  Component tokens:          {counts['component_tokens']}")

    # 4. Validate component token overrides
    if COMPONENT_FILE.exists():
        component_md_text = COMPONENT_FILE.read_text(encoding="utf-8")
        comp_errors, comp_warnings = validate_component_tokens(scopes, component_md_text)
        all_validation_errors.extend(comp_errors)
        all_validation_errors.extend(comp_warnings)
        theme_overrides = extract_component_theme_overrides(component_md_text)
        if comp_errors:
            print(f"\n[COMPONENT TOKEN VALIDATION] {len(comp_errors)} error(s):")
            for e in comp_errors:
                print(f"  {e}")
        elif comp_warnings:
            print(f"\n[COMPONENT TOKEN VALIDATION] {len(comp_warnings)} warning(s):")
            for w in comp_warnings:
                print(f"  {w}")
        else:
            print("\n[COMPONENT TOKEN VALIDATION] All component token defaults valid.")
        if theme_overrides:
            print("  Theme overrides detected:")
            for theme_name in sorted(theme_overrides):
                for token_name, val in sorted(theme_overrides[theme_name].items()):
                    effective = theme_overrides[theme_name][token_name]
                    print(f"    [{theme_name}] {token_name}: {effective}")
        else:
            print("  No inline [data-theme] overrides found in component-tokens.md")
    else:
        print(f"\n[COMPONENT TOKEN VALIDATION] component-tokens.md not found at {COMPONENT_FILE}")

    # 5. Validate mandatory pairs by token name (runs by default)
    if PAIRS_FILE.exists():
        pairs_data = json.loads(PAIRS_FILE.read_text(encoding="utf-8"))
        pair_errors, pair_warnings = validate_pairs_by_token_name(pairs_data, scopes)
        all_validation_errors.extend(pair_errors)
        all_validation_errors.extend(pair_warnings)
        if pair_errors:
            print(f"\n[PAIR VALIDATION] {len(pair_errors)} error(s):")
            for e in pair_errors:
                print(f"  {e}")
        elif pair_warnings:
            print(f"\n[PAIR VALIDATION] {len(pair_warnings)} warning(s):")
            for w in pair_warnings:
                print(f"  {w}")
        else:
            print("\n[PAIR VALIDATION] All mandatory pair tokens resolve correctly.")
    else:
        all_validation_errors.append(f"FILE_MISSING: {PAIRS_FILE}")
        print(f"\n[PAIR VALIDATION] pairs.json not found at {PAIRS_FILE}")

    # 6. Summary
    fatal_categories = {
        "CIRCULAR_REFERENCE", "UNDEFINED", "MISSING_REQUIRED",
        "INVALID_HEX", "FILE_MISSING", "STALE_FG", "STALE_BG", "MISSING_TOKEN",
        "MISSING_COMPONENT_TOKEN", "REJECTED_TOKEN_DEFINED", "DUPLICATE_OVERRIDE",
    }
    fatal_errors   = [e for e in all_validation_errors if any(c in e for c in fatal_categories)]
    warning_errors = [e for e in all_validation_errors if e not in fatal_errors]

    print(f"\n[VALIDATION SUMMARY]")
    print(f"  Total issues found: {len(all_validation_errors)}")
    print(f"  Fatal errors:       {len(fatal_errors)}")
    print(f"  Warnings:           {len(warning_errors)}")

    if fatal_errors:
        print("\n[FATAL ERRORS]")
        for e in fatal_errors:
            print(f"  {e}")

    if warning_errors:
        print("\n[WARNINGS]")
        for e in warning_errors:
            print(f"  {e}")

    if fatal_errors:
        print("\nResult: FAIL — resolve errors above before proceeding.")
        sys.exit(1)
    else:
        print("\nResult: PASS — no fatal token errors detected.")
        sys.exit(0)


if __name__ == "__main__":
    main()