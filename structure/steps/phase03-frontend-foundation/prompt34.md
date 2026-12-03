# Task 3.4 — Routing and Data Infrastructure

Act as the PCShop main Claude Code orchestrator.

Implement the shared frontend routing and server-state infrastructure using the existing React 18, TypeScript, React Router, Axios, TanStack Query and Zustand architecture.

## 1. Read project context

Read:

- CLAUDE.md
- structure/project.md
- structure/plan_frontend.md
- structure/plan_frontend_testing.md
- structure/progress.md
- structure/design/pages/ specifications
- structure/design/components/product-and-catalog.md
- structure/ai/technical-debt.md
- structure/steps/phase03-frontend-foundation/result33.md

Inspect actual frontend, backend and shared source files.

Inspect backend routes, controllers, validation schemas, services, response serialization, error handling and shared TypeScript definitions.

Do not assume that the documentation alone proves the actual backend contract.

## 2. Activate skills and delegate tasks

Use the implement-page orchestration skill.

Use react-component expertise for frontend architecture and tests.

Select:

- frontend-architect
- frontend-developer
- code-reviewer
- qa-engineer

Use design-system-architect or visual-reviewer only when a specific requirement justifies their involvement.

Record actual Skill invocation and Agent delegation evidence.

Use structured handoffs and foreground execution where required.

Do not simulate subagent execution.

## 3. Address targeted Step 33 findings

### CSS validator

Record the following independently reproduced limitations:

- Replacing Premium --color-bg-page with var(--color-text-primary) produces PASS.
- Removing Premium --color-bg-page produces PASS.
- Changing Premium --header-height-desktop from 72px to 73px produces PASS.

All three negative scenarios returned exit code 0.

The validator does not fully compare effective CSS values with authoritative specifications.

Create a technical debt entry and schedule the remaining implementation validation improvements for Step 36.

Do not redesign the CSS validator during this task.

### ThemeSwitcher

Review the current aria-controls lifecycle and focus behavior.

Ensure that ARIA relationships reference appropriate elements.

Verify Tab and Shift+Tab behavior when the icon popover is open.

Correct React act() warnings in the existing tests.

Preserve approved visual values and component variants.

### Node.js compatibility

The current frontend engine range is >=24.0.0, but the installed jsdom version requires a more restrictive Node.js range.

Verify the actual lockfile engine requirements.

Align the supported frontend runtime with the existing Node 24.15.0 Docker image.

Do not change backend runtime requirements.

### Documentation

Correct stale frontend status and theme architecture statements.

Use actual paths and package scripts.

Do not modify historical execution reports.

## 4. Review React Router security before routing implementation

Inspect the saved Step 33 audit reports.

Execute a fresh npm audit and production-only audit.

Investigate the documented React Router vulnerabilities using actual package metadata and advisory information.

Determine:

- Affected installed versions.
- Relevant vulnerable functionality.
- Applicability to the current client-side React application.
- Available compatible fixes within React Router 6.x.
- Whether migration to React Router 7 is required.

Apply verified non-breaking fixes where available.

Do not execute npm audit fix --force.

Do not perform an unauthorized major migration.

If no compatible fix exists, prepare a concise migration proposal and document the unresolved security risk.

Continue local routing development with the approved version only if the limitation is explicitly recorded.

Do not consider unresolved high-severity production vulnerabilities acceptable for public deployment.

Preserve Vite and Vitest security migration work for Step 36.

## 5. Verify backend API contracts

Inspect and verify these endpoints:

- GET /api/product-types
- GET /api/categories
- GET /api/categories/:id
- GET /api/products
- GET /api/products/:id
- GET /api/categories/:id/parameters/:key/values

For each endpoint document:

- Path.
- Supported query parameters.
- Required and optional parameters.
- Request validation.
- Response shape.
- Nullable fields.
- Error response shape.
- HTTP status codes.
- Pagination behavior.
- Actual identifier types.
- Price serialization.
- Active and inactive product behavior.

Verify actual backend handling of malformed IDs and missing resources.

Do not invent API fields or endpoints.

Resolve documentation differences by reporting actual evidence.

Do not modify backend contracts.

## 6. Define frontend TypeScript API contracts

Reuse existing shared types where practical.

Inspect shared/ and its compatibility with the frontend build.

Avoid unnecessary duplicate DTO definitions.

Define missing frontend-specific types only where required.

Cover:

