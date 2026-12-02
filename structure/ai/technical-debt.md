# PCShop — Technical Debt Register

**Version:** 1.0 (2026-12-02)
**Phase:** 2 — AI Development Environment (Step 23)

---

## TD-01 — Exact Token Reference Validation

**Recorded:** 2026-12-02 (Phase 1 approval, acknowledged in prompt22_human_approval.md)
**Severity:** Medium
**Target:** Step 25 — Custom Design System Skill
**Status:** Open

### Description

The contrast validator (`validate_contrast.py`) uses hardcoded HEX values in `pairs.json`.
The token resolver's stale-pairs check verifies that a hex value exists among resolved tokens,
but does not guarantee it belongs to the intended semantic token.

**Example:** If `--color-text-muted` is `#5C5C5C` and `--color-text-secondary` happens to also
be `#5C5C5C`, a pair that specifies `#5C5C5C` for `--color-text-muted` would pass the stale
check even if someone accidentally changed `--color-text-muted` to `#5C5C5C` from a different
semantic role.

### Current behavior

```
pairs.json entry:
{ "fg": "#5C5C5C", "bg": "#FAFAF8", "mandatory": true, "id": "premium-text-muted-corrected-on-page" }

token_resolver.py check:
Verifies that "#5C5C5C" appears as a resolved value in the premium theme — not that it
specifically belongs to --color-text-muted.
```

### Required improvement

- Each mandatory pair should specify foreground and background by token name, not hex.
- The resolver should resolve `token_name → hex`, then validate the hex against the pair.
- Historical/pre-correction comparisons should be clearly separated from current mandatory checks.
- Mandatory checks must run by default and fail on stale or missing token references.
- Exit code must reflect whether mandatory checks passed.

### Dependencies

- Requires updating `pairs.json` schema (add `fg_token`, `bg_token` fields)
- Requires updating `token_resolver.py` validation logic
- Must not break existing ADVISORY_FAIL and IMPL_VERIFY pair records

---

## TD-02 — Component Token Validation

**Recorded:** 2026-12-02 (Phase 1 approval, acknowledged in prompt22_human_approval.md)
**Severity:** Low
**Target:** Step 25 — Custom Design System Skill
**Status:** Open

### Description

The token resolver reports `Component tokens: 0` even though approximately 10 component tokens
are defined in `structure/design/tokens/component-tokens.md` as markdown tables (not CSS blocks).

The resolver only parses CSS code blocks (````css` fences). Component tokens in table format
are not parsed.

### Current behavior

```
token_resolver.py output:
Component tokens:          0
```

Expected: `Component tokens: ~10`

### Required improvement

- Parse component token tables from `component-tokens.md`.
- Validate that all component tokens reference only defined semantic tokens (no raw hex values).
- Validate that component tokens are covered in all 3 themes if theme-specific overrides exist.
- Report exact component token inventory.

### Dependencies

- Requires parsing table-format token definitions (not just CSS blocks)
- Requires defining what "valid" means for component tokens (semantic token reference vs. raw value)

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

None yet.