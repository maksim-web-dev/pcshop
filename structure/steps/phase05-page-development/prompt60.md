# Step 60 — Phase 5 Closure and QA Foundation

**Execution profile: FULL**

Execute only after explicit project-owner approval of Phase 5.

## Objective

Close Phase 5, establish the Phase 6 QA execution plan, and eliminate false-positive E2E tests before creating visual regression baselines.

## 1. Phase 5 closure

Load:

- structure/plan.md
- structure/progress.md
- structure/plan_frontend_testing.md
- structure/steps/phase05-page-development/result59b.md
- CLAUDE.md
- Relevant QA workflows and agent definitions

Record the actual project-owner approval.

Update the current roadmap status in plan.md, progress.md and CLAUDE.md.

Correct stale test counts and repository navigation descriptions.

Create the Phase 6 execution plan covering Steps 60–65:

- Step 60 — QA Foundation & E2E Hardening
- Step 61 — Visual Regression Infrastructure
- Step 62 — AI-Assisted Visual Review
- Step 63 — Accessibility Audit
- Step 64 — Performance Testing
- Step 65 — Final Regression & Human Approval

## 2. E2E audit

Invoke the QA Engineer Agent to audit existing E2E tests.

Identify:

- Conditional assertions that allow tests to pass without executing the intended behavior.
- Incorrect test setup.
- Missing assertions.
- Tests that do not verify their stated purpose.
- Timing-dependent or nondeterministic behavior.

Prioritize CatalogPage and ProductPage tests.

## 3. Theme testing corrections

The theme persistence contract uses raw strings in localStorage, not JSON envelopes.

Correct all invalid theme initialization.

Every theme-specific test must assert the expected data-theme attribute.

Use actual ThemeSwitcher interactions when testing theme switching.

Verify:

- Applied filters remain unchanged.
- Pagination remains unchanged.
- Cart state remains unchanged during SPA navigation and theme switching.
- Product route remains unchanged.
- Theme switching does not trigger unnecessary API requests.
- Theme persists after browser reload.

Do not treat cart persistence across browser reload as an approved requirement unless specified.

## 4. CatalogPage E2E hardening

Remove conditional success paths from critical scenarios.

Use deterministic seed data or explicitly documented API fixtures.

Verify:

- URL limit=50 survives sorting, pagination and filter changes.
- Default limit=12 is omitted from the URL.
- FilterDrawer staging does not modify URL or trigger a filtered product query.
- Apply updates the exact expected URL parameter and API request.
- Cancel, Escape and backdrop dismissal discard the draft.
- Mobile → desktop → mobile resize preserves the selected draft filter.
- Desktop FilterPanel displays only applied filters.
- Scroll lock, inert and focus trap are released on desktop transition.
- Resize alone does not generate unnecessary API requests.

Complete the defensive matchMedia guard in CatalogPage.

## 5. ProductPage E2E hardening

Verify actual behavior rather than page visibility alone:

- Cart quantity increases after adding a product.
- Cart state survives SPA navigation.
- Cart state survives theme switching.
- Total backend stock is displayed separately from remaining purchase capacity.
- Cart limit prevents additional purchases without reporting false out-of-stock status.
- Related products are actually rendered when available.
- Gaming-specific presentation is verified with the active theme explicitly asserted.

## 6. Cross-theme coverage

Establish reusable Playwright helpers or fixtures for:

- professional
- premium
- gaming

Run critical CatalogPage and ProductPage scenarios in all three themes.

Keep the existing Firefox regression suite.

Report the actual test matrix and coverage. Do not claim cross-theme coverage solely from the total test count.

## 7. QA tooling assessment

Inspect existing infrastructure for:

- Visual regression testing.
- Deterministic seed data.
- Stable image assets.
- Font loading.
- axe-core integration.
- Lighthouse production-build testing.

Document any required dependencies and request approval before installation.

Note that Lighthouse requires a Chromium-compatible execution environment.

Do not capture or approve visual regression baselines in this step.

## 8. Validation

Run:

- Frontend unit tests.
- Full TypeScript typecheck.
- ESLint.
- Production build.
- Full Playwright regression suite.
- Cross-theme critical-flow tests.
- All five Python validators.

Invoke the independent Code Reviewer and QA Engineer agents.

Report actual results, failed checks and environment blockers.

## 9. Execution records

Create result60.md with:

- Phase closure status.
- E2E audit findings.
- Corrections implemented.
- Changed files.
- Actual test results.
- Cross-theme coverage matrix.
- Independent reviewer findings.
- QA tooling readiness.
- Remaining technical debt.

Update progress.md and CLAUDE.md.

## Scope restrictions

- No unrelated business functionality.
- No backend changes without explicit approval.
- No dependency installation without approval.
- No visual baseline approval.
- No automatic commits.
- Preserve historical execution records.
- Do not begin Step 61 automatically.

Stop after completing Step 60 and await project-owner review.