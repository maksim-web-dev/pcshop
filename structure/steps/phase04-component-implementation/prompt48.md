# Step 48 — FilterChip and FilterSection

**Profile: STANDARD**

## Objective

Implement FilterChip and FilterSection according to product-and-catalog.md.

Expected registry: 29/43 implemented.

Verify Step 47 completion before proceeding.

Use the react-component skill and developer + reviewer agents. Load only relevant specifications and dependencies.

## Implementation

FilterChip:
- Display an applied filter label and accessible remove action.
- Parent-controlled removal callback.
- Support long labels and responsive wrapping.
- Review TD-08 against the approved component contract.

FilterSection:
- Compose existing Radio and other approved primitives.
- Support collapsible sections according to the specification.
- Render dynamic parameter options supplied through props.
- Use single-value selection: string | null.
- Preserve raw API values separately from display labels and units.
- Support loading, empty and disabled states where specified.
- Ensure independent radio group names and accessible labels.

Backend constraints:
- One selected value per parameter.
- Multiple different parameters may be combined.
- No multi-select, invented facet counts or unsupported price-range filters.

Preserve controlled state and nested theme isolation.

Do not fetch data inside these components. Do not implement FilterPanel or FilterDrawer yet.

## Validation budget

- Typecheck and lint.
- Targeted unit and related E2E tests with 2 workers.
- Verify selection, removal, keyboard behavior, collapse and long labels.
- Representative three-theme screenshots and mobile verification.
- No full regression, production build or unrelated validation.

## Deliverables

Update showcase registry and fixtures.

Create concise result48.md with implementation, actual agent usage, validation results, elapsed time and remaining debt.

Update progress.md and CLAUDE.md.

No new dependencies, backend changes, commits or Step 49 implementation.