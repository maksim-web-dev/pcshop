# Step 60a — E2E Reliability and QA Foundation Completion

**Execution profile: STANDARD**

## Objective

Complete the unfulfilled requirements of prompt60.md identified during independent project-owner review.

Phase 5 remains approved and closed. Do not reopen it.

The goal is reliable behavioral verification, not increasing the number of passing tests.

## 1. Test reliability rules

Critical behavioral tests must not contain conditional success paths.

Do not use:

- if (await locator.isVisible()) to skip required behavior.
- if (radioCount > 0) to skip required filter selection.
- Generic list visibility as evidence of loaded products.
- Immediate count() checks without waiting for asynchronously loaded data.
- Reload-based theme initialization as a substitute for actual theme switching.

Use deterministic seed data where sufficient. Otherwise, create typed, contract-compatible Playwright API fixtures.

Clearly distinguish fixture-backed frontend E2E tests from real-backend integration tests.

Do not modify backend seed data or backend implementation without approval.

## 2. Shared Playwright helpers

Create reusable helpers for:

- Typed theme initialization.
- Actual Header ThemeSwitcher interaction.
- Waiting for real products to render.
- Selecting a known category and filter value.
- Observing relevant API requests.

Define the supported theme union locally if importing production types is undesirable.

Theme initialization and theme switching must be separate operations.

## 3. CatalogPage corrections

Fix all remaining conditional success paths.

Verify:

- Actual Header ThemeSwitcher interaction and expected data-theme.
- Applied filters, pagination and sorting survive theme switching.
- Theme switching does not trigger unnecessary API requests.
- URL limit=50 survives actual pagination, sorting and filter changes.
- Default limit=12 is omitted after URL serialization.
- The exact expected product query is issued after Apply.
- Staging filters does not change URL or trigger a filtered product request.
- Cancel, Escape and backdrop dismissal discard a genuinely modified draft.

Use deterministic fixtures when the real seed dataset cannot exercise pagination with limit=50.

## 4. Responsive FilterDrawer

Extend the existing resize test.

Mobile:

- Open FilterDrawer.
- Select a known filter without applying it.
- Assert staged selection and unchanged URL.

Desktop:

- Resize to 1440px.
- Assert drawer is closed.
- Assert FilterPanel shows applied state only.
- Assert scroll lock, inert state and focus trap are released.

Mobile again:

- Resize to 390px.
- Assert drawer reopens automatically.
- Assert the exact staged selection is preserved.

Verify resize alone does not issue unnecessary product requests.

## 5. ProductPage corrections

Replace the vacuous related-products test with deterministic positive and negative scenarios.

Test actual theme switching through Header:

- Add a product to cart.
- Switch themes without reloading.
- Assert data-theme.
- Assert exact cart quantity and unchanged product URL.
- Assert no unnecessary product refetch.

Verify total backend stock separately from remaining purchase capacity.

Use a product with controlled stock=3:

- Add one item at a time.
- Assert exact cart quantity.
- Assert total stock remains 3.
- Assert remaining selectable quantity decreases.
- Assert cart_limit after the third addition.
- Assert further additions are prevented.
- Assert product is not incorrectly reported as out of stock.

For uppercase heading tests, use case-sensitive exact text assertions where appropriate.

Remove redundant test duplication where it adds no distinct coverage.

## 6. Cross-theme behavioral coverage

Parameterize critical flows across professional, premium and gaming:

- Catalog filtering.
- Catalog pagination.
- Product navigation.
- Add to cart.
- Cart limit.
- Theme state preservation.
- Responsive filter state.

Keep existing Firefox E2E infrastructure.

Do not claim full cross-theme coverage from smoke rendering tests.

## 7. Documentation

Create or update the Phase 6 execution plan:

- Step 60a — E2E Reliability
- Step 61 — Visual Regression Infrastructure
- Step 62 — AI-Assisted Visual Review
- Step 63 — Accessibility Audit
- Step 64 — Performance Testing
- Step 65 — Final Regression and Human Approval

Document stable visual-test data and asset requirements for Step 61.

Update current status and actual test counts in:

- structure/plan.md
- structure/progress.md
- CLAUDE.md

Correct stale roadmap status tables and repository navigation descriptions.

Preserve all historical execution records.

## 8. Validation and independent review

Run:

- npm test
- npm run typecheck
- npm run lint
- npm run build
- npm run test:e2e
- All five Python validators

Invoke both independent Code Reviewer and QA Engineer agents.

QA Engineer must verify that every corrected test actually exercises its stated behavior.

Report exact results, test counts, cross-theme coverage, fixture usage, remaining gaps and reviewer findings.

Create result60a.md.

## Scope restrictions

- No redesign.
- No new business functionality.
- No dependency installation.
- No backend modifications without approval.
- No screenshot baseline creation yet.
- No automatic commits.
- Do not rewrite result60.md.
- Do not begin Step 61 automatically.

Stop after completing Step 60a and await project-owner review.