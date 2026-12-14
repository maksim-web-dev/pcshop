# PCShop — Technical Debt Register

**Version:** 1.4 (2026-12-02)
**Phase:** 2 — AI Development Environment (Steps 23–30)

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
| focus-ring-geometry | 2px ring + 2px offset WCAG 2.4.13 (Focus Appearance, AAA) geometry verification | All themes |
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

### TD-04b Resolution (Step 30 pre-task, 2026-12-02)

Controlled foreground subagent verification confirmed both Bash and MCP browser tools are auto-approved:

- `design-system-architect` (foreground): `python3 token_resolver.py`, `validate_contrast.py`, `test_validation.py -q` — all auto-approved, exit 0
- `visual-reviewer` (foreground): `browser_navigate`, `browser_snapshot`, `browser_take_screenshot`, `browser_close` — all auto-approved; screenshot written to `structure/ai/mcp/smoke-test/screenshots/td04b-verification.png` (44 KB, confirmed on disk)

**Root cause of Step 29 blocking:** In Step 29, subagents were invoked without explicit allow entries present in `settings.local.json`. The fix (adding explicit `mcp__playwright__browser_*` and specific Bash command entries) was applied to `settings.local.json`. Foreground subagents DO inherit these explicit allow entries.

**Important distinction — foreground vs background:**
- Foreground subagents: explicit `settings.local.json` allow entries ARE applied → auto-approved
- Background subagents (`run_in_background: true`): permission propagation untested; use foreground for interactive workflows

**Status: ✅ RESOLVED** for foreground subagent workflows (primary use case).

### Configuration Change (Step 29)

`.mcp.json` updated: `@latest` → `@0.0.86` (pinned), `--headless` added. Firefox updated from v1572 to v1578 (required by bundled playwright-core 1.66). Session restart required for headless flag to take effect.

---

## TD-05 — Currency Convention D8

**Recorded:** 2026-11-26 (design decisions), acknowledged in Phase 1 final approval
**Severity:** Medium (affects all price displays)
**Target:** Phase 4 — ProductPrice component implementation
**Status:** ✅ **FULLY RESOLVED** — 2026-12-09 (Step 45)

### Decision (D8 — approved 2026-12-08)

- Currency: USD
- Locale: en-US
- Symbol: `$`
- Exactly 2 fractional digits
- Thousands separator: comma (`,`)
- Decimal separator: period (`.`)
- Use `Intl.NumberFormat`
- Identical formatting across all three themes
- Backend `Decimal(10,2)` string values remain unchanged
- Currency conversion is out of scope
- Example: `"1799.00"` → `"$1,799.00"`

### Implementation (Step 45 — 2026-12-09)

`frontend/src/utils/formatPrice.ts` — shared utility, `formatPrice(price: string | number): string`:
- Module-level `Intl.NumberFormat` instance (en-US, USD, 2 decimal places) — avoids per-call construction
- Accepts `string | number` to handle backend `Decimal` string boundary
- Returns `'—'` for non-finite values (NaN, Infinity)
- 7/7 unit tests pass

`frontend/src/components/domain/ProductPrice.tsx` — component that consumes `formatPrice`.

---

## Resolved Items

| ID | Description | Resolved in | Date |
|----|-------------|-------------|------|
| TD-01 | Exact token reference validation — mandatory pair validation by token name; contrast resolved from tokens (Step 26) | Steps 25–26 | 2026-12-02 |
| TD-04 (main session) | Playwright MCP browser launch — navigation, snapshot, screenshot, resize, interaction all verified | Step 29 | 2026-12-02 |
| TD-04b | Subagent MCP + Bash permission isolation — foreground subagent execution confirmed auto-approved; screenshot written to disk | Step 30 pre-task | 2026-12-02 |
| TD-05 | Currency format D8 — USD/en-US/$/{2 decimals}/comma thousands — Intl.NumberFormat — "1799.00"→"$1,799.00". Decision approved Step 37; `formatPrice` utility + ProductPrice implemented Step 45. | Steps 37+45 | 2026-12-09 |
| N-03 | SpecBadge absent on ProductCard (catalog/homepage) — `GET /api/products` excluded `parameters[]`. Resolved Step 66: repository `findMany()` now includes parameters with single-query JOIN strategy (no N+1). Frontend `ProductCardData` extended; SpecBadge integrated into ProductCard with theme-aware filtering. | Step 66 | 2026-12-13 |
| TD-17 | Backend test multi-file prom-client registry conflict — `singleFork: true` + per-file `beforeAll` calling `buildServer()` → `fastify-metrics` registered default metrics multiple times → Registry.registerMetric throw. Fixed: `register.clear()` in `setup.ts` before each `buildServer()`; `{ level: 'query', emit: 'event' }` added to PrismaClient log config. 27/27 backend tests pass across all 3 files simultaneously. | Step 68 | 2026-12-13 |
| TD-16 | Hero/category image assets — 8 WebP assets integrated. HERO_CONFIGS wired per theme. CATEGORY_IMAGES slug→path map (keyboard/laptop/monitor/mouse/pc). CLS prevention via width/height. loading="lazy". onError fallback. 9 visual candidates updated. | Step 67b | 2026-12-14 |
| TD-03 | IMPL_VERIFY contrast pairs — 4/7 PASS by browser evidence (Step 68); 3/7 N/A (Step 67b): overlay pairs not applicable — HeroBanner uses side-by-side layout, no rgba overlay in production. N/A confirmed by independent visual-reviewer agent (Step 69). | Steps 68+67b+69 | 2026-12-14 |
| TD-06 | CatalogPage Gaming column count — owner decision 2026-12-14: three-column desktop catalog (`grid-cols-3` at ≥1280px) is canonical. responsive-design.md §4 confirmed. | Step 69a | 2026-12-14 |
| TD-14 | backend/Dockerfile openssl — `RUN apk add --no-cache openssl` was already present at line 3. Owner verified — not an open item. | Step 69a | 2026-12-14 |
| Visual spec repro | Product page visual capture race condition — `waitForContent` only awaited heading; related products load in separate async TanStack Query → dimension diff between runs. Fix: `waitForLoadState('networkidle')` added in `visual.spec.ts`. Reproducibility: 36/36 IDENTICAL after fix. | Step 69 | 2026-12-14 |

