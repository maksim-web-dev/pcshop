# Result 61 — Visual Regression Infrastructure

**Date:** 2026-12-11
**Status:** COMPLETE — awaiting project-owner review

---

## 1. Objective

Establish deterministic, reproducible Playwright visual regression infrastructure for PCShop. Generate 36 screenshot candidates covering 3 themes × 4 pages × 3 viewports. Harden E2E reliability gate with 3 new tests and targeted assertion strengthening.

---

## 2. Changes Implemented

### 2.1 E2E Reliability Gate — New Tests

**`frontend/e2e/product.spec.ts`**

| Change | Detail |
|--------|--------|
| `networkidle` wait in negative related-products test | Prevents flaky pass when API response arrives after assertion |
| QuantitySelector `aria-valuemax` assertions in cart-limit test | Added `aria-valuemax` checks after each add: 3→2→1→hidden at cart_limit |
| **New test:** `'add to cart then switch theme preserves exact cart count and product URL'` | Adds 1 item → asserts `Cart, 1 item` → `switchTheme('gaming')` → asserts `data-theme=gaming`, URL contains `VALID_PRODUCT_ID`, cart still 1 |

**`frontend/e2e/catalog.spec.ts`**

| Change | Detail |
|--------|--------|
| **New test:** `'filter drawer Cancel discards a modified draft'` | Stages radio selection → Cancel → dialog closed + no `params.*` URL → reopens → same radio NOT checked |
| **New test:** `'filter drawer Escape key discards a modified draft'` | Same flow with Escape key instead of Cancel button |
| MINOR-6 strengthening (applied from Code Reviewer) | Both Cancel/Escape tests now capture `radioValue` before staging click; after reopen, `radioValueAfter` is compared to `radioValue` to confirm same radio was targeted, then asserted NOT checked |

**`frontend/e2e/helpers.ts`**

- JSDoc for `countRequestsDuring` corrected: "two requestAnimationFrames plus a microtask" (was "one requestAnimationFrame")

**Net E2E change:** 327 → 330 (+3 new tests)

---

### 2.2 Visual Regression Configuration

**`frontend/playwright.config.ts`** — added `testIgnore: ['**/visual/**']`

Prevents `e2e/visual/visual.spec.ts` (36 visual tests) from running in the functional suite where no baselines exist.

**`frontend/playwright.visual.config.ts`** — NEW

Separate configuration for visual regression:

```
testDir:          ./e2e/visual
snapshotDir:      ./e2e/visual/__screenshots__
snapshotPathTemplate: {snapshotDir}/{arg}{ext}
fullyParallel:    false
workers:          1
retries:          0
timeout:          60_000ms
browser:          Desktop Firefox
locale:           en-US
timezoneId:       UTC
maxDiffPixels:    100
reporter:         html (visual-report/) + list
webServer:        npm run dev (reuseExistingServer: true)
```

**`frontend/package.json`** — 3 new scripts:

```json
"test:visual:capture": "playwright test --config playwright.visual.config.ts --update-snapshots",
"test:visual:compare": "playwright test --config playwright.visual.config.ts",
"test:visual:report":  "playwright show-report visual-report"
```

---

### 2.3 Visual Test Helpers

**`frontend/e2e/visual/helpers.ts`** — NEW

| Export | Purpose |
|--------|---------|
| `ThemeName` | `'professional' \| 'premium' \| 'gaming'` |
| `prepareForScreenshot(page, theme, url, viewport)` | Sets viewport, `addInitScript` localStorage (Firefox-safe), goto, injects `DISABLE_MOTION_CSS`, `document.fonts.ready`, `scrollTo(0,0)`, asserts `data-theme` |
| `mockPlaceholderImages(page)` | Routes `**/placehold.co/**` → deterministic SVG with text from URL query param |

`DISABLE_MOTION_CSS` disables:
- `animation-duration/delay: 0s`
- `transition-duration/delay: 0s`
- `caret-color: transparent`
- `scroll-behavior: auto`
- `.pcshop-spin`, `.pcshop-shimmer` animation: none