- ProductType.
- Category.
- CategoryParameter.
- Product.
- Product details.
- ProductParameter.
- Paginated product responses.
- Pagination metadata.
- Product query parameters.
- API error responses.

Preserve:

- UUID identifiers as strings.
- Decimal prices in their actual serialized format.
- Nullable fields.
- Dynamic category parameters.
- Raw parameter values.

Do not convert all prices to floating-point numbers merely for convenience.

Do not implement currency formatting until D8 is resolved.

Use strict TypeScript without any.

Do not create a runtime dependency on Prisma-generated backend code.

Ensure shared type imports work with the existing Docker build context.

If the current Docker build context prevents shared imports, report and resolve the frontend-specific integration issue without copying authoritative types unnecessarily.

## 7. Implement the Axios client

Create the shared Axios client under the appropriate services directory.

Requirements:

- Base URL from the verified VITE_API_URL convention.
- Correct handling of the /api path prefix.
- No duplicated /api prefix.
- Explicit request timeout.
- AbortSignal support.
- Typed request and response boundaries.
- Consistent error normalization.
- No hidden automatic mutation retries.
- No sensitive data logging.

Inspect actual local and Docker environment configuration.

Distinguish a browser-accessible backend URL from a Docker-internal hostname.

Do not use a Docker service hostname in browser-side Axios requests unless a verified proxy provides that resolution.

Do not introduce authentication interceptors when authentication is not implemented.

Do not silently swallow errors.

## 8. Implement API services

Create typed service functions for:

### Product types

- getProductTypes

### Categories

- getCategories
- getCategory
- getCategoryParameterValues

### Products

- getProducts
- getProduct

Use actual endpoint paths and supported parameters.

Support request cancellation through AbortSignal.

Keep API service functions independent of React rendering and themeStore.

Do not implement unsupported write operations.

Do not create cart API, wishlist API or recommendation API.

Do not implement fake server-side functionality.

## 9. Implement product query parameter serialization

Create a deterministic serializer for supported product-list queries.

Verify actual backend behavior for:

- productTypeId.
- categoryId.
- search.
- params.key=value.
- sortBy.
- sortDir.
- page.
- limit.

Use exact parameter names expected by Fastify.

Preserve raw parameter values such as ram=32 rather than display labels such as 32 GB.

Support one value per dynamic parameter.

Do not introduce multi-select values unless the actual backend supports them and the project owner approves the change.

Support multiple distinct parameter keys according to actual backend AND semantics.

Correctly encode spaces and special characters.

Omit unsupported or absent parameters.

Validate or normalize pagination defaults.

Use the same normalized parameters for the request and its query key.

Do not create unsupported price-range filters.

## 10. Implement TanStack Query infrastructure

Inspect the existing QueryClient in main.tsx.

Create a reusable configuration module where appropriate.

Requirements:

- One QueryClient per application lifecycle.
- Separate QueryClient instances for isolated tests.
- Explicit staleTime and retry policies.
- Avoid retries for confirmed non-retryable client errors.
- Appropriate handling of network and server errors.
- Cancellation support.
- No dependency on active theme.

Do not recreate QueryClient when the theme changes.

Document cache lifetime and automatic refetch behavior.

Do not describe theme switching as disabling normal focus-driven or stale-data refetch policies.

## 11. Implement query keys and hooks

Create stable query key factories.

Implement typed hooks for:

- useProductTypes.
- useCategories.
- useCategory.
- useCategoryParameterValues.
- useProducts.
- useProduct.

Use the actual installed TanStack Query version.

Requirements:

- Canonical normalized query parameters.
- Consistent query key structure.
- Appropriate enabled conditions for dependent queries.
- AbortSignal forwarding.
- No theme identifiers in query keys.
- No duplicated server state in Zustand.
- Explicit loading, success, error and empty-state semantics.

Use appropriate pagination placeholder behavior where applicable.

Do not fetch category parameter values before required identifiers are available.

Do not fetch product details for an invalid or missing route identifier.

## 12. Implement routing infrastructure

Inspect approved page routes and navigation requirements.

Create the route configuration for:

- HomePage.
- CatalogPage.
- ProductPage.
- NotFoundPage.

Use actual approved URL conventions.

Create minimal typed page placeholders with accessible headings.

Use React.lazy and Suspense where appropriate.

Preserve existing BrowserRouter and QueryClientProvider ownership.

Do not create duplicate router providers.

Keep routing independent of theme changes.

Support:

