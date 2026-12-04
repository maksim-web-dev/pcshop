# Task 3.6 — Frontend Foundation Validation

Act as the PCShop main Claude Code orchestrator.

Complete the final validation and hardening of Phase 3 — Frontend Foundation. Focus on executable evidence, targeted corrections and readiness for production component development.

## 1. Context and agent selection

Read CLAUDE.md, project.md, plan_frontend.md, plan_frontend_testing.md, progress.md, technical-debt.md, result35.md and relevant Design System specifications.

Inspect actual frontend, backend, shared types, Dockerfiles, Docker Compose configuration, Makefile and dependency lockfiles.

Use the implement-page orchestration skill and relevant specialized skills.

Delegate scoped tasks to:

- frontend-architect: dependency and infrastructure compatibility.
- design-system-architect: token validation.
- frontend-developer: authorized corrections.
- code-reviewer: source and configuration review.
- visual-reviewer: browser verification.
- qa-engineer: test execution and final verification.

Do not involve every agent in every subtask.

Record actual invocation evidence and use structured handoffs.

## 2. Correct remaining API infrastructure issues

Independent inspection of backend source confirmed:

- Six GET endpoints.
- UUID request validation.
- Single-value dynamic parameters combined using AND.
- qs parsing with allowDots.
- Decimal product prices.
- Active-only product list responses.
- Product detail responses may include inactive products.
- Default sorting: createdAt ascending.
- Backend pagination limit accepts integers from 1 to 100.
- Validation errors may include a details field.

Correct the following:

1. Include actual backend sorting defaults in canonical product filter normalization so equivalent requests share a cache key.
2. Document the frontend limit policy of 10, 20, 50 and 100 as a UI restriction, not a backend restriction.
3. Handle invalid productTypeId and categoryId in list queries and URL state consistently with the actual API contract.
4. Preserve meaningful invalid-request error behavior.
5. Review UUID validation compatibility with the backend Zod validator.
6. Encode dynamic endpoint path segments safely.
7. Preserve optional validation error details where useful, using safe TypeScript types.
8. Verify pagination reset behavior when applicable query parameters change.

Add targeted regression tests.

Do not modify backend business logic or API contracts.

## 3. Correct Component Showcase defects

Independent source inspection identified references to --color-action-primary in:

- tokenDiagnostic.tsx
- ShowcaseNav.tsx
- ComponentDetail.tsx

The canonical token is --color-action-primary-bg.

Audit and correct undefined token references, including --radius-btn if it is not defined.

Ensure the diagnostic fixture demonstrates the actual Gaming action gradient.

Improve responsive Showcase layout:

- The current fixed 220px sidebar occupies more than half of the 390px mobile viewport.
- ComponentDetail also has a fixed 200px controls panel.
- Use a simple responsive navigation and stacked controls layout on narrow viewports.
- Preserve desktop usability.
- Do not implement the production NavigationDrawer merely for the development tool.

Correct active navigation tracking for wildcard showcase routes.

Ensure scenario selection remains valid when navigating between component entries.

Reject malformed showcase paths appropriately.

Improve isolated theme previews:

- Verify exact expected computed colors, not only non-transparent backgrounds.
- Verify representative typography, action backgrounds, border and component tokens.
- Test under different global themes.
- Ensure nested theme scopes do not accidentally inherit Gaming-only token values.
- Preserve global Zustand state and localStorage.

Add browser tests for actual content usability and unintended horizontal overflow at 390px, 768px and 1440px.

Distinguish intentionally scrollable preview containers from unintended page overflow.

## 4. Complete CSS implementation validation — TD-11

Extend the existing validate_css_tokens.py and reuse token_resolver.py.

The current validator checks required semantic tokens primarily in professional.css, uses globally known token names for reference validation and does not compare all effective values to canonical specifications.

Implement validation of:

- Primitive names and values.
- Required declarations in every theme.
- Effective semantic values for each theme.
- Component token defaults.
- Theme-specific component overrides.
- Applicable responsive overrides.
- Undefined references within effective theme scopes.
- Circular references across applicable token layers.
- Duplicate declarations in equivalent scopes.
- Static var(--...) references in frontend CSS and TSX.

Compare values with authoritative Markdown specifications.

Normalize insignificant whitespace and equivalent supported color representations.

Document the supported restricted CSS grammar.

Avoid creating another independent manually maintained token registry.

Add actual negative CLI regression tests for:

1. Premium background referencing the text color.
2. Missing required Premium background token.
3. Premium header height changed from 72px to 73px.
4. Missing Gaming required semantic token.
5. Incorrect existing primitive value.
6. Undefined token reference in TSX.
7. Cross-scope circular reference.

Use temporary fixtures.

Verify that each mandatory failure produces a non-zero exit code.

Preserve valid multiline shadows and valid theme-specific overrides.

