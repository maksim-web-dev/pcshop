# PCShop — Technical Debt Register

**Version:** 1.1 (2026-12-02)
**Phase:** 2 — AI Development Environment (Steps 23–25)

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

### Acceptance Criteria

✅ Mandatory pairs checked by token name, not hex existence  
✅ STALE_FG / STALE_BG / MISSING_TOKEN are fatal (exit 1)  
✅ Checks run by default  
✅ Exit code reflects mandatory check result  
✅ ADVISORY_FAIL and IMPL_VERIFY pairs unaffected  
✅ 19 automated tests cover all error categories  

---

## TD-02 — Component Token Validation

**Recorded:** 2026-12-02 (Phase 1 approval, acknowledged in prompt22_human_approval.md)
**Severity:** Low
**Target:** Step 25 — Custom Design System Skill
**Status:** ✅ **RESOLVED** — 2026-12-02 (Step 25)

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

### Acceptance Criteria

✅ Token resolver reports 11 component tokens (was 0)  
✅ All 11 expected tokens found in the `:root {}` block  
✅ Validation table in component-tokens.md now has 11 entries  
✅ Existing approved values preserved unchanged  
✅ Test case 09 (test_validation.py) verifies exactly 11 tokens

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
**Status:** Open

### Description

The Playwright MCP server is configured in `.mcp.json` with `--browser firefox` and the
browser binary exists at `~/.cache/ms-playwright/firefox-1572`. The server is enabled in
`.claude/settings.local.json`. However, no actual browser launch has been executed and verified
in a Claude Code session.

The existing screenshot capture script (`structure/steps/phase01-specification-ai-design/capture_screenshots.js`)
was run with Node.js directly, not via the Playwright MCP tool calls.

### Required verification (Step 29)

- Launch a Claude Code session that uses `mcp__playwright__browser_navigate`
- Navigate to a known URL (e.g., the running frontend dev server or a static page)
- Capture a screenshot via `mcp__playwright__browser_take_screenshot`
- Confirm the tool call succeeds and returns a valid screenshot
- Record the result in `structure/steps/phase02-ai_development_environment/result29.md`

### Dependencies

- Running frontend or any accessible web page
- Active Claude Code session with Playwright MCP enabled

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
| TD-01 | Exact token reference validation — mandatory pair validation by token name | Step 25 | 2026-12-02 |
| TD-02 | Component token validation — 11 tokens now detected (was 0) | Step 25 | 2026-12-02 |