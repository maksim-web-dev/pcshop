# Result 61a — Visual Regression Infrastructure Corrections

**Date:** 2026-12-11  
**Phase:** 6 — AI Quality Assurance  
**Status:** COMPLETE

---

## Objective

Correct the visual regression infrastructure following QA Engineer audit findings from Step 61.

---

## Changes Applied

### 1. NotFoundPage Screenshot URL — FIXED

**Problem:** Visual spec used `/product/not-a-valid-uuid` which renders ProductPage's internal "Product not found" state (h1 "Product not found"), NOT the NotFoundPage component (h1 "Page Not Found").

**Fix:** Changed URL in `e2e/visual/visual.spec.ts` to `/non-existent-page` — a path that hits React Router's catch-all `path="*"` and renders the actual `NotFoundPage`.

**Additional fix:** Locator for the "Go to Home" CTA changed to `{ name: 'Go to Home', exact: true }` to avoid strict-mode violation — the header logo also partially matches "go to home" via its `aria-label`.

### 2. E2E Reliability Gate — FIXED (8 issues → 0)

All 8 FAIL items from the QA audit resolved. `catalog.spec.ts` additions:
- **Req 2** (resize triggers no re-fetch): `countRequestsDuring` with `setViewportSize` and drawer visibility assertion
- **Req 5** (desktop FilterPanel applied state): new test verifying radio checked at 1440px, URL param, and reload persistence
- **Req 6** (focus return after Cancel/Escape): `toBeFocused()` assertions on the trigger button — required fix to `useFocusTrap.ts`
- **Req 7** (Apply triggers API request): `waitForRequest` pattern asserting URL contains `params.`
- **Req 8** (backdrop dismissal): `page.evaluate` programmatic click on outer wrapper (panel is `w-full` at 390px — no uncovered backdrop area)
- **Req 9** (pagination controls): fixture-mocked multi-page dataset, `meta.totalPages: 2`
- **Req 15** (cross-theme filtering): 3 × `FilterDrawer Apply works in ${theme} theme` tests
- **Req 16-18** (product page cross-theme): 8 new tests in `product.spec.ts` for navigation, cart limit, and theme switch

**Root bug fixed in `useFocusTrap.ts`:** `useFocusTrap` cleanup called `.focus()` on the trigger button while `#root` still had `inert` applied (from `useInert`). React effect cleanups run in registration order: `useFocusTrap` registered before `useInert` → its cleanup ran first → `.focus()` was no-op because element was inert. Fix: defer `.focus()` via `setTimeout(0)` so all synchronous cleanups (including `useInert` removing `inert`) complete before focus restoration.

### 3. Candidate/Baseline Separation — IMPLEMENTED

Two separate Playwright configs:
- `playwright.visual.capture.config.ts` — writes to `__candidates__/`, used with `--update-snapshots`
- `playwright.visual.config.ts` — reads from `__baselines__/`, `updateSnapshots: 'none'` (fails if missing)

Four npm scripts:
```json
"test:visual:capture"        → capture to __candidates__/ (--update-snapshots)
"test:visual:reproducibility"→ node e2e/visual/repro.mjs (capture ×2, compare)
"test:visual:compare"        → compare against __baselines__/ (fails if missing)
"test:visual:report"         → show HTML report
```

### 4. Reference Environment — DOCUMENTED

Both Playwright configs include:
```
Browser:      Firefox (Playwright-managed)
Playwright:   1.65.2
Device scale: 1 (DPR 1)
Locale:       en-US
Timezone:     UTC
```

### 5. Deterministic Visual Data — IMPROVED

- `helpers.ts`: Added `escapeXml()` to safely encode product names with `&`, `<`, `>`, `"`, `'` in SVG placeholder text
- Route pattern: `**/placehold.co/**` (double-glob, matches any host prefix)
- `scroll-behavior: auto !important` added to `DISABLE_MOTION_CSS`

### 6. Font Readiness — ENHANCED

`prepareForScreenshot` now:
1. Calls `document.fonts.ready` (all faces queued)
2. Calls `document.fonts.load('16px "FontName"')` per theme-specific font family
3. Warns (does NOT fail) if CDN fonts are unavailable — documented as TD-10

Theme font map:
```typescript
professional: ['Inter', 'Playfair Display']
premium:      ['DM Sans', 'Playfair Display']
gaming:       ['Inter', 'Rajdhani']
```

