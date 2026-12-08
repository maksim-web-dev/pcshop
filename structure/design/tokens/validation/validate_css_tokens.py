#!/usr/bin/env python3
"""
PCShop CSS Token Validator v4
Validates frontend/src/themes/*.css files against the token specification.

Checks:
  1.  All required semantic tokens declared (by name) in professional.css
  1b. All required semantic tokens declared in ALL 3 theme files (TD-11 fix-b)
  2.  Gaming-only extra token --color-action-primary-bg-end in gaming.css
  3.  No raw hex values in semantic theme files (--strict: FATAL; default: WARN)
  4.  All required component tokens in component-tokens.css :root defaults
  5.  No undefined var() references across all theme files
  6.  No circular var() references within a selector scope
  7.  No duplicate token declarations within the same selector scope
      (same name in different selectors, e.g. :root vs [data-theme="gaming"], is NOT a duplicate)
  8.  Token count range checks (warning only — not a primary gate)
  9.  Component theme override validation
  10. Unexpected raw hex in semantic theme files
  12. Spec-vs-impl value comparison for required semantic tokens (TD-11 fix-a)
  13. Component token override value comparison (TD-11 fix-c)
  14. TSX/TS/CSS var() reference scan for undefined custom tokens
      (production themes directory only — skipped for fixture/non-default paths)
  15. Primitive token value comparison against spec primitives.md
  16. Component :root default value comparison against spec component-tokens.md

Supported restricted CSS grammar:
  rule = selector_group '{' declarations '}'
  declaration = '--' ident ':' value ';'   (value may span multiple lines)
  Inline single-line blocks: [data-theme="X"] { --token: value; }
  Block comments stripped before parsing.

Usage:
  python3 validate_css_tokens.py [--strict] [--themes-dir DIR]

Exit code 0 = no fatal errors. Exit code 1 = one or more fatal errors.
"""

import re
import sys
import argparse
from pathlib import Path

# Spec directory (structure/design/tokens/) — resolved relative to this script
_SPEC_TOKENS_DIR = Path(__file__).parent.parent

SCRIPT_DIR = Path(__file__).parent
REPO_ROOT = SCRIPT_DIR.parent.parent.parent.parent
_DEFAULT_THEMES_DIR = REPO_ROOT / "frontend" / "src" / "themes"

# ── Token Lists ────────────────────────────────────────────────────────────────

