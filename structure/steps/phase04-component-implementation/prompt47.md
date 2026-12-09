# Step 47 — Catalog Controls

**Profile: FAST**

## Objective

Implement ResultsCount, SortSelect and Pagination according to their approved product-and-catalog.md specifications.

Expected registry: 27/43 implemented.

Verify Step 46 completion before proceeding.

## Implementation

ResultsCount:
- Display result count and current range according to the approved contract.
- Handle zero results and pagination boundaries.

SortSelect:
- Reuse the existing Select primitive.
- Support only sorting options available in the backend API.
- Preserve the existing URL and query normalization contracts.
- Do not duplicate sorting logic.

Pagination:
- Controlled current page and total pages.
- Previous, next and numbered page controls.
- Handle first/last page, single-page and empty results.
- Follow approved responsive behavior and accessibility requirements.

Keep components presentational. Parent components own URL state, API requests and pagination transitions.

Use existing semantic tokens and CSS-first theme architecture.

## Validation

Apply the react-component skill.

Add showcase fixtures, targeted unit tests and related browser tests only where needed.

Verify all three themes, keyboard navigation and pagination boundaries.

Run typecheck and lint.

Capture one representative comparison screenshot per component.

No full regression, production build or unrelated validators.

## Deliverables

Update the registry and progress tracker.

Create concise result47.md with actual test results, changed files, elapsed time and unresolved issues.

No new dependencies, backend changes, commits or Step 48 implementation.