### 7. Reproducibility — MEASURED AND CONFIRMED

`e2e/visual/repro.mjs` captures the 36-screenshot matrix twice, then runs `compare_runs.py` pixel-by-pixel.

Result: **36/36 IDENTICAL** (0 diff pixels across all screenshots, both runs).

### 8. Visual Review Manifest — CREATED

`e2e/visual/visual-review-manifest.json` — machine-readable index of all 36 candidates:
- `generated`: date of capture
- `environment`: browser/playwright/locale/timezone/scale
- `reproducibility`: confirmation string
- `entries[36]`: file, theme, page, viewport, dimensions (WxH), size_kb, status=candidate

### 9. Code Reviewer Findings — ALL RESOLVED

**MAJOR-1 (repro.mjs):** `execSync` on comparison failure previously exited Node via uncaught exception. Fixed: wrapped in try/catch with explicit `process.exit(1)` and clean error message.

**MAJOR-2 (compare_runs.py):** `extra` files in run2 (not in run1) were silently ignored, returning `True`. Fixed: `return all_identical and not missing and not extra`.

**MINOR-1 (capture config):** Added comment explaining `maxDiffPixels: 0` has no runtime effect in `--update-snapshots` mode.

**MINOR-3 (visual.spec.ts):** Removed duplicate `data-theme` assertion from test body — `prepareForScreenshot` already asserts it after `page.goto`.

---

## Validation Results

| Check | Result |
|-------|--------|
| `npx tsc --noEmit` | exit 0 |
| `npm run lint` | 0 errors, 77 warnings (unchanged) |
| `npm test` (Vitest) | 1025/1025 passed (59 files) |
| `npm run test:e2e` | 347/347 passed |
| `npm run test:visual:capture` | 36/36 passed |
| `npm run test:visual:reproducibility` | 36/36 IDENTICAL |
| `npm run test:visual:compare` | **36 failed** ✓ (expected — no baselines; correct behavior) |
| `python3 token_resolver.py` | exit 0 — 0 issues |
| `python3 validate_contrast.py` | exit 0 — no mandatory failures |

---

## Files Changed

| File | Change |
|------|--------|
| `src/hooks/useFocusTrap.ts` | Defer `.focus()` via `setTimeout(0)` to resolve useInert race condition |
| `e2e/visual/visual.spec.ts` | URL `/non-existent-page`; `exact: true` for Go to Home; remove duplicate data-theme assert |
| `e2e/visual/helpers.ts` | `escapeXml()`, `THEME_FONTS`, font verification, `scroll-behavior: auto`, double-glob route |
| `e2e/visual/compare_runs.py` | Fail on `extra` files (`not extra` in return value) |
| `e2e/visual/repro.mjs` | Wrap comparison `execSync` in try/catch with `process.exit(1)` |
| `e2e/catalog.spec.ts` | Reqs 2, 5, 6, 7, 8, 9, 15, 19 — 20 new tests; `page.evaluate` backdrop; `waitForRequest` apply; focus assertions |
| `e2e/product.spec.ts` | Reqs 16, 17, 18 — 8 new cross-theme tests |
| `playwright.visual.capture.config.ts` | NEW — capture config (candidates, --update-snapshots) |
| `playwright.visual.config.ts` | Added `updateSnapshots: 'none'`; kept `snapshotDir: __baselines__` |
| `e2e/visual/visual-review-manifest.json` | NEW — 36-entry machine-readable manifest |
| `tsconfig.node.json` | Added `playwright.visual.capture.config.ts` |
| `.gitignore` | Added `frontend/e2e/visual/__repro__/`, `frontend/visual-report/` |
| `package.json` (frontend) | 4 new visual npm scripts |

---

## Current State

- **1025/1025 unit tests** (59 files)
- **347/347 E2E tests** (up from 330 at Step 61 baseline)
- **36 visual candidates** in `e2e/visual/__candidates__/` — reproducibility confirmed
- **0 baselines** — awaiting project-owner review and approval
- `test:visual:compare` fails as designed until baselines are committed

**Next action (project owner):**
1. Review screenshots in `frontend/e2e/visual/__candidates__/`
2. Cross-reference with `visual-review-manifest.json`
3. Approve: `cp frontend/e2e/visual/__candidates__/*.png frontend/e2e/visual/__baselines__/` and commit
4. Verify: `npm run test:visual:compare` → 36/36 passed