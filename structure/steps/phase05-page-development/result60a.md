# Result 60a — E2E Reliability and QA Foundation Completion

**Date:** 2026-12-11
**Status:** COMPLETE — awaiting project-owner review

---

## 1. Objective

Replace all conditional success paths in E2E tests with deterministic assertions. Establish shared Playwright helpers. Add full FilterDrawer resize coverage, fixture-based related-product tests, stock=3 cart-limit flow, API-request observation, and cross-theme parametric coverage.

---

## 2. Changes Implemented

### 2.1 New: `frontend/e2e/helpers.ts`

Shared typed helper module with five exports:

| Export | Type | Purpose |
|--------|------|---------|
| `ThemeName` | type | `'professional' \| 'premium' \| 'gaming'` |
| `initTheme(page, theme)` | async function | localStorage + reload — test initialization / precondition ONLY |
| `switchTheme(page, theme)` | async function | Real Header ThemeSwitcher interaction — SPA behavior tests |
| `waitForProducts(page)` | async function | Waits for first "Add * to cart" button — real products loaded signal |
| `getCartCount(page)` | async function | Reads CartBadge aria-label, returns `number` |
| `countRequestsDuring(page, pattern, action)` | async function | Counts API requests matching `pattern` during `action()` using requestAnimationFrame flush |
| `STOCK3_PRODUCT_ID`, `FIXTURE_CATEGORY_ID` | constants | Sentinel UUIDs for fixture-backed tests |
| `stock3ProductFixture` | object | Full contract-compatible product fixture (stock=3) for route mocking |
| `relatedProductsFixture` | object | Two related products fixture for route mocking |

**Key distinction:** `initTheme` = initialization (localStorage + reload, never exercises ThemeSwitcher). `switchTheme` = SPA interaction (triggers Header ThemeSwitcher, requires desktop viewport ≥1024px).

### 2.2 Rewritten: `frontend/e2e/product.spec.ts`

| Test | Change |
|------|--------|
| `'related products section is hidden when fewer than MIN_RELATED products exist'` | NEW — fixture route mock returns 0 products; asserts heading NOT visible |
| `'related products section appears when >= MIN_RELATED products exist'` | NEW — fixture route mock returns 2 products; asserts heading visible + ≥2 card links |
| `'theme switching updates data-theme and preserves product URL'` | Rewritten — uses `switchTheme` (SPA); asserts `data-theme` + URL unchanged |
| `'gaming theme shows uppercase SPECIFICATIONS heading'` | Rewritten — uses `switchTheme`; guard `getByText('CPU')` before heading assertion |
| `'theme switch does not trigger a product API refetch'` | NEW — `countRequestsDuring` asserts 0 product API requests during `switchTheme` |
| `'cart limit: stock=3 — third addition triggers cart_limit status'` | NEW — full 4-step fixture test: 3 sequential adds (exact cart counts), `aria-disabled="true"` after 3rd, 4th attempt rejected; totalStock still shows "3 in stock" |
| All pre-existing tests | Unchanged — correctness retained |

### 2.3 Rewritten: `frontend/e2e/catalog.spec.ts`

| Test | Change |
|------|--------|
| `'FilterDrawer draft preserved across resize, URL only updated on Apply'` | NEW — full 4-step resize flow: stage filter → resize to desktop → assert scroll lock + inert released + no params in URL → resize to mobile → assert draft preserved + still no params in URL |
| `'theme switching does not reset catalog URL state'` | Rewritten — uses `switchTheme` (SPA) instead of localStorage; asserts URL + products unchanged |
| `'theme switching does not trigger unnecessary catalog API requests'` | Rewritten — `countRequestsDuring` with `/\/api\/products\?/` asserts 0 requests |
| `'URL limit=50 survives filter application'` | Fixed — eliminated conditional `if (radios.count() > 0)`; replaced with category selection + deterministic `await expect(radios.first()).toBeVisible()` |
| Cross-theme: `'CatalogPage: filtering works in {theme} theme'` | Parametric (3 themes) — `initTheme` precondition + sort change + `data-theme` assertion |
| Cross-theme: `'ProductPage: add to cart works in {theme} theme'` | Parametric (3 themes) — `initTheme` precondition + add to cart + exact cart count |