- Direct navigation.
- Browser Back and Forward.
- Product route parameters.
- Unknown-route fallback.
- Search parameter preservation.
- Appropriate navigation links.

Do not implement the complete approved page designs.

Do not implement full Header or Footer.

## 13. Implement catalog URL state utilities

Use URL search parameters as the authoritative applied catalog state.

Support verified:

- Product type.
- Category.
- Search.
- Parameter filters.
- Sorting.
- Pagination.

Create reusable typed parsing and serialization functions.

Normalize invalid values.

Preserve meaningful navigation history.

Reset page to 1 when applied filters, search, category or sort changes where required by the approved specification.

Do not reset pagination merely because the theme changes.

Support single-value parameter selection.

Keep raw API values separate from user-visible labels.

Do not implement FilterPanel or FilterDrawer UI during this task.

Preserve the future distinction between applied URL state and mobile drawer draft state.

Record TD-06 and TD-07 documentation inconsistencies.

For filter selection, use the verified backend single-value semantics.

Do not resolve unrelated visual token conflicts automatically.

## 14. Define API error handling

Distinguish:

- Network failure.
- Timeout.
- Cancellation.
- Invalid request.
- Missing resource.
- Inactive product.
- Server error.
- Empty successful result.

Do not classify every API failure as a 404.

Product responses with isActive=false must follow the approved frontend not-found behavior when supported by the actual contract.

Preserve server errors for an appropriate retry experience.

Do not implement a full production ErrorState component yet.

Create reusable error handling infrastructure only where useful.

## 15. Create a development-only API inspection screen

Create a small isolated diagnostic interface.

It may display:

- Product type list.
- Category list.
- A paginated product response.
- Selected product details.
- Loading state.
- Empty state.
- Error state.
- Current query parameters.
- Current theme.

Use actual query hooks.

Include the existing ThemeSwitcher.

Include a temporary React input or counter whose state can be tested across theme transitions.

Do not build the production HomePage or CatalogPage.

Ensure the diagnostic interface is not exposed through production navigation or production routes.

Preserve the existing development-only TokenPreview, using an appropriate separate development route if necessary.

Update existing smoke tests to use the correct development paths.

Avoid duplicating query providers or theme stores.

## 16. Add unit and integration tests

Create appropriate Vitest tests for:

### API request serialization

- Correct endpoint paths.
- Correct query parameter names.
- Dynamic parameter encoding.
- Special characters.
- Default pagination.
- Invalid pagination.
- Optional query parameter omission.
- Single-value filter semantics.

### API service behavior

- Successful responses.
- Typed response handling.
- Network errors.
- HTTP errors.
- Cancellation.

### Query infrastructure

- Stable query keys.
- Query key differences for different filters.
- Equivalent normalized parameters produce equivalent keys.
- Dependent query enabled conditions.
- Error and retry policy.
- Cache reuse.

### URL state

- Parsing.
- Serialization.
- Invalid parameter normalization.
- Page reset rules.
- Preservation of unrelated applicable URL state.

### Routing

- Supported routes.
- Product route parameters.
- Unknown-route fallback.

Use isolated mocks or the existing test infrastructure.

Do not add unrelated mocking libraries without justification.

Distinguish mocked API tests from actual backend integration tests.

Do not require snapshot tests for all components.

## 17. Verify real theme-state preservation

The previous E2E test used a window variable to represent unrelated UI state.

Replace or supplement it with actual observable React state.

Verify that switching themes preserves:

- Current route.
- URL search parameters.
- A temporary React input or counter.
- Existing QueryClient instance.
- Existing relevant cached query data.

Verify that theme changes do not cause new API requests solely because of the active theme.

Use a fresh isolated test context and controlled query stale-time/refetch settings where needed.

Count actual relevant HTTP requests.

Distinguish ordinary navigation or focus-driven refetch behavior from a theme-driven request.

Do not claim production cart or filter UI state preservation before those components exist.

## 18. Verify actual backend integration

Inspect the existing Docker Compose and backend startup conventions.

If backend and PostgreSQL are available, start or use the authorized development environment.

Use existing seeded data.

Verify actual browser-accessible requests to the supported endpoints.

Record:

- Actual backend base URL.
- HTTP status codes.
- Response structure.
- Product and category counts where relevant.
- Pagination.
- Search.
- Sorting.
- Parameter filtering.
- Missing-resource behavior.

Do not modify backend data unnecessarily.

Do not execute destructive database resets.

If backend infrastructure is unavailable:

