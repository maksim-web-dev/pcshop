# Result 49 — FilterPanel (#25) + FilterDrawer (#26)

**Date:** 2026-12-09
**Profile:** STANDARD
**Registry before:** 29/43 → **after:** 31/43

---

## Deliverables

### New files
| File | Purpose |
|------|---------|
| `frontend/src/hooks/useInert.ts` | Applies `inert` attribute to `#root` while a modal is active (background isolation) |
| `frontend/src/components/domain/FilterPanel.tsx` | Desktop sidebar filter panel (#25) — immediate mode |
| `frontend/src/components/domain/FilterDrawer.tsx` | Mobile/tablet slide-in filter drawer (#26) — staged draft mode |
| `frontend/src/test/FilterPanel.test.tsx` | 25 unit tests for FilterPanel |
| `frontend/src/test/FilterDrawer.test.tsx` | 20 unit tests for FilterDrawer |
| `frontend/src/showcase/fixtures/filterPanelFixtures.tsx` | 4 showcase scenarios |
| `frontend/src/showcase/fixtures/filterDrawerFixtures.tsx` | 3 showcase scenarios |

### Modified files
| File | Change |
|------|--------|
| `frontend/src/types/catalog.ts` | Added `FilterOption`, `FilterConfig`, `ActiveFilters` types |
| `frontend/src/components/ui/Drawer.tsx` | Added `footer?: React.ReactNode` slot + `useInert` call |
| `frontend/src/components/domain/FilterSection.tsx` | `useId()` for unique radio `name` / panel `id`; 44px toggle button; Clear button; non-collapsible header fix |
| `frontend/src/components/domain/FilterChip.tsx` | `min-h-[44px] min-w-[44px]` on remove button (responsive-design.md §10 requirement) |
| `frontend/src/test/FilterSection.test.tsx` | Updated 2 existing tests (useId-based IDs); added `useId independence` + `clear selection` test groups |
| `frontend/src/test/FilterChip.test.tsx` | Added `touch target` test group (2 tests) |
| `frontend/src/test/Drawer.test.tsx` | Added `footer slot` test group (2 tests) |
| `frontend/src/showcase/registry.ts` | FilterPanel + FilterDrawer: `planned` → `implemented`; fixture imports added |
| `frontend/e2e/showcase.spec.ts` | Added FilterPanel (5) + FilterDrawer (5) E2E tests; planned-component placeholder moved to ProductGallery; FilterSection collapsible tests updated from hardcoded ID to role/name selector |

---

## Component contracts

### FilterPanel (#25)
```ts
interface FilterPanelProps {
  filters: FilterConfig[];
  activeFilters: ActiveFilters;        // Record<string, string | null>
  onFilterChange: (f: ActiveFilters) => void;
  onClearAll: () => void;
  loading?: boolean;
}
```
- Immediate mode — every radio change propagates to `onFilterChange` immediately
- `<aside aria-label="Product filters">` landmark
- Width: `style={{ width: 'var(--filter-panel-width)' }}`
- Active chips section above filter list when `activeFilters` has non-null values
- "Clear all" button inline with chips header
- Loading: 3 skeleton rows (Skeleton primitive)
- Empty: "No filters available" message

### FilterDrawer (#26)
```ts
interface FilterDrawerProps {
  open: boolean;
  onClose: () => void;
  filters: FilterConfig[];
  activeFilters: ActiveFilters;
  onFilterChange: (f: ActiveFilters) => void;
  onClearAll: () => void;
  loading?: boolean;
}
```
- Staged mode — draft initialized from `activeFilters` on closed→open transition; parent state not touched until Apply
- Apply: calls `onFilterChange(draft)` + `onClose()`
- Cancel / Escape: calls `onClose()` only — draft discarded
- Apply button label: `Apply (N)` when draft has N selections; `Apply` when empty
- Composes `Drawer` with `footer` slot (Apply + Cancel buttons)

---

## Targeted corrections applied

### useId() in FilterSection
- `name={uid}` on all Radio inputs (was `name={filterKey}`)
- `id={panelId}` on collapsible panel (was `id={filter-section-${filterKey}-panel}`)
- Prevents HTML radio group collision when FilterPanel and FilterDrawer both mounted

### 44px touch targets
- FilterChip remove button: `min-h-[44px] min-w-[44px]` (responsive-design.md §10)
- FilterSection collapsible toggle: `min-h-[44px]` with `py-2`

### Clear individual selection
- Clear button appears next to section title when `selected !== null`
- Calls `onChange(filterKey, null)` to deselect

### Modal background isolation
- `useInert` hook applies `inert=""` to `#root` while Drawer is open
- Drawer.tsx extended with `useInert(open)` call

### Drawer footer slot
- `footer?: React.ReactNode` added to DrawerProps
- Rendered as `flex-shrink-0 px-6 py-4 border-t` after the scrollable body

### Showcase scenario remounting
- FilterPanelDemo: `JSON.stringify(initial)` value comparison (not reference) to detect scenario switches without infinite loop
- `with-active` scenario: static controlled display (no internal state) — avoids useState initialization-only issue

---

## TD-09 conflict resolved

| Source | Value | Priority |
|--------|-------|---------|
| `component-tokens.css` / component spec | 280px | Priority 2 |
| Professional `approved-design-guidance.md` | 260px | Priority 4 |

Resolution: component spec (280px) wins per Priority 2 > Priority 4 rule. Conflict recorded in this result.

---

## Validation

| Check | Result |
|-------|--------|
| `npx tsc --noEmit` | exit 0 |
| `npm run lint` | exit 0 (72 pre-existing warnings, 0 errors) |
| `npm test` | **747/747 PASS** (43 test files) |
| `npm run test:e2e` | **242/242 PASS** |
| FilterPanel E2E (grep) | 5/5 PASS |
| FilterDrawer E2E (grep) | 5/5 PASS |

---

## Screenshots
- `step49-filter-panel-desktop.png` — FilterPanel default scenario (desktop 1280px)
- `step49-filter-panel-active-desktop.png` — FilterPanel with-active scenario (desktop 1280px)
- `step49-filter-drawer-desktop.png` — FilterDrawer trigger button (desktop 1280px)
- `step49-filter-drawer-mobile-open.png` — FilterDrawer open (mobile 390px)