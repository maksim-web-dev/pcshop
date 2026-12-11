# Step 61 — Visual Regression Infrastructure

**Execution profile: FULL**

## Objective

Establish deterministic, reproducible Playwright visual regression infrastructure for PCShop and generate 36 screenshot candidates for subsequent AI-assisted visual review and human approval.

Phase 5 remains approved and closed.

Do not automatically approve screenshot baselines.

## 1. Context loading

Load the relevant sections of:

- structure/plan.md
- structure/plan_frontend_testing.md
- structure/progress.md
- structure/design/design-baseline.md
- structure/design/responsive-design.md
- structure/steps/phase05-page-development/result60a.md
- CLAUDE.md
- Relevant QA Engineer and Visual Reviewer agent definitions
- Existing Playwright configuration and E2E helpers

Follow existing context-engineering rules.

## 2. Remaining E2E reliability gate

Complete the following focused corrections before starting screenshot capture.

### CatalogPage

- Observe API requests before the first actual filter selection, not during a repeated no-op click.
- Verify no unnecessary product requests during staging and resize.
- Do not rely solely on one requestAnimationFrame to establish absence of asynchronous requests.
- Verify the exact selected filter value is preserved across resize.
- Verify desktop FilterPanel shows applied state only and focus is released from the closed drawer.
- Verify actual Apply produces the expected URL parameter and API request.
- Verify Cancel, Escape and backdrop dismissal discard a genuinely modified draft.
- Add fixture-backed pagination coverage for limit=50.
- Verify default limit omission after actual URL serialization.

### ProductPage

- Add an item, switch themes through Header without reloading, and assert exact cart count and unchanged URL.
- Verify QuantitySelector maximum decreases from 3 to 2 to 1 in the stock=3 fixture test.
- Verify QuantitySelector is absent at cart_limit.
- Wait for the related-products response to settle before asserting the negative scenario.

### Cross-theme coverage

Parameterize critical behavioral flows across all three themes:

- Filtering and pagination.
- Product navigation.
- Add to cart and cart limit.
- Theme switching with state preservation.
- Responsive filter draft.

Reuse existing helpers and avoid redundant tests.

Use contract-compatible fixtures where real seed data is insufficient.

Run targeted tests and invoke the QA Engineer to verify the corrected assertions.

If the reliability gate fails, stop before screenshot capture and report the blocker.

## 3. Visual regression configuration

Use existing Playwright toHaveScreenshot functionality.

Create a separate visual testing configuration or project so visual testing can run independently from functional Firefox E2E tests.

Provide explicit commands for:

- Capturing screenshot candidates.
- Comparing screenshots against approved baselines.
- Generating visual comparison reports.

Do not change the default behavior of the existing functional E2E suite.

Define and document one reference execution environment:

- Operating system or container image.
- Browser and browser version.
- Playwright version.
- Device scale factor.
- Locale and timezone.
- Viewport dimensions.
- Font configuration.

Use Firefox unless a documented conflict with project requirements requires project-owner approval.

No new dependencies without approval.

## 4. Deterministic data and assets

Create a stable test data strategy for all four pages.

Prefer fixed seed data where it provides reliable content. Use typed, contract-compatible API fixtures where necessary.

Requirements:

- Stable product IDs, names, descriptions, prices and stock.
- Stable categories and product types.
- Stable product specification data.
- Stable related products.
- No external randomized images.
- No external image-service dependency.
- Local or deterministically intercepted image assets.
- Isolated browser context and empty cart for each screenshot.

Document the difference between fixture-backed visual testing and real-backend integration testing.

Do not modify production backend data, media architecture or business logic.

Use existing approved image assets where available.

If approved hero or product imagery is missing, report the limitation and use clearly documented deterministic test placeholders. Do not present placeholders as approved production assets.

## 5. Font and rendering stability

Inspect current CDN font configuration.

Ensure visual screenshots are not captured before required fonts load.

Use document.fonts.ready together with explicit checks for expected font availability and successful loading.

