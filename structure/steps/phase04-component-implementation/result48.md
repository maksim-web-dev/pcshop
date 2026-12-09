# Result 48 — FilterChip + FilterSection

**Prompt:** prompt48.md  
**Profile:** STANDARD  
**Date:** 2026-12-09  
**Registry before:** 27/43 → **after:** 29/43

---

## Technical Debt Resolutions

### TD-07 (RESOLVED)
CatalogPage BLOCKER-2: FilterSection `selected: string[]` (catalog spec) vs `string | null` (page behavioral spec).  
**Decision:** Implemented `selected: string | null` and `onChange: (key: string, value: string | null) => void`. Backend supports exactly one selected value per parameter — multi-select checkbox/range types from the catalog spec are not applicable. Radio semantics are correct. `type` prop omitted entirely.

### TD-08 (RESOLVED)
CatalogPage OPEN-6: 8 FilterChip token conflicts; Professional may need new semantic token `--color-bg-action-tint`.  
**Decision:** Used `--color-bg-secondary` + `--color-text-secondary` + `--color-border-default` as specified in the component catalog contract (Priority 2: approved component spec > Priority 6: Stitch visual reference). No new token introduced. Stitch-specific `#EFF6FF` blue-tint background is not in the semantic token spec.

---

## Deliverables

### New Icon — `src/components/ui/icons.tsx`
- `ChevronDownIcon` added for collapsible section toggle

### FilterChip (#28) — `src/components/domain/FilterChip.tsx`
- `<span>` container: `inline-flex items-center gap-1 px-2.5 py-1 bg-bg-secondary border border-border-default rounded-badge text-body-sm text-text-secondary`
- Remove button: `aria-label="Remove filter: {label}"` per spec
- Remove button calls `onRemove(filterKey, value)` — parent controls filter state
- Flows inline; supports wrapping via parent `flex-wrap` container

### FilterSection (#27) — `src/components/domain/FilterSection.tsx`
- `selected: string | null` — TD-07 resolved; single-value selection, no multi-select
- `onChange: (key: string, value: string | null) => void`
- Collapsible toggle: `<button aria-expanded={expanded} aria-controls={panelId}>` + `ChevronDownIcon` with `rotate-180` when expanded
- Panel uses HTML `hidden` attribute (not conditional rendering) — keeps `aria-controls` valid when collapsed
- Radio group: `<fieldset className="border-0 p-0 m-0">` + `<legend className="sr-only">` + Radio primitives
- Each Radio: `id={filterKey-optionValue}`, `name={filterKey}` (independent group per filterKey)
- Option count rendered: `"DDR4 (12)"` when `count` provided; plain `"DDR4"` when absent
- Loading state: 3 Skeleton text lines
- Empty state: "No options available" text
- Disabled state: all Radio inputs receive `disabled={true}`
- `collapsible=false` default: no button, plain `<p>` title, always visible

### New Test Files

| File | Tests |
|------|-------|
| `src/test/FilterChip.test.tsx` | 11 |
| `src/test/FilterSection.test.tsx` | 25 |

### New Showcase Fixtures

| File | Scenarios |
|------|-----------|
| `src/showcase/fixtures/filterChipFixtures.tsx` | 3 (default, multiple wrapping, long label) |
| `src/showcase/fixtures/filterSectionFixtures.tsx` | 7 (default, with-selection, collapsible×2, loading, disabled, empty) |

---

## Bugs / Deviations Found

### FilterSection title test: multiple elements with same text
- **Root cause:** Both the visible `<p>` title and the `<legend className="sr-only">` render the same text
- **Fix:** Used `getAllByText(...).length >= 1` assertion instead of `getByText`

### E2E: `defaultExpanded` prop doesn't take effect on scenario re-renders
- **Root cause:** Showcase doesn't remount `FilterSection` between scenario switches within the same component (same React fiber). `useState(defaultExpanded)` only initializes once per mount — `defaultExpanded` prop changes on re-renders have no effect.
- **Fix:** E2E tests for collapsible behavior use a single scenario (collapsible-expanded, starts with `expanded=true`), verify aria-expanded, then click toggle and verify state change. Collapsed-initial-state is covered by unit tests only.

---

## Test Results

| Suite | Count | Status |
|-------|-------|--------|
| Unit (Vitest + RTL) | **705/705** | PASS (41 test files) |
| E2E showcase (Playwright) | **73/73** | PASS (workers=2) |
| TypeScript `tsc --noEmit` | — | exit 0 |
| ESLint | 0 errors | 72 warnings (unchanged) |

---

## Agent Usage

STANDARD profile — implemented inline, no subagents.

---

## Screenshots

| File | Description |
|------|-------------|
| `step48-filter-chip.png` | FilterChip scenarios — 1280px desktop |
| `step48-filter-section.png` | FilterSection default scenario — 1280px desktop |

---

## Component Registry

| # | Component | Status |
|---|-----------|--------|
| 27 | FilterSection | **Implemented** |
| 28 | FilterChip | **Implemented** |

Registry: **29/43** implemented.

---

## Remaining Issues

Pre-existing TD-10, TD-13, TD-14, TD-15 unchanged.  
TD-07 and TD-08: **RESOLVED** this step.