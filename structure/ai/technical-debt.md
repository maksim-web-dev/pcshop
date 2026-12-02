# PCShop — Technical Debt Register

**Version:** 1.3 (2026-12-02)
**Phase:** 2 — AI Development Environment (Steps 23–28)

---

## TD-01 — Exact Token Reference Validation

**Recorded:** 2026-12-02 (Phase 1 approval, acknowledged in prompt22_human_approval.md)
**Severity:** Medium
**Target:** Step 25 — Custom Design System Skill
**Status:** ✅ **RESOLVED** — 2026-12-02 (Step 25)

### Description

Previously: the token resolver's stale-pairs check verified only that a hex value existed
anywhere among resolved tokens — not that it belonged to the specific intended semantic token.

### Changes Made (Step 25)

**`pairs.json`:**
- Added `fg_token` and `bg_token` fields to all 65 mandatory pairs.
- Non-mandatory and IMPL_VERIFY pairs left unchanged.

**`token_resolver.py`:**
- Added `validate_pairs_by_token_name()` function (replaces hex-existence approach).
  - Resolves each fg_token / bg_token by name in the pair's theme.
  - Compares resolved hex to stored pair hex.
  - Reports STALE_FG / STALE_BG / MISSING_TOKEN as fatal errors.
  - Reports NO_TOKEN_REF as warning for mandatory pairs without token refs.
- Runs by default on every invocation (not behind `--check-stale` flag).
- Fatal categories extended: STALE_FG, STALE_BG, MISSING_TOKEN.
- Old `check_stale_pairs()` retained for reference with deprecation note.
- Removed `--check-stale` CLI flag (validation is now unconditional).

### Validation Result (Step 25)

```
[PAIR VALIDATION] All mandatory pair tokens resolve correctly.
[VALIDATION SUMMARY] Total issues: 0, Fatal: 0, Warnings: 0
Result: PASS — Exit 0
```

### Additional Improvements (Step 26)

**`validate_contrast.py`:**
- Now imports `token_resolver.py` at startup.
- Mandatory pairs with `fg_token`/`bg_token`: contrast calculated from **resolved token values** (not stored hex).
- Stored `fg`/`bg` hex in pairs.json is a staleness snapshot for token_resolver.py only.
- New status: `TOKEN_ERROR` (fatal) — mandatory token not resolved.
- `has_mandatory_failure` now includes `TOKEN_ERROR` in addition to `FAIL`.
- Non-mandatory (advisory/historical) pairs continue to use stored hex values.
- Running the validator directly (`python3 validate_contrast.py`) cannot silently validate stale values.

**Step 26 validation output:**
```
PASS: 67 | FAIL: 0 | TOKEN_ERROR: 0 | ADVISORY_FAIL: 13 | IMPL_VERIFY: 7
EXIT 0: No mandatory solid-color failures.
```

### Acceptance Criteria

✅ Mandatory pairs checked by token name, not hex existence  
✅ STALE_FG / STALE_BG / MISSING_TOKEN are fatal (exit 1) in token_resolver.py  
✅ TOKEN_ERROR is fatal (exit 1) in validate_contrast.py  
✅ Contrast calculated from resolved token values for mandatory pairs (Step 26)  
✅ Stored hex not used for mandatory pair contrast calculation (Step 26)  
✅ Checks run by default  
✅ Exit code reflects mandatory check result  
✅ ADVISORY_FAIL and IMPL_VERIFY pairs unaffected  
✅ 25 automated tests cover all error categories (19 from Step 25 + 6 CLI from Step 26)  

---

## TD-02 — Component Token Validation

**Recorded:** 2026-12-02 (Phase 1 approval, acknowledged in prompt22_human_approval.md)
**Severity:** Low
**Target:** Step 25 — Custom Design System Skill
**Status:** ⚠️ **PARTIAL** — Core validation implemented (Steps 25–26); catalog reference check not implemented (documented limitation)

### Description

Previously: the resolver reported `Component tokens: 0` because the component token defaults were
only in markdown tables, not in a parseable CSS block.

### Changes Made (Step 25)