Key design decisions:
- `addInitScript` (not `page.evaluate`) for localStorage — avoids Firefox "The operation is insecure" on `about:blank`
- `addInitScript` persists for page lifetime; fresh page per test (Playwright default isolation) prevents cross-test leakage
- `mockPlaceholderImages` must be called before `prepareForScreenshot` (before any navigation)
- `**/placehold.co/**` glob pattern (not `https://placehold.co/**`) matches regardless of protocol

---

### 2.4 Visual Test Spec

**`frontend/e2e/visual/visual.spec.ts`** — NEW

36 tests: 3 themes × 4 pages × 3 viewports.

**Pages:**

| Slug | URL | waitForContent |
|------|-----|----------------|
| `home` | `/` | First "Add * to cart" button visible |
| `catalog` | `/catalog?productTypeId=44560349-...` | "Catalog" heading visible + first "Add * to cart" button |
| `product` | `/product/9982194b-...` | H1 "ASUS ROG Strix GT35" visible |
| `not-found` | `/product/not-a-valid-uuid` | "Product not found" heading visible |

**Viewports:** 1440×900, 768×1024, 390×844

**Per-test flow:**
1. `mockPlaceholderImages(page)` — before navigation
2. `prepareForScreenshot(page, theme, url, viewport)` — navigate + styles + fonts
3. `waitForContent(page)` — page-specific content signal
4. `document.fonts.ready` — additional font stability pass
5. `window.scrollTo(0, 0)` — ensure top position
6. Assert `data-theme={theme}` on `<html>`
7. `toHaveScreenshot('{theme}-{slug}-{viewport}.png', { fullPage: true })`

**Naming:** Explicit hyphen-delimited `${theme}-${pg.slug}-${vp.label}.png` — avoids reliance on undocumented Playwright slash→hyphen normalization.

**Snapshot location:** `e2e/visual/__screenshots__/{theme}-{slug}-{viewport}.png`

---

## 3. Code Reviewer Findings and Resolution

Code Reviewer spawned as subagent during Step 61 execution.