Use deterministic font assets where available.

If self-hosting or obtaining new font assets is required, document the proposal and request approval before modifying production font configuration.

Disable animations, transitions and blinking carets during capture.

Wait for page-specific content readiness, not only networkidle or a fixed sleep.

Avoid broad masking of meaningful page content.

## 6. Screenshot matrix

Generate exactly 36 required full-page screenshot candidates.

Themes:

- professional
- premium
- gaming

Pages:

- HomePage
- CatalogPage
- ProductPage
- NotFoundPage

Viewport widths:

- Desktop: 1440px
- Tablet: 768px
- Mobile: 390px

Use existing approved viewport heights where defined. Otherwise document the chosen heights as test configuration decisions.

Set the theme before application initialization where practical.

For each screenshot:

- Assert the expected data-theme.
- Assert the expected page heading.
- Wait for required content and images.
- Assert the intended content state.
- Ensure scroll position is at the top.
- Capture a full-page screenshot.

Capture meaningful populated page states. Do not use loading or error states as substitutes for content screenshots.

Use consistent naming:

- professional/home/1440.png
- professional/catalog/768.png
- gaming/product/390.png

Follow the baseline storage conventions in structure/plan_frontend_testing.md, documenting any necessary candidate-only directory.

## 7. Candidate and baseline separation

Screenshot candidates are not approved regression baselines.

Keep unapproved candidates separate from approved snapshots.

Ensure the comparison command cannot silently create or replace approved baselines.

If baselines are missing, report that comparison is not yet available.

Never automatically update approved snapshots in CI or during routine test runs.

Document the workflow:

1. Candidate capture.
2. AI-assisted visual review.
3. Correction of identified visual defects.
4. Human approval.
5. Baseline establishment.
6. Subsequent regression comparison.

Do not execute steps requiring human approval.

## 8. Reproducibility verification

Capture the complete screenshot matrix twice in the same reference environment.

Compare both runs.

Report:

- Number of identical screenshots.
- Number of differing screenshots.
- Pixel difference measurements.
- Causes of instability.
- Any proposed comparison tolerance and its justification.

Do not hide nondeterminism using excessive pixel-difference thresholds.

Do not claim reproducibility when screenshots differ without explanation.

## 9. Visual review manifest

Create a manifest containing all 36 screenshot candidates.

For each entry record:

- Theme.
- Page.
- Viewport.
- Screenshot path.
- Data source.
- Relevant approved design reference.
- Capture status.
- Reproducibility status.
- Known limitations.

Prepare this manifest as input for Step 62.

Do not perform the full Stitch design review in this step.

## 10. Validation

Run and report actual results of:

- npm test
- npm run typecheck
- npm run lint
- npm run build
- Full functional Playwright E2E suite
- Visual screenshot candidate capture
- Screenshot reproducibility verification
- All five Python validators

Invoke independent Code Reviewer and QA Engineer agents.

Report actual test results, including failures and environment blockers.

## 11. Execution records

Create:

structure/steps/phase06-ai-quality-assurance/result61.md

Include:

- E2E reliability gate results.
- Visual testing architecture.
- Changed files.
- Reference environment.
- Fixture and asset strategy.
- Font readiness.
- Screenshot matrix.
- Screenshot manifest path.
- Reproducibility measurements.
- Validation results.
- Independent reviewer findings.
- Remaining blockers.
- Instructions for reproducing screenshot capture.

Update:

- structure/plan.md
- structure/progress.md
- CLAUDE.md

Correct stale roadmap status tables, test counts and repository navigation descriptions.

Preserve previous prompt and result files in their existing locations.

## Scope restrictions

- No redesign.
- No unrelated production code changes.
- No backend modifications.
- No new dependencies without approval.
- No original Stitch artifact modifications.
- No approved baseline creation without explicit human approval.
- No automatic commits.
- Do not begin Step 62 automatically.

Stop after completing Step 61 and await project-owner review.