Address TD-02 component catalog token references where practical. Distinguish active tokens from rejected proposals and illustrative examples.

Mark TD-11 resolved only after the independently identified false-pass cases are detected.

## 5. Review dependency security

Run fresh:

- npm audit --json
- npm audit --omit=dev --json

Save both reports as Step 36 artifacts.

Inspect actual advisories, affected versions, dependency paths and vulnerable functionality.

Review:

- Vite.
- Vitest.
- Tinypool.
- React Router.
- Other affected dependencies.

Apply compatible, authorized non-breaking security fixes.

For necessary major migrations:

- Identify a compatible version combination.
- Verify Node.js and peer dependency requirements.
- Explain the required configuration or source changes.
- Prepare a concise migration proposal.
- Obtain project owner approval before applying an unapproved major upgrade.

Preserve React 18 and TailwindCSS 3.4.x.

Do not use npm audit fix --force, --force or --legacy-peer-deps to hide problems.

Do not upgrade backend dependencies as part of frontend hardening.

Run fresh audits after authorized fixes.

Do not recommend public deployment while relevant unresolved critical or high vulnerabilities remain.

## 6. Validate Node.js and Docker compatibility

Inspect frontend package.json, package-lock.json and Dockerfile.

Verify the actual installed Node.js requirements for the complete dependency tree.

Ensure the frontend runtime and Docker image are compatible.

Check:

- Docker daemon availability.
- Docker Compose configuration.
- Frontend image build.
- Backend image build or existing compatible image.
- PostgreSQL health.
- Container networking.
- Browser-accessible API URL.
- Frontend dev server binding.
- Dependency volumes and lockfile consistency.

Use the existing project startup conventions.

Start only the services required for validation.

Do not delete existing volumes or reset databases.

Do not expose secrets in reports.

If Docker is unavailable, report the exact blocker and preserve the real integration gate as BLOCKED.

## 7. Verify real backend integration

Use the actual running Fastify backend and PostgreSQL database.

Verify /health and all six supported GET endpoints.

Use existing seeded records and retrieve real identifiers dynamically.

If seed data is missing, inspect the existing migration and seed workflow before requesting any necessary non-destructive setup action.

Verify:

- Product types.
- Categories and product type filtering.
- Category details and parameter metadata.
- Parameter values.
- Product list.
- Product details.
- Pagination metadata.
- Search.
- Ascending and descending price sorting.
- Multiple distinct single-value filters.
- Empty successful responses.
- Invalid UUID handling.
- Missing-resource responses.
- Active product filtering.
- Decimal price serialization.

Do not modify existing products merely to manufacture test conditions.

Verify actual response shapes against frontend DTOs.

Record HTTP status codes and sanitized representative response evidence.

Run existing backend integration tests only against the designated test database.

Do not execute destructive tests against an existing development database.

## 8. Verify frontend-to-backend browser integration

Open the real development API Inspector at /dev/api.

Use actual backend responses, not intercepted mocks, for this verification.

Confirm:

- Real product types render.
- Real categories render.
- Products load successfully.
- Product details load successfully.
- No relevant CORS or startup errors.
- Actual API request paths are correct.

Switch through all three themes after successful queries settle.

Verify:

- Current route remains unchanged.
- Local React state remains unchanged.
- Existing loaded data remains visible.
- Theme switching does not independently cause additional API requests.

Record real request counts or network evidence.

Keep real backend smoke tests separate from deterministic mocked tests.

If real backend execution is blocked, do not mark integration as verified.

## 9. Validate font integration — TD-10

Review the four approved font families and weights.

Where reliable licensed assets are available:

- Self-host appropriate WOFF2 files.
- Preserve font family and weight requirements.
- Include license notices.
- Use font-display: swap.
- Remove external Google Fonts requests.
- Load active-theme fonts when needed.
- Preserve appropriate fallback fonts.

Verify actual browser font availability and network requests.

Investigate reported Rajdhani glyph warnings.

Do not introduce new fonts or copy assets from Stitch exports.

If font assets cannot be retrieved reliably, preserve TD-10 as open and document the blocker.

## 10. Review remaining design decisions

Review the current technical debt and canonical specifications.

Prepare an approval checklist for unresolved decisions:

- D8 / TD-05: Currency and price formatting.
- TD-06: Gaming desktop ProductGrid columns.
- TD-07: FilterSection single-value selection contract.
- TD-08: FilterChip token conflicts.
- TD-09: Professional FilterPanel width.
- C-01: Professional page maximum width.
- C-02: Gaming page maximum width.
- C-03: Gaming badge radius.

Distinguish actual backend constraints from visual design choices.

For TD-07, preserve the verified single-value API semantics.

Do not silently approve new visual values.

Record recommended decisions, affected specifications and implementation dependencies.

## 11. Execute browser-stage design validation

Review all seven existing IMPL_VERIFY checks.