- Execute deterministic mocked integration tests.
- Record the exact runtime blocker.
- Mark real backend integration BLOCKED.

Do not claim real backend verification based on mock responses.

## 19. Execute Playwright verification

Create appropriate browser tests for:

- Supported route navigation.
- Direct route access.
- Browser Back and Forward.
- Unknown-route handling.
- Catalog URL state.
- API loading, success, empty and error behavior.
- Theme switching while preserving route and React state.
- Theme switching while preserving server-state cache.
- No theme-driven request duplication.

Use clearly identified mocked API fixtures for deterministic browser tests.

Where actual backend infrastructure is available, execute separate real backend smoke tests.

Use Playwright MCP to inspect the development-only API screen.

Capture representative screenshots and actual console evidence.

Store artifacts under:

structure/steps/phase03-frontend-foundation/artifacts/step34/

Do not classify these screenshots as production design baselines.

## 20. Execute validation

Run actual supported commands:

- npm run typecheck
- npm run lint
- npm test
- npm run build
- npm run test:e2e

Run existing Python design validators.

Record actual commands, exit codes, test counts and warnings.

Verify dependency compatibility.

Verify development-only inspection screens are excluded from the production route configuration and production bundle.

Save fresh npm audit reports.

Do not claim a test passed without executing it.

## 21. Delegate code review

Delegate actual source review to code-reviewer.

Review:

- Backend contract alignment.
- DTO typing.
- Request serialization.
- Axios configuration.
- Error handling.
- Cancellation.
- Query key design.
- QueryClient lifecycle.
- URL state ownership.
- Routing architecture.
- Theme independence.
- Security limitations.
- Test quality.
- Scope compliance.

Use the existing bounded correction loop, maximum two iterations.

Repeat affected checks after corrections.

Report unresolved mandatory failures.

## 22. Delegate QA validation

Ask qa-engineer to verify:

- API service contracts.
- Actual executed tests.
- Query key consistency.
- URL parsing and serialization.
- Route handling.
- Cache behavior.
- React state preservation.
- Theme-independent requests.
- Backend runtime verification status.
- Production exclusion of development-only screens.

Distinguish VERIFIED, PARTIAL, BLOCKED and NOT_TESTED.

Do not equate mock integration tests with a running backend.

## 23. Update documentation

Update:

- CLAUDE.md
- structure/progress.md
- structure/plan_frontend.md
- structure/plan_frontend_testing.md
- structure/ai/environment.md
- structure/ai/technical-debt.md

Record actual source paths, API contracts, route configuration and validation commands.

Record remaining:

- TD-02 component reference validation.
- TD-03 browser-dependent checks.
- TD-05 currency convention.
- Catalog-specific design conflicts.
- TD-10 font self-hosting.
- CSS implementation validator limitations.
- Dependency security risks.
- Docker and backend runtime verification status.

Do not silently mark unresolved technical debt as completed.

## 24. Save execution report

Create:

structure/steps/phase03-frontend-foundation/result34.md

Include:

1. Task objective.
2. Actual Skill and Agent invocation evidence.
3. Step 33 findings and targeted corrections.
4. Verified backend contracts.
5. TypeScript DTO architecture.
6. Axios configuration.
7. API service implementation.
8. Query key architecture.
9. QueryClient configuration.
10. URL state architecture.
11. Route configuration.
12. Error handling.
13. Development-only API inspection screen.
14. Actual automated test results.
15. Real versus mocked backend integration evidence.
16. Theme-state and cache preservation evidence.
17. Playwright MCP artifacts.
18. Security audit findings.
19. Code review and correction results.
20. QA results.
21. Created and modified files.
22. Remaining blockers.
23. Readiness for Step 35.
24. Actual task completion status.

## 25. Constraints

- Implement routing and data infrastructure only.
- Preserve React 18 and TailwindCSS 3.4.x.
- Do not implement complete production pages.
- Do not implement ProductCard, FilterPanel or other unrelated production components.
- Do not implement cart functionality.
- Do not introduce unsupported API fields or endpoints.
- Do not modify backend business logic or contracts.
- Do not perform unauthorized major dependency upgrades.
- Do not change approved design values.
- Do not fabricate Skill activation, Agent delegation, HTTP responses or test results.
- Do not claim full WCAG compliance.
- Do not commit or push without authorization.
- Write source code and documentation in English.

Stop after Step 34.

Do not proceed automatically to Step 35 — Component Showcase.