**`component-tokens.md`:**
- Added a "Canonical Defaults" section with a `:root {}` CSS block containing all 11 default component token values.
- The existing `[data-theme="..."]` per-section override blocks are preserved as documentation.
- Added `--product-card-min-height` to the validation table (was missing despite being defined in section 3).

**Root cause:** The parser only matches `--token: value;` lines. The `[data-theme="..."] { }` inline format was not parseable. The `:root {}` block uses the standard multi-line format.

### Validation Result (Step 25)

```
token_resolver.py output:
Component tokens:          11
```

11 component tokens: `--header-height-mobile`, `--header-height-desktop`,
`--hero-min-height-desktop`, `--hero-min-height-mobile`, `--product-card-image-aspect`,
`--product-card-min-height`, `--filter-panel-width`, `--gallery-image-aspect`,
`--gallery-thumbnail-size`, `--dialog-max-width`, `--drawer-max-width-tablet`

### Additional Improvements (Step 26)

**`token_resolver.py`:**
- Added `extract_component_theme_overrides()` — parses inline `[data-theme="X"] {}` override blocks.
- Added `validate_component_tokens()` — validates defaults, theme overrides, and rejected token list.
- Now reports 9 theme-specific overrides across 3 themes (Header height, Hero height, Filter width).
- `main()` outputs `[COMPONENT TOKEN VALIDATION]` section with override table.

**Step 26 validation output:**
```
[COMPONENT TOKEN VALIDATION] All component token defaults valid.
  Theme overrides detected:
    [gaming]       --filter-panel-width: 260px
    [gaming]       --header-height-desktop: 64px
    [gaming]       --hero-min-height-desktop: 580px
    [premium]      --filter-panel-width: 240px
    [premium]      --header-height-desktop: 72px
    [premium]      --hero-min-height-desktop: 520px
    [professional] --filter-panel-width: 280px
    [professional] --header-height-desktop: 64px
    [professional] --hero-min-height-desktop: 420px
```

### Remaining Limitation

Required component token references in component catalog specs (verifying that component spec files use the correct component token names) cannot be validated without loading and parsing all catalog markdown files. This requires an architectural change and is documented as a known limitation in `structure/ai/skills/react-component.md`.

Responsive component token overrides (`@media` query blocks) are not defined in component-tokens.md. This is N/A for the current spec and documented in test_cli_06.

### Acceptance Criteria

✅ Token resolver reports 11 component tokens (was 0)  
✅ All 11 expected tokens found in the `:root {}` block  
✅ Validation table in component-tokens.md now has 11 entries  
✅ Existing approved values preserved unchanged  
✅ Test case 09 (test_validation.py) verifies exactly 11 tokens  
✅ Theme-specific overrides now detected and reported (Step 26)  
✅ validate_component_tokens() checks for rejected tokens  
❌ Required component token refs in catalog specs: NOT IMPLEMENTED — deferred (see below)

### Remaining Deferred Item

Verifying that component catalog spec files reference the correct component token names requires parsing all catalog markdown files. This would require an architectural change to the validator and is documented as a known limitation. The gap is tracked here until implemented.

**Deferred to:** Phase 3 or later, when component implementation begins.
**Risk:** Low — component token defaults are validated; the gap is cross-reference completeness, not token value correctness.

---

## TD-03 — Browser-Dependent Design Checks

**Recorded:** 2026-12-02 (prompt22 validation — 7 IMPL_VERIFY pairs)
**Severity:** Low (design risk), blocked on browser environment
**Target:** Phase 3–6 (Playwright verification)
**Status:** Open — blocked until frontend is implemented

### Description

Seven contrast and visual checks in `pairs.json` are marked `IMPL_VERIFY` because they require
a running browser environment to verify. Static analysis of hex values cannot assess them.

| Check ID | Description | Theme |
|----------|-------------|-------|
| gaming-cta-gradient-mid | CTA gradient text legibility at gradient midpoint | Gaming |
| premium-card-shadow-boundary | Card shadow provides sufficient boundary on white bg | Premium |
| professional-card-shadow-boundary | Card shadow provides sufficient boundary on white bg | Professional |
| gaming-footer-gradient | Footer gradient overlay text legibility | Gaming |
| focus-ring-geometry | 2px ring + 2px offset WCAG 2.4.11 compliance | All themes |
| hero-banner-overlay | Hero text over rgba overlay over image | All themes |
| gaming-search-overlay | SearchOverlay text over dark bg overlay | Gaming |

