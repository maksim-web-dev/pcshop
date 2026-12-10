# Step 58 — ProductPage Implementation

**Profile: STANDARD**

## Objective

Implement ProductPage according to product.md and approved three-theme designs.

Verify Step 57 completion.

Apply implement-page skill with developer and reviewer delegation.

## Implementation

Compose Breadcrumbs, ProductGallery, PurchaseSection, SpecificationTable, ProductDescription and RelatedProducts.

- Load product details using the existing product ID route and API hook.
- Validate UUID before requests.
- Distinguish invalid/missing product, inactive product and network/server errors.
- Handle loading, retry and unavailable states.
- Render actual images, description, parameters and units.
- Preserve Decimal price strings until formatting.
- Use approved responsive layout and theme tokens.

## Purchase behavior

- Reuse session-memory CartStore.
- Remaining quantity = stock minus quantity already in cart, constrained by the approved 99-item cap.
- Prevent invalid, fractional, inactive and unavailable purchases.
- Reset quantity on actual product identity changes.
- Preserve quantity during theme switching.
- Provide accessible confirmation and limit-reached feedback.

## Related products

- Use the existing products endpoint filtered by category.
- Exclude the current and inactive products.
- Display up to three related products.
- Hide the section when empty.
- Reuse ProductCard and shared presentation mapping.
- Do not invent recommendation endpoints.

## Validation

Use the real local backend.

Test product navigation, loading/error/404 distinctions, gallery behavior, stock limits, cart updates, related products and theme-state preservation.

Run targeted unit/E2E tests, typecheck and lint.

Capture three themes at 1440×900, 768×1024 and 390×844.

Record unavailable assets and visual deviations.

## Deliverables

Create concise result58.md with implementation summary, actual agent usage, validation, elapsed time and screenshots.

Update progress.md and CLAUDE.md.

No checkout, cart page, new dependencies, backend changes or commits.

Stop after Step 58. Do not generate or execute subsequent prompts automatically.