## Open Items

| ID | Description | Severity | Target |
|----|-------------|----------|--------|
| TD-02 | Component token reference validation in catalog specs (catalog cross-reference unimplemented) | Low | Phase 3+ |
| TD-03 | ✅ **FULLY RESOLVED** (Step 67b) — 7 IMPL_VERIFY pairs resolved: 4 PASS by browser evidence (Step 68): `impl-gaming-cta-gradient`, `impl-shadow-boundary-premium`, `impl-shadow-boundary-professional`, `impl-focus-geometry-all`. 3 N/A (Step 67b): `impl-transparent-overlay-premium`, `impl-transparent-overlay-gaming`, `impl-text-over-hero-image` — HeroBanner uses side-by-side layout (text left, image right), not text-over-image; no rgba overlay in production. All 7 non-mandatory. | ✅ RESOLVED | — |
| TD-06 | ✅ **RESOLVED** (Step 69a) — Gaming desktop catalog retains three columns (`grid-cols-3` at ≥1280px). Owner decision: responsive-design.md §4 three-column baseline confirmed canonical; catalog.md §9 reference to 4 columns superseded by owner decision 2026-12-14. | ✅ RESOLVED | — |
| TD-07 | CatalogPage BLOCKER-2: FilterSection `selected: string[]` (catalog spec) vs `string | null` (page behavioral spec — radio semantics) | Medium | ✅ RESOLVED Step 48 — `selected: string \| null` (backend single-value constraint) |
| TD-08 | CatalogPage OPEN-6: 8 FilterChip token conflicts; Professional may need new semantic token `--color-bg-action-tint` | Medium | ✅ RESOLVED Step 48 — `--color-bg-secondary` used (component spec Priority 2) |
| TD-09 | CatalogPage VR-3: Professional sidebar width conflict (260px in approved-design-guidance vs 280px in component spec) | Low | ✅ RESOLVED Step 49 — 280px wins (component spec Priority 2) |
| TD-10 | Self-hosted fonts deferred: Inter, DM Sans, Playfair Display, Rajdhani still served from Google Fonts CDN. Firefox reports 49 glyph-bbox warnings for Rajdhani woff2 (upstream file issue). Remove CDN dependency and correct Rajdhani before production. | Low | Phase 3+ (before production deploy) |
| TD-13 | Dependency vulnerabilities (corrected audit 2026-12-08): Production (--omit=dev) — react-router high (ReDoS GHSA-x8j4-g9rr-8j87 + open redirects ≤7.18.3), react-router-dom moderate. Dev-only — vitest critical (GHSA-5xrq-8626-4rwp, file read/exec), tinypool critical (GHSA-5gmw-xhrv-c9v3, prototype pollution RCE), vite high, @vitest/mocker moderate. Fixes: react-router-dom ≥7.18.3 (breaking — v7 migration), vitest ≥3.2.6 (breaking). Requires project owner approval. | High (dev: Critical) | Requires owner approval |
| TD-14 | ✅ **VERIFIED CLOSED** (Step 69a) — `RUN apk add --no-cache openssl` confirmed present at line 3 of `backend/Dockerfile` in source. Owner verified — was never an open item. | ✅ CLOSED | — |
| TD-17 | ✅ RESOLVED Step 68 — `register.clear()` before each `buildServer()` in `tests/helpers/setup.ts`; `{ level: 'query', emit: 'event' }` added to PrismaClient log config. 27/27 tests pass simultaneously across all 3 files. | Low | — |
| TD-15 | Missing token `--color-action-secondary-active` for IconButton ghost variant active state. Ghost active currently uses `--color-bg-secondary` (surface token). Professional/Premium: visually acceptable (light grey press). Gaming: may need explicit purple-tinted surface. Requires design decision before active-state visual polish pass. | Low | Before IconButton visual polish / Phase 5 |
| TD-16 | ✅ **RESOLVED** (Step 67b) — All 8 WebP assets integrated: 3 hero images (1200×720/780/870) + 5 category images (800×450). `HERO_CONFIGS` wired per theme. `CATEGORY_IMAGES` slug→path map covers all 5 backend slugs. `width`/`height` CLS prevention. `loading="lazy"` on categories. `onError` letter fallback. 9 updated visual candidates captured. | ✅ RESOLVED | — |
| TD-12 | Step 34 corrections applied in Step 35 (not in Step 34 itself): `normalizeProductFilters` (cache identity), `isValidUuid` (UUID guard), `buildBaseUrl` (double `/api`), limit set `{10,20,50,100}`. All corrected in Step 35. Historical result34.md documents the original implementation without these corrections. | Low | ✅ RESOLVED Step 35 |