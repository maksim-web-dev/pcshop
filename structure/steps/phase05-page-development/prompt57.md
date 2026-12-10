# Step 57 — CatalogPage Implementation

**Profile: STANDARD**

## Objective

Implement CatalogPage using existing components, API hooks and approved designs.

Apply implement-page skill with developer and independent reviewer delegation.

Load catalog.md, relevant responsive requirements, API contracts and three approved CatalogPage design guidance files.

## Implementation

- Compose Breadcrumbs, category navigation, FilterPanel, FilterDrawer, FilterChip, SortSelect, ResultsCount, ProductGrid and Pagination.
- Use URL search parameters as the single source of truth for applied catalog state.
- Reuse catalogUrl and normalizeProductFilters utilities.
- Support browser back/forward, direct URLs and shareable filters.
- Reset pagination when search, category, filters or sorting change.
- Clear dependent parameters when product type or category changes.
- Use explicit CatalogPage sorting defaults according to its specification without changing global API defaults.
- Support limit=12 consistently if required by the approved catalog specification.

## API integration

Use existing endpoints and TanStack Query.

Load category parameters dynamically and their available values using useQueries or equivalent existing query infrastructure.

Preserve raw parameter values and separate display labels/units.

Handle loading, empty, error, retry and out-of-range pagination.

Do not invent facet counts, endpoints or unsupported filters.

## Filter behavior

- Desktop: immediate application.
- Mobile/tablet: staged Apply/Cancel.
- Initialize a new draft from current applied filters.
- Cancel, Escape and backdrop dismissal discard draft.
- Responsive dismissal preserves draft without applying it.
- Theme switching must preserve URL state, draft and query cache.
- Support removing individual filters and clearing all.

## Shared corrections

- Complete Dialog and SearchOverlay background isolation using existing modal infrastructure.
- Validate cart quantities and stock limits against non-finite and fractional values.
- Prevent adding inactive or unavailable products.
- Reuse CartStore for catalog Add to Cart.
- Extract shared product-to-card mapping where useful.
- Preserve approved responsive grid and CTA differences.

## Validation

Use the real local backend.

Verify actual data loading, dynamic filters, URL transitions, sorting, pagination, search, cart and theme-state preservation.

Run targeted unit/E2E tests with 2 workers, typecheck and lint.

Capture all three themes at desktop, tablet and mobile viewports.

No full regression or unrelated changes.

## Deliverables

Create concise result57.md with actual agent usage, validation, elapsed time, screenshot inventory and unresolved issues.

Update progress.md and CLAUDE.md.

No new dependencies, backend changes, commits or ProductPage implementation.

Stop after Step 57. Do not generate subsequent prompts automatically.