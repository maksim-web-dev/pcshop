# Result 47 — Catalog Controls: SortSelect + ResultsCount + Pagination

**Prompt:** prompt47.md  
**Profile:** FAST  
**Date:** 2026-12-09  
**Registry before:** 24/43 → **after:** 27/43

---

## Deliverables

### New Components

#### SortSelect (#29) — `src/components/domain/SortSelect.tsx`
- Thin wrapper over `Select` primitive; passes `aria-label="Sort products"` to override the visible "Sort by" label for screen readers
- `SORT_OPTIONS` exported constant — 5 options with `sortBy_sortDir` combined key format matching `VALID_SORT_BY`/`VALID_SORT_DIR` whitelist in `catalogUrl.ts`
- Caller splits key: `const [sortBy, sortDir] = value.split('_')` — no sorting logic duplicated
- Optional `options` prop for custom subsets; optional `id` prop (default `'sort-select'`)

#### ResultsCount (#30) — `src/components/domain/ResultsCount.tsx`
- `aria-live="polite"` on both states (loading and loaded) — announces count changes when filters applied
- Three display modes: "Showing N of M products" (default) · "N results for 'query'" (with query) · "No products found" / "No results for 'query'" (zero total)
- Singular forms: "1 product", "1 result"
- Loading: `<div aria-busy="true">` wrapping `<Skeleton variant="text">`

#### Pagination (#31) — `src/components/domain/Pagination.tsx`
- Returns `null` when `totalPages <= 1` — no empty nav rendered
- `<nav aria-label="Pagination">` → `<ul>` list of page items
- `getPageRange()` algorithm: set `{1, totalPages} ∪ {currentPage±siblingCount}` clamped to `[1, totalPages]`, sorted, ellipsis inserted where gap > 1
- Prev/Next: `aria-disabled={true}` at bounds (not native `disabled` — stays in tab order per spec); `onClick` suppressed on disabled buttons
- Current page: `aria-current="page"` + `bg-action-primary text-action-fg`
- Other pages: `border-border-default text-text-primary hover:bg-bg-secondary`
- All buttons: `min-h-[44px] min-w-[44px]` touch targets
- `ChevronLeftIcon` + `ChevronRightIcon` added to `icons.tsx`

### New Test Files

| File | Tests |
|------|-------|
| `src/test/SortSelect.test.tsx` | 11 |
| `src/test/ResultsCount.test.tsx` | 11 |
| `src/test/Pagination.test.tsx` | 21 |

### New Showcase Fixtures

| File | Scenarios |
|------|-----------|
| `src/showcase/fixtures/sortSelectFixtures.tsx` | 3 |
| `src/showcase/fixtures/resultsCountFixtures.tsx` | 5 |
| `src/showcase/fixtures/paginationFixtures.tsx` | 5 |

### Other Changes

- `src/components/ui/icons.tsx` — `ChevronLeftIcon` + `ChevronRightIcon` added
- `src/showcase/registry.ts` — SortSelect/ResultsCount/Pagination → `'implemented'` with scenario imports
- `e2e/showcase.spec.ts` — planned-component tests switched from `FilterPanel` → `FilterDrawer`; 12 new E2E tests added (SortSelect×3, ResultsCount×4, Pagination×5)

---

## Test Results

| Suite | Count | Status |
|-------|-------|--------|
| Unit (Vitest + RTL) | **671/671** | PASS (39 test files) |
| E2E showcase (Playwright) | **65/65** | PASS (workers=2) |
| TypeScript `tsc --noEmit` | — | exit 0 |
| ESLint | 0 errors | 72 warnings (71 pre-existing + 1 new: `SortSelect.tsx` exports `SORT_OPTIONS` non-component alongside component — react-refresh warning, not an error) |

---

## Agent Usage

FAST profile — implemented inline, no subagents.

---

## Screenshots

| File | Description |
|------|-------------|
| `step47-sort-select-three-themes.png` | SortSelect scenarios — 1280px desktop |
| `step47-results-count.png` | ResultsCount all scenarios — 1280px desktop |
| `step47-pagination.png` | Pagination scenarios — 1280px desktop |

---

## Component Registry

| # | Component | Status |
|---|-----------|--------|
| 29 | SortSelect | **Implemented** |
| 30 | ResultsCount | **Implemented** |
| 31 | Pagination | **Implemented** |

Registry: **27/43** implemented.

---

## Remaining Issues

None introduced by this step. Pre-existing TD-10, TD-13, TD-14, TD-15 unchanged.