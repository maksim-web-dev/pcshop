# Result 59a — Targeted Functional Corrections

**Date:** 2026-12-11
**Status:** COMPLETE — awaiting project-owner review

---

## Execution Summary

RED → GREEN methodology followed. 13 regression tests written and confirmed failing before any implementation change. All 13 pass after fixes. Independent code-reviewer invoked; two additional issues identified and resolved.

---

## Test Results

### RED (before fix) — 13 failing tests

| Test file | Test | Failure reason |
|-----------|------|---------------|
| cartStore.test.ts | fractional quantity: returns 0 without mutation | returns 2 (floored), expected 0 |
| cartStore.test.ts | NaN quantity: returns 0 without mutation | returns 1 (default), expected 0 |
| cartStore.test.ts | Infinity quantity: returns 0 without mutation | returns 1 (default), expected 0 |
| cartStore.test.ts | negative quantity: returns 0 without mutation | returns 1 (default), expected 0 |
| cartStore.test.ts | NaN maxStock: returns 0 without mutation | returns 5 (99 cap fallback), expected 0 |
| cartStore.test.ts | Infinity maxStock: returns 0 without mutation | returns 5 (99 cap fallback), expected 0 |
| cartStore.test.ts | negative maxStock: returns 0 without mutation | returns 5 (99 cap fallback), expected 0 |
| PurchaseSection.test.tsx | calls onAddToCart with totalStock, not remaining capacity | called with remaining=3, expected totalStock=10 |
| FilterDrawer.test.tsx | reinitializes draft from applied filters on first open | draft stayed {} from initial mount, expected {memory:'ddr4'} |
| CatalogPage.test.tsx | uses 2 mobile columns for gaming theme | grid-cols-1 rendered, expected grid-cols-2 |
| CatalogPage.test.tsx | uses 2 mobile columns for professional theme | grid-cols-1 rendered, expected grid-cols-2 |
| CatalogPage.test.tsx | does not correct page based on placeholder data | page=1 spuriously set when isPlaceholderData=true |
| ProductPage.test.tsx | calls addItem with totalStock (not remaining capacity) when cart has items | called with remaining=2, expected totalStock=10 |

### GREEN (after fix) — 1018/1018

```
Test Files  59 passed (59)
Tests  1018 passed (1018)
```

---

## Changed Files

### 1. `frontend/src/store/cartStore.ts`
- Replaced silent correction of invalid quantity (defaulting to 1) with strict rejection: non-integer or non-positive quantity returns 0 without mutation.
- Replaced `maxStock === 0` early exit with comprehensive stock validation: non-finite or non-positive stock returns 0.
- Removed `safeQty` intermediate variable — quantity is now used directly after validation.

### 2. `frontend/src/components/domain/PurchaseSection.tsx`
- Added `totalStock?: number` to `PurchaseProductData` interface — separates total backend stock from remaining purchase capacity.
- `handleAddToCart` now passes `product.totalStock` as `maxStock` to `onAddToCart` (was `product.stockCount`).
- `QuantitySelector.max` remains `product.stockCount` (remaining capacity — correct bound for the selector).

### 3. `frontend/src/pages/ProductPage.tsx`
- PurchaseSection now receives `stockCount: remaining` AND `totalStock: product.stock`.

### 4. `frontend/src/components/domain/FilterDrawer.tsx`
- Replaced `explicitCloseRef: useRef<boolean>` with explicit ownership model:
  - `lastDismissalRef: useRef<'explicit' | null>` — set by Cancel/Apply/backdrop/Escape handlers.
  - `hasOpenedOnceRef: useRef<boolean>` — tracks whether drawer has ever been opened.
- On open transition: reinit draft from `activeFilters` if `!hasOpenedOnce || lastDismissalRef === 'explicit'`.
- External closes (resize) leave `lastDismissalRef = null` → draft preserved on reopen.
- Using a ref (not state) for `lastDismissalRef` avoids a cascading-render lint error.

### 5. `frontend/src/utils/catalogUrl.ts`
- Fixed incorrect comment on `VALID_LIMITS` (was: "must match normalizeProductFilters"; now: documents intentional exclusion of 4 and 6).
- `parseCatalogUrl` now accepts `defaultLimit?: number` parameter (default: `DEFAULT_LIMIT=20`). CatalogPage passes `CATALOG_LIMIT=12`.
- `serializeCatalogUrl` now accepts `defaultLimit?: number` parameter. Limit is omitted from URL when it equals `defaultLimit`, preventing `?limit=12` noise in every catalog URL.

### 6. `frontend/src/pages/CatalogPage.tsx`
- `parseCatalogUrl(searchParams, CATALOG_LIMIT)` — state.limit defaults to 12 on initial load.
- `useProducts({ limit: state.limit })` — URL limit and API request are now always in sync.
- Destructures `isPlaceholderData` from `useProducts`. Pagination correction effect guards on `isPlaceholderData` to prevent spurious page corrections from stale placeholder metadata.
- `ProductGrid columns`: `mobile: theme === 'premium' ? 1 : 2` — Premium uses 1-column mobile layout; Gaming/Professional use 2-column.
- `skeletonCount: state.limit` (was `CATALOG_LIMIT`) — consistent with actual request.
- `navigate` and pagination correction both pass `CATALOG_LIMIT` as `defaultLimit` to `serializeCatalogUrl`.

---

## Validation

| Check | Result |
|-------|--------|
| Unit tests | 1018/1018 ✓ |
| TypeScript strict (`tsc --noEmit`) | exit 0 ✓ |
| ESLint | 0 errors, 77 warnings (unchanged from baseline) ✓ |
| Code-reviewer | PENDING_FIXES → resolved both MAJOR findings |

---

## Code-Reviewer Findings and Resolutions

### MAJOR-1: `catalogUrl.ts` VALID_LIMITS comment was factually incorrect
- Comment stated "must match normalizeProductFilters" but sets intentionally differ (4 and 6 excluded in catalog).
- **Resolution:** Replaced comment with accurate description of intentional exclusion.

### MAJOR-2: `serializeCatalogUrl` omitted limit when `state.limit === DEFAULT_LIMIT=20`, not `CATALOG_LIMIT=12`
- Every catalog URL after any navigation contained `?limit=12` unnecessarily.
- **Resolution:** `serializeCatalogUrl` now accepts `defaultLimit` parameter. Callers (CatalogPage navigate + pagination correction) pass `CATALOG_LIMIT=12` so limit is suppressed when it equals the catalog default.

### MINOR-1: FilterDrawer reset condition `!== null` → clarified to `=== 'explicit'`
- Equivalent logic but `=== 'explicit'` matches the ref's declared type more precisely.
- **Resolution:** Applied.

### MINOR-2: CartStore `maxStock=0` CLAUDE.md note
- Behavior preserved (returns 0), but CLAUDE.md description "maxStock=0 guard" is now slightly misleading.
- **Resolution:** Not addressed — CLAUDE.md update is out of scope for this step.

---

## Unresolved Issues

None introduced by this step. Pre-existing technical debt unchanged (TD-10, TD-13, TD-15).

---

## Status

Phase 5 Step 59a COMPLETE. All 4 defects fixed. Awaiting project-owner review.