REQUIRED_SEMANTIC_TOKENS: list[str] = [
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
    # Borders and Focus (6)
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

REQUIRED_COMPONENT_TOKENS: list[str] = [
    "--header-height-mobile", "--header-height-desktop",
    "--hero-min-height-desktop", "--hero-min-height-mobile",
    "--product-card-image-aspect", "--product-card-min-height",
    "--filter-panel-width",
    "--gallery-image-aspect", "--gallery-thumbnail-size",
    "--dialog-max-width", "--drawer-max-width-tablet",
]

KNOWN_THEMES = frozenset({"professional", "premium", "gaming"})

# Hard-coded hex values allowed in semantic theme files (documented exceptions).
# These cannot be mapped to existing primitives because primitives don't cover them.
ALLOWED_HARDCODED: set[str] = {
    "#5C5C5C",  # premium text-muted
    "#9E9E9E",  # premium text-disabled (decoration-only)
    "#B0B0B0",  # premium text-footer-muted
    "#E5E0DB",  # premium border-default
    "#2D7A4F",  # premium status-success/instock
    "#92400E",  # premium status-warning
    "#B91C1C",  # premium status-error (also professional via primitive-red-700)
    "#000000",  # premium action-primary-active
    "#F0F0FF",  # gaming text-primary/heading
    "#B0B0CC",  # gaming text-secondary/footer
    "#8989A5",  # gaming text-muted/footer-muted
    "#505070",  # gaming text-disabled
    "#7070B0",  # gaming border-interactive
    "#5B21B6",  # gaming action-primary-active
    "#FCD34D",  # gaming status-warning
    "#F87171",  # gaming status-error/outofstock
    "#93C5FD",  # gaming status-info
}

# ── Regexes ────────────────────────────────────────────────────────────────────

_HEX_RE = re.compile(r"#([0-9A-Fa-f]{3,8})\b")
_VAR_REF_RE = re.compile(r"var\((--[\w-]+)\)")
_TOKEN_DECL_RE = re.compile(r"(--[\w-]+)\s*:\s*(.*?);", re.DOTALL)

# ── CSS Parsing ────────────────────────────────────────────────────────────────


def _strip_comments(css: str) -> str:
    """Remove block comments, preserving newline count for approximate line tracking."""
    def _replace(m: re.Match) -> str:
        return "\n" * m.group(0).count("\n")
    return re.sub(r"/\*.*?\*/", _replace, css, flags=re.DOTALL)


def parse_css_scopes(
    css_path: Path,
) -> list[tuple[str, dict[str, str], list[str]]]:
    """
    Parse a CSS token file into scopes.
    Returns [(selector, {token_name: normalized_value}, [duplicate_names]), ...].

    Grammar supported (restricted):
      rule = selector_group '{' declarations '}'
      declaration = '--' ident ':' value ';'   (value may span multiple lines)

    Handles:
    - Multi-line values (--shadow-card: 0 1px ...,\n  0 2px ...;)
    - Block comments stripped
    - Inline single-line blocks: [data-theme="X"] { --token: value; }
    - Whitespace-normalized values (insignificant whitespace collapsed)
    """
    text = css_path.read_text(encoding="utf-8")
    stripped = _strip_comments(text)

    scopes: list[tuple[str, dict[str, str], list[str]]] = []
    pos = 0
    length = len(stripped)

    while pos < length:
        brace_start = stripped.find("{", pos)
        if brace_start == -1:
            break

        selector = stripped[pos:brace_start].strip()

        # Find matching '}'
        depth = 1
        end = brace_start + 1
        while end < length and depth > 0:
            c = stripped[end]
            if c == "{":
                depth += 1
            elif c == "}":
                depth -= 1
            end += 1

        block_content = stripped[brace_start + 1 : end - 1]

        if selector:
            tokens, dupes = _parse_declarations(block_content)
            scopes.append((selector, tokens, dupes))

        pos = end

    return scopes


def _parse_declarations(content: str) -> tuple[dict[str, str], list[str]]:
    """
    Parse CSS custom property declarations from a block's content.
    Returns ({name: normalized_value}, [duplicate_names]).
    Normalizes whitespace so multiline shadow values compare correctly.
    """
    tokens: dict[str, str] = {}
    duplicates: list[str] = []

    for m in _TOKEN_DECL_RE.finditer(content):
        name = m.group(1)
        raw_val = m.group(2)
        normalized = " ".join(raw_val.split())
        if name in tokens:
            duplicates.append(name)
        tokens[name] = normalized

    return tokens, duplicates


# ── Reference Validation ───────────────────────────────────────────────────────


def extract_var_refs(value: str) -> list[str]:
    """Return all --token-names from var(--token-name) occurrences in value."""
    return _VAR_REF_RE.findall(value)


def build_known_names(
    all_scopes: dict[str, list[tuple[str, dict[str, str], list[str]]]]
) -> set[str]:
    """Return the union of all declared token names across every file and scope."""
    names: set[str] = set()
    for file_scopes in all_scopes.values():
        for _selector, tokens, _dupes in file_scopes:
            names.update(tokens.keys())
    return names


def validate_references(
    selector: str,
    tokens: dict[str, str],
    known_names: set[str],
    file_label: str,
) -> list[str]:
    """
    For every var(--X) in a token value, verify --X exists in known_names.
    Returns a list of UNDEFINED_REFERENCE error strings.
    """
    errors: list[str] = []
    for token_name, value in tokens.items():
        for ref in extract_var_refs(value):
            if ref not in known_names:
                errors.append(
                    f"{file_label} [{selector}]: UNDEFINED_REFERENCE: "
                    f"{token_name} → var({ref})"
                )
    return errors


def detect_circular_refs(
    tokens: dict[str, str],
    file_label: str,
    selector: str,
) -> list[str]:
    """
    Detect circular var() chains within a single selector scope.
    Only considers references to other tokens in the SAME scope.
    Returns CIRCULAR_REFERENCE error strings.
    """
    errors: list[str] = []

    # Dependency graph restricted to intra-scope references
    deps: dict[str, list[str]] = {
        name: [ref for ref in extract_var_refs(val) if ref in tokens]
        for name, val in tokens.items()
    }

    # 3-color DFS: 0 = unvisited, 1 = in-stack, 2 = done
    color: dict[str, int] = {name: 0 for name in tokens}
    reported: set[tuple[str, ...]] = set()

    def dfs(node: str, path: list[str]) -> None:
        if color[node] == 2:
            return
        if color[node] == 1:
            if node in path:
                start = path.index(node)
                cycle = tuple(path[start:] + [node])
                # Canonical key: rotate so the alphabetically smallest token is first
                min_i = cycle.index(min(cycle))
                key = cycle[min_i:] + cycle[:min_i]
                if key not in reported:
                    reported.add(key)
                    errors.append(
                        f"{file_label} [{selector}]: CIRCULAR_REFERENCE: "
                        f"{' → '.join(path[start:] + [node])}"
                    )
            return

        color[node] = 1
        path.append(node)
        for dep in deps.get(node, []):
            dfs(dep, path)
        path.pop()
        color[node] = 2

    for name in tokens:
        if color[name] == 0:
            dfs(name, [])

    return errors


# ── Hex Check ─────────────────────────────────────────────────────────────────


def get_unexpected_hex(
    css_path: Path,
    file_label: str,
) -> list[tuple[str, str, str]]:
    """
    Return [(token_name, hex_value, file_label)] for raw hex values not in ALLOWED_HARDCODED.
    Strips comments and var() references before scanning.
    """
    results: list[tuple[str, str, str]] = []
    current_token = ""
    with open(css_path, encoding="utf-8") as fh:
        for line in fh:
            m = re.match(r"^\s*(--[\w-]+)\s*:", line)
            if m:
                current_token = m.group(1)
            no_comments = re.sub(r"/\*.*?\*/", "", line)
            no_vars = re.sub(r"var\([^)]+\)", "", no_comments)
            for hex_m in _HEX_RE.finditer(no_vars):
                hex_val = "#" + hex_m.group(1).upper()
                if hex_val not in ALLOWED_HARDCODED:
                    results.append((current_token, hex_val, file_label))
    return results


# ── Component Override Validation ─────────────────────────────────────────────


def validate_component_overrides(
    component_scopes: list[tuple[str, dict[str, str], list[str]]],
    known_names: set[str],
    file_label: str,
) -> tuple[list[str], list[str]]:
    """
    Validate theme-specific overrides in component-tokens.css.
    - Checks overrides only reference known theme names.
    - Checks override values have no undefined var() references.
    Returns (errors, warnings).
    """
    errors: list[str] = []
    warnings: list[str] = []

    for selector, tokens, _dupes in component_scopes:
        # Skip :root defaults
        if selector.strip() in (":root", ""):
            continue

        # Extract theme name from [data-theme="X"]
        theme_match = re.search(r'\[data-theme=["\'](\w+)["\']', selector)
        if not theme_match:
            continue
        theme_name = theme_match.group(1)

        if theme_name not in KNOWN_THEMES:
            warnings.append(
                f"{file_label}: UNKNOWN_THEME_OVERRIDE [{selector}]: "
                f"theme '{theme_name}' is not in {sorted(KNOWN_THEMES)}"
            )

        ref_errors = validate_references(selector, tokens, known_names, file_label)
        errors.extend(ref_errors)

    return errors, warnings


# ── TD-11: Spec-vs-Impl Value Comparison ─────────────────────────────────────

# Custom token prefixes to check in TSX/TS source files.
# --tw-* Tailwind internals are excluded.
_CUSTOM_TOKEN_PREFIXES: tuple[str, ...] = (
    "--color-", "--font-", "--size-", "--radius-", "--shadow-", "--motion-",
    "--z-", "--layout-", "--leading-", "--tracking-", "--weight-", "--focus-",
    "--header-", "--hero-", "--product-", "--filter-", "--gallery-",
    "--dialog-", "--drawer-", "--primitive-",
)


def _load_spec_theme_raw_values() -> dict[str, dict[str, str]]:
    """
    Load canonical raw token values from spec markdown using token_resolver.
    Returns {theme_label: {token_name: normalized_raw_value}}.
    Returns empty dict if token_resolver is unavailable.
    """
    _vdir = str(SCRIPT_DIR)
    if _vdir not in sys.path:
        sys.path.insert(0, _vdir)
    try:
        import token_resolver as _tr  # noqa: PLC0415
    except ImportError:
        return {}
    spec_scopes, _ = _tr.load_all_tokens()
    return {
        "professional": spec_scopes.get("professional", {}),
        "premium":      spec_scopes.get("premium", {}),
        "gaming":       spec_scopes.get("gaming", {}),
    }


def _get_theme_tokens_from_scopes(
    all_scopes: dict[str, list[tuple[str, dict[str, str], list[str]]]],
    theme: str,
) -> dict[str, str]:
    """Extract declared tokens for a theme's selector scope from parsed CSS."""
    result: dict[str, str] = {}
    target_fragment = f'[data-theme="{theme}"]'
    for selector, tokens, _ in all_scopes[theme]:
        if target_fragment in selector or (theme == "professional" and ":root" in selector):
            result.update(tokens)
    return result


def _validate_spec_vs_impl(
    all_scopes: dict[str, list[tuple[str, dict[str, str], list[str]]]],
) -> list[str]:
    """
    Compare required token raw values in CSS against spec markdown.
    Uses token_resolver to load spec values; compares normalized strings.
    Returns VALUE_MISMATCH fatal errors.
    """
    errors: list[str] = []
    spec_values = _load_spec_theme_raw_values()
    if not spec_values:
        return []  # Token resolver unavailable; skip gracefully

    for theme in ("professional", "premium", "gaming"):
        spec_theme = spec_values.get(theme, {})
        impl_theme = _get_theme_tokens_from_scopes(all_scopes, theme)

        for token in REQUIRED_SEMANTIC_TOKENS:
            spec_val = spec_theme.get(token)
            impl_val = impl_theme.get(token)
            if spec_val is None or impl_val is None:
                continue  # Missing tokens caught by MISSING_REQUIRED checks

            spec_norm = " ".join(spec_val.split()).lower()
            impl_norm = " ".join(impl_val.split()).lower()

            if spec_norm != impl_norm:
                errors.append(
                    f"{theme}.css: VALUE_MISMATCH: {token}: "
                    f"spec='{spec_val}' != impl='{impl_val}'"
                )

    return errors


def _load_spec_component_overrides() -> dict[str, dict[str, str]]:
    """
    Parse component-tokens.md for per-theme inline override values.
    Returns {theme: {token: normalized_value}}.
    """
    comp_md = _SPEC_TOKENS_DIR / "component-tokens.md"
    if not comp_md.exists():
        return {}

    text = comp_md.read_text(encoding="utf-8")
    overrides: dict[str, dict[str, str]] = {}

    selector_re = re.compile(r'\[data-theme=["\'](\w+)["\'][^{]*\{([^}]+)\}')
    decl_re = re.compile(r'(--[\w-]+)\s*:\s*([^;]+);')

    for m in selector_re.finditer(text):
        theme = m.group(1)
        block = m.group(2)
        for decl_m in decl_re.finditer(block):
            token = decl_m.group(1).strip()
            raw_val = decl_m.group(2)
            # Strip inline comments and normalize whitespace
            value = re.sub(r"/\*.*?\*/", "", raw_val).strip()
            value = " ".join(value.split())
            if theme not in overrides:
                overrides[theme] = {}
            overrides[theme][token] = value

    return overrides


def _validate_component_override_values(
    all_scopes: dict[str, list[tuple[str, dict[str, str], list[str]]]],
) -> list[str]:
    """
    Compare per-theme component token override values in CSS against spec.
    Returns VALUE_MISMATCH fatal errors.
    """
    errors: list[str] = []
    spec_overrides = _load_spec_component_overrides()

    impl_overrides: dict[str, dict[str, str]] = {}
    for selector, tokens, _ in all_scopes["component-tokens"]:
        theme_m = re.search(r'\[data-theme=["\'](\w+)["\']', selector)
        if theme_m:
            impl_overrides[theme_m.group(1)] = dict(tokens)

    for theme, spec_theme_ov in spec_overrides.items():
        impl_theme_ov = impl_overrides.get(theme, {})
        for token, spec_val in spec_theme_ov.items():
            impl_val = impl_theme_ov.get(token)
            if impl_val is None:
                continue  # Missing overrides are a separate concern
            spec_norm = " ".join(spec_val.split()).lower()
            impl_norm = " ".join(impl_val.split()).lower()
            if spec_norm != impl_norm:
                errors.append(
                    f"component-tokens.css: VALUE_MISMATCH [{theme}]: {token}: "
                    f"spec='{spec_val}' != impl='{impl_val}'"
                )

    return errors


def _load_spec_primitives() -> dict[str, str]:
    """Load canonical primitive token values from spec primitives.md via token_resolver."""
    _vdir = str(SCRIPT_DIR)
    if _vdir not in sys.path:
        sys.path.insert(0, _vdir)
    try:
        import token_resolver as _tr  # noqa: PLC0415
    except ImportError:
        return {}
    spec_scopes, _ = _tr.load_all_tokens()
    return spec_scopes.get("primitives", {})


def _load_spec_component_defaults() -> dict[str, str]:
    """Load canonical component :root default values from spec component-tokens.md."""
    _vdir = str(SCRIPT_DIR)
    if _vdir not in sys.path:
        sys.path.insert(0, _vdir)
    try:
        import token_resolver as _tr  # noqa: PLC0415
    except ImportError:
        return {}
    spec_scopes, _ = _tr.load_all_tokens()
    return spec_scopes.get("component", {})


def _validate_primitives_vs_spec(
    all_scopes: dict[str, list[tuple[str, dict[str, str], list[str]]]],
) -> list[str]:
    """
    Compare all primitive token values in primitives.css against spec primitives.md.
    Returns VALUE_MISMATCH fatal errors.
    """
    errors: list[str] = []
    spec_primitives = _load_spec_primitives()
    if not spec_primitives:
        return []

    impl_primitives: dict[str, str] = {}
    for _sel, tokens, _ in all_scopes["primitives"]:
        impl_primitives.update(tokens)

    for token, spec_val in spec_primitives.items():
        impl_val = impl_primitives.get(token)
        if impl_val is None:
            continue  # Missing primitives are outside this check's scope
        spec_norm = " ".join(spec_val.split()).lower()
        impl_norm = " ".join(impl_val.split()).lower()
        if spec_norm != impl_norm:
            errors.append(
                f"primitives.css: VALUE_MISMATCH: {token}: "
                f"spec='{spec_val}' != impl='{impl_val}'"
            )
    return errors


def _validate_component_root_defaults(
    all_scopes: dict[str, list[tuple[str, dict[str, str], list[str]]]],
) -> list[str]:
    """
    Compare component-tokens.css :root default values against spec component-tokens.md.
    Returns VALUE_MISMATCH fatal errors.
    """
    errors: list[str] = []
    spec_defaults = _load_spec_component_defaults()
    if not spec_defaults:
        return []

    impl_root: dict[str, str] = {}
    for selector, tokens, _ in all_scopes["component-tokens"]:
        if ":root" in selector:
            impl_root.update(tokens)

    for token, spec_val in spec_defaults.items():
        impl_val = impl_root.get(token)
        if impl_val is None:
            continue  # Missing handled by check 6
        spec_norm = " ".join(spec_val.split()).lower()
        impl_norm = " ".join(impl_val.split()).lower()
        if spec_norm != impl_norm:
            errors.append(
                f"component-tokens.css: VALUE_MISMATCH [:root]: {token}: "
                f"spec='{spec_val}' != impl='{impl_val}'"
            )
    return errors


def _validate_tsx_var_refs(
    src_dir: Path,
    known_names: set[str],
) -> list[str]:
    """
    Scan frontend/src/**/*.tsx, *.ts, and src/*.css for var(--...) references.
    Reports UNDEFINED_VAR_REF as fatal for custom tokens not in known_names.
    Ignores test files and node_modules. Deduplicates per (file, token) pair.
    """
    errors: list[str] = []
    if not src_dir.exists():
        return []

    var_re = re.compile(r"var\((--[\w-]+)\)")
    seen: set[tuple[str, str]] = set()

    files: list[Path] = []
    for pattern in ("**/*.tsx", "**/*.ts", "**/*.css"):
        files.extend(src_dir.rglob(pattern))

    for filepath in sorted(files):
        path_str = str(filepath)
        if "node_modules" in path_str:
            continue
        # Skip unit test and E2E files — they may reference intentionally invalid tokens
        if ".test." in filepath.name or ".spec." in filepath.name:
            continue
        # Skip theme definition files — already validated by checks 1–9
        if filepath.suffix == ".css" and filepath.parent.name == "themes":
            continue

        try:
            text = filepath.read_text(encoding="utf-8")
        except Exception:
            continue

        for m in var_re.finditer(text):
            token = m.group(1)
            if not any(token.startswith(pfx) for pfx in _CUSTOM_TOKEN_PREFIXES):
                continue
            if token not in known_names:
                key = (filepath.name, token)
                if key not in seen:
                    seen.add(key)
                    errors.append(
                        f"tsx_scan: UNDEFINED_VAR_REF: {token} "
                        f"(in {filepath.name})"
                    )

    return errors


# ── Main Validation Entry ──────────────────────────────────────────────────────


def validate_themes_dir(
    themes_dir: Path,
    strict: bool = False,
    skip_spec_comparison: bool = False,
) -> tuple[list[str], list[str]]:
    """
    Validate a themes directory. Returns (fatal_errors, warnings).
    Call main() for the CLI-facing entry point.

    skip_spec_comparison: skip checks 12 & 13 (spec-vs-impl value comparison).
    Set True for fixture-based unit tests whose CSS intentionally differs from spec.
    """
    errors: list[str] = []
    warnings: list[str] = []

    files = {
        "primitives": themes_dir / "primitives.css",
        "professional": themes_dir / "professional.css",
        "premium": themes_dir / "premium.css",
        "gaming": themes_dir / "gaming.css",
        "component-tokens": themes_dir / "component-tokens.css",
    }

    # 0. Existence check
    for label, path in files.items():
        if not path.exists():
            errors.append(f"MISSING_FILE: {path}")

    if errors:
        return errors, warnings

    # 1. Parse all files into scopes
    all_scopes: dict[str, list[tuple[str, dict[str, str], list[str]]]] = {
        label: parse_css_scopes(path) for label, path in files.items()
    }

    # 2. Build the global known-names set (all declared token names)
    known_names = build_known_names(all_scopes)

    # 3. Required semantic tokens in professional.css
    prof_tokens: set[str] = set()
    for _sel, tokens, _dupes in all_scopes["professional"]:
        prof_tokens.update(tokens.keys())
    for token in REQUIRED_SEMANTIC_TOKENS:
        if token not in prof_tokens:
            errors.append(f"professional.css: MISSING_REQUIRED: {token}")

    # 3b. Required semantic tokens in ALL themes (premium, gaming)
    for theme_label in ("premium", "gaming"):
        theme_all_tokens: set[str] = set()
        for _sel, tokens, _dupes in all_scopes[theme_label]:
            theme_all_tokens.update(tokens.keys())
        for token in REQUIRED_SEMANTIC_TOKENS:
            if token not in theme_all_tokens:
                errors.append(f"{theme_label}.css: MISSING_REQUIRED_IN_THEME: {token}")

    # 4. Gaming-only extra token
    gaming_tokens: set[str] = set()
    for _sel, tokens, _dupes in all_scopes["gaming"]:
        gaming_tokens.update(tokens.keys())
    if GAMING_EXTRA_TOKEN not in gaming_tokens:
        errors.append(f"gaming.css: MISSING_GAMING_EXTRA: {GAMING_EXTRA_TOKEN}")

    # 5. Duplicate declarations within each scope
    for label, file_scopes in all_scopes.items():
        for selector, _tokens, dupes in file_scopes:
            for dup in dupes:
                errors.append(
                    f"{label}.css [{selector}]: DUPLICATE_DECLARATION: "
                    f"{dup} declared more than once in the same selector scope"
                )

    # 6. Required component tokens in :root defaults
    comp_root_tokens: set[str] = set()
    for selector, tokens, _dupes in all_scopes["component-tokens"]:
        if ":root" in selector:
            comp_root_tokens.update(tokens.keys())
    for token in REQUIRED_COMPONENT_TOKENS:
        if token not in comp_root_tokens:
            errors.append(f"component-tokens.css: MISSING_COMPONENT_TOKEN: {token}")

    # 7. Undefined var() references across all files
    for label, file_scopes in all_scopes.items():
        for selector, tokens, _dupes in file_scopes:
            ref_errors = validate_references(selector, tokens, known_names, f"{label}.css")
            errors.extend(ref_errors)

    # 8. Circular var() references within each scope
    for label, file_scopes in all_scopes.items():
        for selector, tokens, _dupes in file_scopes:
            circ_errors = detect_circular_refs(tokens, f"{label}.css", selector)
            errors.extend(circ_errors)

    # 9. Component override validation
    comp_override_errors, comp_override_warnings = validate_component_overrides(
        all_scopes["component-tokens"], known_names, "component-tokens.css"
    )
    errors.extend(comp_override_errors)
    warnings.extend(comp_override_warnings)

    # 10. Unexpected raw hex in semantic theme files
    for label in ("professional", "premium", "gaming"):
        hex_issues = get_unexpected_hex(files[label], f"{label}.css")
        for token_name, hex_val, file_lbl in hex_issues:
            msg = f"{file_lbl}: UNEXPECTED_HEX in {token_name}: {hex_val}"
            if strict:
                errors.append(msg)
            else:
                warnings.append(msg)

    # 11. Count range checks (warnings only — not a primary gate)
    prim_count = sum(len(t) for _, t, _ in all_scopes["primitives"])
    if not (155 <= prim_count <= 165):
        warnings.append(
            f"primitives.css: token count {prim_count} outside expected range 155–165"
        )

    prof_count = sum(len(t) for _, t, _ in all_scopes["professional"])
    if not (88 <= prof_count <= 100):
        warnings.append(
            f"professional.css: token count {prof_count} outside expected range 88–100"
        )

    gaming_count = sum(len(t) for _, t, _ in all_scopes["gaming"])
    if not (88 <= gaming_count <= 100):
        warnings.append(
            f"gaming.css: token count {gaming_count} outside expected range 88–100"
        )

    # 12. Spec-vs-impl value comparison (TD-11 fix-a)
    if not skip_spec_comparison:
        value_errors = _validate_spec_vs_impl(all_scopes)
        errors.extend(value_errors)

    # 13. Component token override value comparison (TD-11 fix-c)
    if not skip_spec_comparison:
        comp_val_errors = _validate_component_override_values(all_scopes)
        errors.extend(comp_val_errors)

    # 14. TSX/TS var() reference scan — production themes directory only.
    # Skipped for fixture or non-default paths to prevent scanning unrelated source trees.
    if themes_dir.resolve() == _DEFAULT_THEMES_DIR.resolve():
        tsx_errors = _validate_tsx_var_refs(themes_dir.parent, known_names)
        errors.extend(tsx_errors)

    # 15. Primitive value comparison against spec primitives.md
    if not skip_spec_comparison:
        prim_errors = _validate_primitives_vs_spec(all_scopes)
        errors.extend(prim_errors)

    # 16. Component :root default value comparison against spec component-tokens.md
    if not skip_spec_comparison:
        comp_root_errors = _validate_component_root_defaults(all_scopes)
        errors.extend(comp_root_errors)

    return errors, warnings


# ── CLI ────────────────────────────────────────────────────────────────────────


def main() -> int:
    parser = argparse.ArgumentParser(
        description="PCShop CSS Token Validator v3",
        formatter_class=argparse.RawDescriptionHelpFormatter,
    )
    parser.add_argument(
        "--strict",
        action="store_true",
        help="Promote raw-hex warnings to fatal errors",
    )
    parser.add_argument(
        "--themes-dir",
        type=Path,
        default=_DEFAULT_THEMES_DIR,
        help="Path to the themes directory (default: frontend/src/themes)",
    )
    args = parser.parse_args()

    themes_dir: Path = args.themes_dir
    strict: bool = args.strict

    errors, warnings = validate_themes_dir(themes_dir, strict=strict)

    # ── Summary ────────────────────────────────────────────────────────────────
    print("\nPCShop CSS Token Validation v3")
    print("=" * 50)
    if themes_dir != _DEFAULT_THEMES_DIR:
        print(f"  themes-dir: {themes_dir}")
    print(f"  --strict:   {strict}")

    if themes_dir.exists():
        files_info = {
            "primitives": themes_dir / "primitives.css",
            "professional": themes_dir / "professional.css",
            "premium": themes_dir / "premium.css",
            "gaming": themes_dir / "gaming.css",
            "component-tokens": themes_dir / "component-tokens.css",
        }
        for label, path in files_info.items():
            if path.exists():
                try:
                    scopes = parse_css_scopes(path)
                    count = sum(len(t) for _, t, _ in scopes)
                    print(f"  {label:20s}: {count:3d} tokens")
                except Exception:
                    print(f"  {label:20s}: (parse error)")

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
