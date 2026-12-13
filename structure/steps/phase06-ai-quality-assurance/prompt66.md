# Step 66 — Product List API Extension and SpecBadge Integration

**Profile: STANDARD — Full Stack**

## Objective

Resolve N-03 by extending the existing product list API with product parameters and integrating SpecBadge into ProductCard.

## Backend

- Inspect Prisma schema, product repository, service, controller and shared API types.
- Extend GET /api/products with parameters using the existing ProductDetail parameter structure: key, name, unit, value.
- Preserve existing response fields, filtering, sorting, pagination and metadata.
- Reuse existing parameter mapping logic where possible.
- Avoid per-product database queries. Verify query count does not grow linearly with page size.
- Do not change the database schema unless explicitly approved.
- Update shared types and the authoritative API contract in project.md.
- Add backend integration tests for populated and empty parameters, pagination and filtering.

## Frontend

- Update API types and shared product-to-card mapping.
- Integrate the existing SpecBadge into ProductCard.
- Professional: GPU/RAM/CPU.
- Premium and Gaming: GPU/RAM.
- Hide badges when matching parameters are unavailable.
- Preserve raw API values and display units.
- Verify HomePage, CatalogPage and RelatedProducts.
- No per-product detail HTTP requests.

## Validation

Run backend integration tests against PostgreSQL, frontend typecheck, lint and targeted unit/E2E tests.

Verify actual API responses and database query behavior.

Capture representative loaded product cards in all three themes.

## Deliverables

Create result66.md with API changes, query strategy, actual tests, screenshots and remaining issues.

Update API documentation, deviation register, technical debt, progress.md and CLAUDE.md.

Resolve N-03 only after successful verification.

No new endpoints, dependencies, unrelated functionality, commits or subsequent prompts.

Stop and await project-owner review.