| ID | Severity | Finding | Resolution |
|----|----------|---------|------------|
| MAJOR-1 | Major | Snapshot names `${theme}/${pg.slug}/${vp.label}.png` rely on undocumented slash→hyphen normalization | **Applied** — changed to `${theme}-${pg.slug}-${vp.label}.png` in `visual.spec.ts` |
| MAJOR-2 | Major | `addInitScript` scope warning missing from `prepareForScreenshot` JSDoc | **Applied** — note added to docstring |
| MINOR-2 | Minor | `page.route('https://placehold.co/**')` doesn't match non-HTTPS requests | **Applied** — changed to `page.route('**/placehold.co/**')` |
| MINOR-3 | Minor | `scroll-behavior: auto !important` missing from `DISABLE_MOTION_CSS` | **Applied** — added to CSS constant |
| MINOR-6 | Minor | Cancel/Escape draft-discard tests don't capture radio value before dismissal | **Applied** — added `radioValue` capture before staging, `radioValueAfter` comparison after reopen in both tests |

QA Engineer findings: all behaviors verified against FilterDrawer spec. No additional defects found beyond Code Reviewer findings.

---

## 4. TypeScript Coverage

`tsconfig.e2e.json` has `"include": ["e2e"]` — covers `e2e/visual/` recursively. No changes required.

---

## 5. Validation Results

All commands run with actual output recorded:

| Command | Result |
|---------|--------|
| `npm test` | **1025/1025** unit tests pass (59 files) |
| `npm run typecheck` | **exit 0** |
| `npm run lint` | **exit 0** (0 errors, 77 warnings — same as Step 60a baseline) |
| `npm run build` | **exit 0** (Vite 5.4.21, 10 chunks) |
| `npm run test:e2e` | **330/330** functional E2E pass |
| `npm run test:visual:capture` | **36/36** screenshot candidates generated |
| `npm run test:visual:compare` | **36/36** reproducibility confirmed (second run matches first) |
| `token_resolver.py` | **exit 0** (0 issues, 0 warnings) |
| `validate_contrast.py` | **exit 0** (0 mandatory failures, 7 IMPL_VERIFY) |
| `test_validation.py` | **33/33** |

---

## 6. Visual Screenshot Manifest (36 Candidates)

Stored in `frontend/e2e/visual/__screenshots__/`. These are **candidates** — not approved baselines.
Human approval required before committing as baselines.

| File | Theme | Page | Viewport |
|------|-------|------|----------|
| `professional-home-1440.png` | professional | home | 1440 |
| `professional-home-768.png` | professional | home | 768 |
| `professional-home-390.png` | professional | home | 390 |
| `professional-catalog-1440.png` | professional | catalog | 1440 |
| `professional-catalog-768.png` | professional | catalog | 768 |
| `professional-catalog-390.png` | professional | catalog | 390 |
| `professional-product-1440.png` | professional | product | 1440 |
| `professional-product-768.png` | professional | product | 768 |
| `professional-product-390.png` | professional | product | 390 |
| `professional-not-found-1440.png` | professional | not-found | 1440 |
| `professional-not-found-768.png` | professional | not-found | 768 |
| `professional-not-found-390.png` | professional | not-found | 390 |
| `premium-home-1440.png` | premium | home | 1440 |
| `premium-home-768.png` | premium | home | 768 |
| `premium-home-390.png` | premium | home | 390 |
| `premium-catalog-1440.png` | premium | catalog | 1440 |
| `premium-catalog-768.png` | premium | catalog | 768 |
| `premium-catalog-390.png` | premium | catalog | 390 |
| `premium-product-1440.png` | premium | product | 1440 |
| `premium-product-768.png` | premium | product | 768 |
| `premium-product-390.png` | premium | product | 390 |
| `premium-not-found-1440.png` | premium | not-found | 1440 |
| `premium-not-found-768.png` | premium | not-found | 768 |
| `premium-not-found-390.png` | premium | not-found | 390 |
| `gaming-home-1440.png` | gaming | home | 1440 |
| `gaming-home-768.png` | gaming | home | 768 |
| `gaming-home-390.png` | gaming | home | 390 |
| `gaming-catalog-1440.png` | gaming | catalog | 1440 |
| `gaming-catalog-768.png` | gaming | catalog | 768 |
| `gaming-catalog-390.png` | gaming | catalog | 390 |
| `gaming-product-1440.png` | gaming | product | 1440 |
| `gaming-product-768.png` | gaming | product | 768 |
| `gaming-product-390.png` | gaming | product | 390 |
| `gaming-not-found-1440.png` | gaming | not-found | 1440 |
| `gaming-not-found-768.png` | gaming | not-found | 768 |
| `gaming-not-found-390.png` | gaming | not-found | 390 |

**Reproducibility:** `test:visual:compare` run immediately after `test:visual:capture` — 36/36 pass within `maxDiffPixels: 100` threshold.

**Known limitations:**
- TD-10: Google Fonts loaded from CDN; screenshots may differ if CDN font rendering changes
- Hero images absent (no backend media storage) — placehold.co CDN images intercepted with deterministic SVG
- These are candidates only — commit to git only after human approval (Step 62 AI review + human sign-off)

---

## 7. Files Changed

| File | Status | Description |
|------|--------|-------------|
| `frontend/playwright.config.ts` | Modified | Added `testIgnore: ['**/visual/**']` |
| `frontend/playwright.visual.config.ts` | New | Visual regression Playwright configuration |
| `frontend/package.json` | Modified | 3 new visual test scripts |
| `frontend/e2e/visual/helpers.ts` | New | `prepareForScreenshot`, `mockPlaceholderImages` helpers |
| `frontend/e2e/visual/visual.spec.ts` | New | 36-test visual regression matrix |
| `frontend/e2e/helpers.ts` | Modified | JSDoc correction for `countRequestsDuring` |
| `frontend/e2e/catalog.spec.ts` | Modified | 2 new tests + MINOR-6 radio value strengthening |
| `frontend/e2e/product.spec.ts` | Modified | `networkidle` wait, `aria-valuemax` assertions, 1 new test |
| `frontend/e2e/visual/__screenshots__/` | New (36 files) | Screenshot candidates (not yet approved baselines) |