Perform only those checks whose required implementation and browser scenario currently exist.

Record the exact component, theme, state, viewport, expected result and observed evidence.

Use Playwright MCP and deterministic browser assertions where applicable.

Do not claim verification of unimplemented Header, ProductCard, FilterChip, FilterDrawer or other production components.

Preserve untestable checks as pending for their actual implementation stages.

Do not claim full WCAG compliance.

## 12. Execute complete validation

Run and record actual commands and exit codes:

Frontend:

- npm ci
- npm run typecheck
- npm run lint
- npm test
- npm run build
- npm run test:e2e

Design validation:

- python3 token_resolver.py
- python3 validate_contrast.py
- python3 validate_css_tokens.py --strict
- python3 test_validation.py -q
- Any newly added validator regression tests.

Infrastructure:

- Frontend Docker image build.
- Docker Compose runtime validation.
- Real backend API smoke tests.
- Safe backend integration tests where prerequisites exist.

Do not force results to match historical test counts.

Resolve React act warnings and relevant runtime errors.

Verify the production build excludes development-only routes, showcase modules and fixtures.

Test unknown production routes using the actual production build.

## 13. Perform final visual review

Use the visual-reviewer subagent and actual Playwright MCP browser tools.

Inspect:

- Component Showcase desktop, tablet and mobile layouts.
- ThemeSwitcher icon and list scenarios.
- Exact isolated theme diagnostic colors.
- TokenPreview.
- Real API Inspector if backend is available.

Capture selected evidence under:

structure/steps/phase03-frontend-foundation/artifacts/step36/

Record viewport and PNG dimensions separately.

Record relevant console and network observations.

Do not classify these diagnostic screenshots as production page visual regression baselines.

## 14. Final code review and QA

Delegate independent source review to code-reviewer.

Review:

- API contract alignment.
- Query cache normalization.
- Theme management.
- Showcase responsiveness.
- Token references and validation.
- Dependency security.
- Docker compatibility.
- Test quality.
- Production exclusion.
- Scope compliance.

Use a maximum of two correction iterations.

Delegate final verification to qa-engineer.

Classify each result as VERIFIED, PARTIAL, BLOCKED or NOT_TESTED.

Do not confuse configuration inspection with successful runtime execution.

## 15. Prepare Phase 3 closure

Create:

structure/ai/phase03-summary.md

Include:

- Steps 31–36.
- Implemented frontend architecture.
- Actual dependencies.
- Theme management.
- API integration.
- Component Showcase.
- Test inventory and actual results.
- Security status.
- Docker integration status.
- Remaining technical debt.
- Skill and agent execution evidence.
- Readiness for Phase 4.

Update CLAUDE.md, progress.md, plan.md, plan_frontend.md, plan_frontend_testing.md, environment.md and technical-debt.md.

Correct historical count discrepancies in current summaries using actual latest results.

Use npm run typecheck as the comprehensive frontend typechecking command.

Preserve historical execution reports.

## 16. Prepare Phase 4 implementation roadmap

Use the authoritative 43-component inventory and dependency graph.

Define implementation batches in dependency order:

- Shared UI primitives.
- Application shell.
- Product and catalog components.
- Page sections.

Preserve the existing ThemeSwitcher implementation.

Each future component task must include:

- Relevant specification.
- Actual React implementation.
- Showcase registration.
- Relevant unit tests.
- Three-theme verification.
- Responsive and accessibility checks where applicable.
- Review and bounded correction loop.

Do not implement additional production components during Step 36.

Create a concise proposed Phase 4 roadmap without generating every future prompt.

## 17. Prepare human approval

Create:

structure/steps/phase03-frontend-foundation/prompt36_human_approval.md

Mark it as awaiting actual project owner approval.

Include:

- Verified Foundation deliverables.
- Outstanding blockers.
- Security migration decisions, if any.
- Deferred production-only design checks.
- Unresolved visual and currency decisions.
- Proposed Phase 4 authorization.

Do not fabricate approval or automatically close mandatory unresolved quality gates.

## 18. Save execution report

Create:

structure/steps/phase03-frontend-foundation/result36.md

Include actual implementation corrections, commands, test results, screenshots, API evidence, security findings, agent execution evidence, changed files, unresolved blockers and Phase 4 readiness.

Report the actual completion status.

## Constraints

- Validate and harden the existing frontend foundation.
- Preserve React 18 and TailwindCSS 3.4.x.
- No unauthorized major dependency upgrades.
- No new production UI components.
- No production page implementation.
- No cart implementation.
- No backend contract changes.
- No destructive database operations.
- No unapproved design changes.
- No fabricated test, agent or browser evidence.
- No commits or pushes without explicit authorization.
- Use English for code and documentation.

Stop after Step 36 and the Phase 3 closure recommendation.

Do not start Phase 4 automatically.