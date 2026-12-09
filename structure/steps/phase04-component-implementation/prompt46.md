# Step 46 — ProductCard and ProductGrid

**Profile: STANDARD**

## Objective

Implement ProductCard (#21) and ProductGrid (#22).

Expected registry: 24/43 implemented.

Use the react-component skill, frontend-developer and code-reviewer agents. Load only relevant sections of product-and-catalog.md and responsive-design.md.

## Implementation

ProductCard:
- Compose Card, ProductPrice, AvailabilityIndicator, Button and Skeleton.
- Follow approved default and compact variants.
- Maintain 4:3 image ratio and handle missing or failed images.
- Use React Router Link for product navigation by ID.
- Avoid nested interactive elements.
- Disable Add to Cart when unavailable.
- Preserve parent-controlled callbacks.
- Premium: secondary CTA. Gaming and Professional: primary CTA.

ProductGrid:
- Semantic list structure.
- Loading skeletons and configurable columns.
- Desktop baseline: 3 columns.
- Tablet: 2 columns.
- Mobile: Premium 1 column; Gaming/Professional 2 columns where space permits.
- Follow the approved responsive baseline instead of the outdated universal Gaming 4-column rule.
- Preserve nested theme isolation.

Keep components independent of API fetching. Use the existing backend Product contract when defining the presentation mapping. Do not invent API fields or implement the cart store yet.

## Targeted corrections

- Replace permissive parseFloat price parsing with strict numeric validation. Test malformed and empty strings.
- Convert internal Breadcrumbs links to React Router Link and update affected fixtures/tests.

## Validation budget

- Typecheck and lint.
- Targeted unit and related E2E tests with 2 workers.
- Verify image fallback, loading, unavailable CTA, navigation, responsive grid and theme isolation.
- One representative three-theme comparison and mobile screenshot.
- No full regression or unrelated validation.

## Deliverables

Update showcase registry and fixtures.

Create concise result46.md with implementation, actual agent usage, test counts, elapsed time and remaining issues.

Update progress.md and CLAUDE.md.

No new dependencies, backend changes, commits or Step 47 implementation.