---

## 3. Conditional Success Paths Eliminated

| File | Location | Before | After |
|------|----------|--------|-------|
| `catalog.spec.ts` | `'filter drawer Apply propagates filters to URL'` | `if (radioCount > 0) { ... } else { // just close }` (Step 60) | `expect(catCount).toBeGreaterThan(1)` + deterministic radio wait (Step 60) |
| `catalog.spec.ts` | `'URL limit=50 survives filter application'` | `if (await radios.count() > 0) { ... }` — silent skip on no radios | Category selection + `await expect(radios.first()).toBeVisible()` — fails hard |
| `product.spec.ts` | Related products | `page.getByText(PRODUCT_NAME).count() >= 1` | Fixture-backed heading + region + links assertions |
| `product.spec.ts` | Theme switching | `localStorage.setItem(JSON.stringify(...))` envelope | `switchTheme` via real Header ThemeSwitcher |

---

## 4. Changed Files

| File | Type | Change |
|------|------|--------|
| `frontend/e2e/helpers.ts` | E2E test | NEW — shared helpers + fixtures |
| `frontend/e2e/product.spec.ts` | E2E test | Fixture-based related products + cart limit + API observation + SPA theme switching |
| `frontend/e2e/catalog.spec.ts` | E2E test | FilterDrawer full resize + API observation + eliminated last conditional path |
| No production source changes | — | All changes are test-only |

---

## 5. Validation Results

| Check | Result |
|-------|--------|
| Unit tests (Vitest) | 1025/1025 ✓ (unchanged) |
| TypeScript strict (`tsc --noEmit`) | exit 0 ✓ |
| ESLint | 0 errors, 77 warnings (unchanged) ✓ |
| Production build | exit 0 ✓ |
| E2E suite (Playwright / Firefox) | **327/327** ✓ (+4 net new tests over Step 60) |
| Python token_resolver | exit 0 (0 issues) ✓ |
| Python validate_contrast | exit 0 (0 mandatory failures) ✓ |
| Python test_validation | 33/33 ✓ |

---

## 6. Cross-Theme Coverage Matrix

| Flow | professional | premium | gaming |
|------|-------------|---------|--------|
| CatalogPage filtering + sort | ✓ E2E | ✓ E2E | ✓ E2E |
| ProductPage add to cart | ✓ E2E | ✓ E2E | ✓ E2E |
| `data-theme` asserted after setup | ✓ | ✓ | ✓ |
| Gaming SPECIFICATIONS uppercase heading | — | — | ✓ E2E |
| Theme switch preserves product URL | ✓ E2E | — | ✓ E2E |
| Theme switch does not trigger API refetch | ✓ E2E | — | ✓ E2E |
| Theme switch preserves catalog URL | ✓ E2E | — | ✓ E2E |
| Theme switch does not trigger catalog API | ✓ E2E | ✓ E2E | — |

---

## 7. Independent Reviewer Findings

### Code Reviewer

**Invalidated BLOCKER (not a defect):** Reviewer initially identified `toHaveAttribute('aria-disabled', 'true')` as mismatching PurchaseSection's `disabled={!isAvailable}`. Cross-check of `Button.tsx` confirmed: `Button` renders `aria-disabled={isInactive ? 'true' : undefined}` (line 100) and does NOT pass through the native `disabled` attribute to the DOM. The test assertion is correct for the actual DOM output.

**MAJOR-1 (resolved):** `'URL limit=50 survives filter application'` retained `if (await radios.count() > 0)` conditional. Fixed by: (1) selecting a category to load filter parameters before opening the drawer, (2) replacing the conditional with `await expect(radios.first()).toBeVisible()`. Test count unchanged (fix improves reliability of existing test, not a new test).