### Required verification

Each item requires Playwright screenshot capture in a running browser + color sampling or
axe-core evaluation. See `structure/design/tokens/contrast-validation.md` for details.

**Do not mark these as passed until browser verification is complete.**

---

## TD-04 — Playwright MCP Browser Launch Unverified

**Recorded:** 2026-12-02 (Phase 1 deferred item)
**Severity:** Medium (blocks visual review workflow)
**Target:** Step 29 — Playwright MCP Validation
**Status:** ✅ **RESOLVED (PARTIAL)** — 2026-12-02 (Step 29) for main session; subagent MCP access remains blocked (new TD-04b)

### Resolution (Step 29)

Main-session MCP browser execution confirmed:
- Browser: Firefox 159.0 (playwright firefox v1578)
- Package: `@playwright/mcp@0.0.86`, playwright-core 1.66.0-alpha-2026-11-18
- Fixture: http://127.0.0.1:18765/ (plain HTML smoke-test)
- Tools verified: `browser_navigate`, `browser_snapshot`, `browser_take_screenshot`, `browser_resize`, `browser_click`, `browser_type`, `browser_console_messages`, `browser_close`
- Screenshots captured: 5 PNG files at 3 viewports (see `structure/ai/mcp/smoke-test/screenshots/`)
- 0 browser console errors

### Remaining Limitation (TD-04b)

The `visual-reviewer` subagent cannot access Playwright MCP browser tools. The main session's permission allowlist does NOT propagate to subagents. Required fix: add `mcp__playwright__browser_*` entries to `.claude/settings.local.json` for subagent use. See `structure/ai/mcp/smoke-test/tool-evidence.md §Subagent MCP Access`.

### Configuration Change (Step 29)

`.mcp.json` updated: `@latest` → `@0.0.86` (pinned), `--headless` added. Firefox updated from v1572 to v1578 (required by bundled playwright-core 1.66). Session restart required for headless flag to take effect.

---

## TD-05 — Currency Convention D8 Unresolved

**Recorded:** 2026-11-26 (design decisions), acknowledged in Phase 1 final approval
**Severity:** Medium (affects all price displays)
**Target:** Phase 3 (Frontend Foundation) or Phase 4 (Components)
**Status:** Open — acknowledged, action deferred to implementation

### Description

The currency format for displaying prices has not been confirmed. The backend stores prices as
`Decimal(10,2)` (e.g., `"1799.00"` as a string in JSON). The design mockups show `$1,799` but
this format may not be correct for the target locale.

### Questions to resolve

1. What locale is the target? (USD? UAH? Generic?)
2. Should the currency symbol be shown at all?
3. What is the thousands separator? (`,` for USD, `.` for European locales, ` ` for others)
4. Should decimals be shown? (`.00` or hidden when zero?)

### Proposed resolution

Use `Intl.NumberFormat` at implementation time. Confirm locale and format with the project owner
before implementing `ProductPrice` component. Record the decision in `structure/progress.md`.

### Dependencies

- None (can be resolved independently of other tasks)
- Must be resolved before implementing `ProductPrice` component in Phase 4

---

## Resolved Items

| ID | Description | Resolved in | Date |
|----|-------------|-------------|------|
| TD-01 | Exact token reference validation — mandatory pair validation by token name; contrast resolved from tokens (Step 26) | Steps 25–26 | 2026-12-02 |
| TD-04 (main session) | Playwright MCP browser launch — navigation, snapshot, screenshot, resize, interaction all verified | Step 29 | 2026-12-02 |

## Open Post-Step-29 Items

| ID | Description | Severity | Target |
|----|-------------|----------|--------|
| TD-04b | Subagent Playwright MCP access — permission entries not propagated to subagent context; `visual-reviewer` blocked | Medium | Step 30 or Phase 3 |
| TD-02 | Component token reference validation in catalog specs (catalog cross-reference unimplemented) | Low | Phase 3+ |
| TD-03 | 7 IMPL_VERIFY browser-dependent contrast pairs | Low | Phase 3–6 |
| TD-05 | Currency convention D8 unresolved | Medium | Phase 3 |