# Step 45 — ProductPrice and AvailabilityIndicator

**Profile: FAST**

## Objective

Implement ProductPrice (#23) and AvailabilityIndicator (#24) according to product-and-catalog.md.

Expected registry: 22/43 implemented.

Use the react-component skill. Load only relevant specification sections, tokens and dependencies.

## Implementation

ProductPrice:
- Implement the approved D8 USD/en-US currency convention using a shared Intl.NumberFormat utility.
- Handle backend Decimal string values through a documented conversion boundary without changing the API contract.
- Support approved sizes and unavailable state.
- No discounts, sale prices or currency conversion.
- Resolve TD-05 after successful validation.

AvailabilityIndicator:
- Follow the approved status and size contract.
- Support in-stock, out-of-stock and discontinued presentation.
- Use existing semantic status tokens.
- Preserve accessible status text.
- Backend stock and isActive fields are authoritative. Do not invent stockCount API fields or low-stock thresholds.

Both components must be presentational and theme-independent in behavior.

## Targeted shell corrections

- Ensure exactly one main landmark and unique main-content ID per rendered page, including dev/showcase layouts.
- Replace internal full-page navigation with React Router navigation in Header, Navigation and Footer.
- Preserve existing theme, routing and application state.
- Add focused regression tests.

Defer remaining modal infrastructure corrections until FilterDrawer implementation.

## Validation budget

- Typecheck and lint.
- Targeted unit tests and affected routing tests.
- One three-theme comparison screenshot per new component.
- No full regression suite, production build or unrelated token validation.
- No mandatory subagent delegation.

## Deliverables

Register showcase fixtures.

Create concise result45.md with changes, test results, actual elapsed time and remaining issues.

Update progress.md, technical debt and CLAUDE.md. Keep historical execution details in progress/result files rather than expanding CLAUDE.md.

No new dependencies, backend changes, commits or Step 46 implementation.