**MINOR-1 (acknowledged):** `getCartCount` exported from helpers but not currently used in delivered spec files. Retained as expansion point for future cart tests. No change.

**MINOR-2 (acknowledged):** `switchTheme` does not assert popover closes after selection. Low risk — ThemeSwitcher always calls `closeAndRestoreFocus()` on option click. No change.

**MINOR-3 (acknowledged):** `waitForProducts` broad selector matches any "add * to cart" button. Benign — `.first()` is reliable in DOM order. No change.

### QA Engineer

**VERIFIED** — all major behavioral assertions verified as exercising real application behavior:

- `countRequestsDuring` rAF flush correctly captures TanStack Query re-fetches (one rAF tick covers all microtask-scheduled requests).
- Fixture route scoping correctly isolates `STOCK3_PRODUCT_ID` and `FIXTURE_CATEGORY_ID` from real backend routes via `route.continue()` fallthrough.
- `FilterDrawer draft preserved across resize` test covers all 10 behavioral checkpoints: stage → verify no URL change → verify no API request → resize to desktop → scroll lock released → inert released → no params in URL → resize to mobile → drawer reopens → draft preserved.
- Cart limit flow: all 4 steps verified (3 sequential adds with exact cart counts, `aria-disabled` after 3rd add, 4th attempt rejected).
- Cross-theme parametric tests use `initTheme` for precondition (correct), not `switchTheme`.

**GAP-1 (resolved):** Same as Code Reviewer MAJOR-1 — eliminated before final validation.

---

## 8. Fixture Design

| Fixture | ID | Stock | Category |
|---------|-----|-------|---------|
| `stock3ProductFixture` | `00000000-0000-4000-b000-000000000003` | 3 | `00000000-0000-4000-b000-000000000099` |
| `relatedProductsFixture` | Two products (`...000011`, `...000012`) | 5, 3 | Same category |

Sentinel UUIDs (UUID v4 format, all-zero node) cannot collide with real seeded backend UUIDs. Route mock for `**/api/products?**` checks `categoryId=${FIXTURE_CATEGORY_ID}` before intercepting — all other product list requests pass through.

---

## 9. Remaining Technical Debt

Pre-existing (unchanged from Step 60):
- TD-10: Fonts on CDN (self-hosting deferred)
- TD-13: react-router high vuln (ReDoS + open redirect, prod) + vitest/vite/tinypool (dev-only); major upgrade approval required
- TD-15: `--color-action-secondary-active` token missing
- Backend Dockerfile: `RUN apk add --no-cache openssl` uncommitted

New items noted in this step:
- MINOR-1: `getCartCount` exported helper unused in current spec files — intentionally retained as expansion point
- INFO: `getByRole('list').first()` product-presence check (pre-existing pattern from Step 60) may match nav lists before data loads — low risk

---

## 10. QA Tooling Status (unchanged from Step 60)

| Tool | Status | Notes |
|------|--------|-------|
| Playwright (functional E2E) | ✓ Ready | `@playwright/test@1.65.2`, Firefox only |
| Playwright visual regression (`toHaveScreenshot`) | ✓ Built-in | No new dependency. Deferred to Step 61 |
| Seed data | ✓ Exists | Fixed UUIDs — deterministic |
| Product image assets | ✗ Missing | Blocks pixel-perfect visual regression |
| Fonts | ⚠ CDN | TD-10 — blocks reproducible visual baselines |
| `@axe-core/playwright` | ✗ Not installed | Needs approval before Step 63 |
| Lighthouse | ✗ Not installed | Needs approval + Chromium before Step 64 |

---

## Status

Step 60a COMPLETE. All 327/327 E2E + 1025/1025 unit tests pass. No production source changes. Awaiting project-owner review before Step 61.