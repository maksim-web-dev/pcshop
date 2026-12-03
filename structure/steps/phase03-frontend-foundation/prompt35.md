# Task 3.5 — Custom Development-Only Component Showcase

Act as the PCShop main Claude Code orchestrator.

Implement the approved custom internal Component Showcase infrastructure and prepare it for incremental development of the 43 specified PCShop components.

## 1. Verify prerequisites

Read:

- CLAUDE.md
- structure/progress.md
- structure/plan_frontend.md
- structure/plan_frontend_testing.md
- structure/design/design-system.md
- structure/design/responsive-design.md
- structure/design/components/README.md
- structure/design/components/component-showcase.md
- structure/design/components/component-dependencies.md
- structure/design/components/application-shell.md
- structure/ai/technical-debt.md
- structure/steps/phase01-specification-ai-design/prompt22_human_approval.md
- structure/steps/phase03-frontend-foundation/result34.md

Inspect actual frontend source files, routes, theme selectors, themeStore, ThemeSwitcher, package manifests and testing configuration.

The custom internal showcase is already approved. Do not reopen the Storybook technology decision.

Verify the actual Step 34 implementation.

Real backend integration remains unverified. Do not claim otherwise.

## 2. Activate skills and select agents

Use:

- implement-page
- react-component
- design-system
- visual-review

Record actual skill activation evidence.

Select appropriate agents:

- frontend-architect
- frontend-developer
- code-reviewer
- visual-reviewer
- qa-engineer

Consult design-system-architect when resolving theme isolation or token requirements.

Use actual subagent calls and structured handoffs.

Prefer foreground execution for tasks requiring Bash or MCP.

Do not simulate subagents.

## 3. Correct targeted Step 34 findings

Independent inspection identified the following implementation issues.

### Query filter normalization

queryKeys.ts currently sorts dynamic parameter keys but does not normalize all request defaults.

For example:

queryKeys.products.list({})

and:

queryKeys.products.list({ page: 1, limit: 20 })

produce different keys although the request serializer produces equivalent HTTP requests.

Create a shared canonical normalization function used by both the request serializer and query key factory.

Normalize:

- Default pagination.
- Valid pagination limits.
- Empty optional parameters.
- Empty parameter maps.
- Dynamic parameter ordering.
- Supported sorting values.

Preserve raw API filter values and the verified backend contract.

Add regression tests proving equivalent normalized requests share the same cache identity.

Do not add theme identifiers to query keys.

### UUID validation

useProduct currently uses enabled: Boolean(id).

This permits arbitrary non-empty strings to trigger requests.

Verify actual backend UUID requirements.

Implement a reusable runtime identifier validator and use appropriate enabled guards.

Review dependent category queries and parameter values queries as well.

Update test fixtures to use valid identifiers where necessary.

Do not suppress meaningful backend error states.

### Axios base URL

api.ts currently appends /api unconditionally.

Define and document the accepted VITE_API_URL format.

Ensure a configured URL containing an existing API prefix or trailing slash does not accidentally produce duplicated path segments.

Add targeted tests.

Preserve existing local and Docker compatibility.

### API error and state preservation tests

The current ApiInspector E2E tests prove local React counter preservation but do not establish actual successful query cache preservation or request-count invariance.

Add deterministic Playwright request interception scenarios.

Verify:

- Loading state before a controlled response.
- Successful response rendering.
- Empty successful response.
- Error response rendering.
- Existing data remains visible across theme changes.
- The local React counter remains unchanged.
- The route and search parameters remain unchanged.
- Relevant HTTP request counts do not increase solely because the theme changes.

Wait for initial successful queries to settle before comparing request counts.

Clearly identify mocked API responses.

Do not substitute mocked responses for real backend integration evidence.

Rename or correct tests that claim to verify loading while asserting only a section heading.

### Documentation

Correct the root CLAUDE.md.

It currently describes Step 33 as pending and frontend/ as empty.

Update it to reflect actual implemented features, current phase, validation commands and known limitations.

Preserve historical reports.

Keep remaining TD-11 CSS validation work scheduled for Step 36.

Do not perform a broad dependency migration during this task.

## 4. Plan Component Showcase architecture

Delegate planning to frontend-architect.

Define:

- Development-only route configuration.
- Showcase shell.
- Component registry.
- Component categories.
- Component implementation statuses.
- Scenario definitions.
- Typed fixture strategy.
- Global theme mode.
- Isolated three-theme comparison mode.
- Viewport preview controls.
- Browser viewport testing strategy.
- Production bundle exclusion.
- Incremental component onboarding process.

Use existing React Router and Zustand infrastructure.

Do not install Storybook, Ladle or another showcase framework.

Keep the implementation small and maintainable.

## 5. Implement development-only showcase routes

Use the approved route structure:

/showcase
/showcase/primitives/:component
/showcase/shell/:component
/showcase/product/:component
/showcase/sections/:component

Adapt exact route definitions to the existing router architecture.

Requirements:

- Lazy-load showcase infrastructure only in development mode.
- No production Header or Footer.
- No production navigation links to showcase routes.
- No production API dependency.
- Unknown component entries handled gracefully.
- Clear indication that this is a development tool.

Preserve /dev/tokens and /dev/api.

Do not introduce duplicate router or query providers.

Ensure production builds exclude showcase routes and modules.

## 6. Implement typed component registry

Build a registry based on the authoritative 43-component catalog.

Preserve the approved groups:

- UI primitives.
- Application shell.
- Product and catalog components.
- Page sections.

Each entry should contain appropriate metadata:

- Stable component identifier.
- Display name.
- Group.
- Specification reference.
- Implementation status.
- Available scenarios, if implemented.

Use implementation statuses such as:

- planned
- implemented
- partially-verified
- verified

Do not mark unimplemented components as available.

Do not create fake production components merely to populate showcase entries.

Verify the actual catalog inventory.

The registry is an implementation index, not a replacement for authoritative component specifications.

Document how future components will register their actual scenarios.

## 7. Implement showcase shell

Create a minimal development-only navigation and preview layout.

Include:

- Showcase heading.
- Component group navigation.
- Component search or filtering.
- Selected component details.
- Implementation status.
- Available preview scenarios.
- Theme controls.
- Viewport controls.
- Clear empty or planned-component state.

Make the shell keyboard accessible and usable on mobile.

Use existing semantic tokens.

Do not turn the showcase shell into a production store layout.

Do not introduce unapproved visual requirements for production components.

## 8. Implement theme preview modes

### Global theme mode

Use the existing themeStore and actual ThemeSwitcher.

Verify all three themes.

### Isolated theme comparison mode

Support rendering theme-independent presentational components in three separate themed containers.

Inspect the actual CSS selectors and inheritance behavior.

Ensure:

- Theme variables resolve correctly inside each container.
- Professional root defaults do not override nested Premium or Gaming values.
- Component token overrides remain correct.
- Comparison previews do not overwrite the persisted global theme.
- Comparison previews do not change unrelated application state.

Do not create three independent production theme stores.

ThemeSwitcher is a store-connected application-shell component.

Do not pretend three instances of the global ThemeSwitcher have independent state.

For store-connected components, use a justified isolated fixture strategy or restrict them to the supported global theme mode.

Document the distinction.

Do not redesign the production themeStore solely for showcase convenience.

## 9. Implement viewport preview controls

Support approved showcase presets:

- 375px
- 428px
- 768px
- 1280px
- 1440px

Also include 390px for consistency with the approved page visual baseline matrix.

Clearly distinguish:

- Preview container width.
- Actual browser viewport.
- CSS media query behavior.

If previews use containers rather than iframes, label their width controls as container previews.

Do not claim that resizing a container exercises viewport media queries.

Use Playwright actual viewport resizing for responsive verification.

Avoid introducing complex iframe infrastructure unless needed and justified.

## 10. Define scenario infrastructure

Create reusable typed scenario definitions for future components.

Support relevant:

- Props.
- Variants.
- Sizes.
- Domain states.
- Loading states.
- Disabled states.
- Error states.
- Empty states.
- Long text and missing optional fields.

Do not require every component to support every state.

Distinguish real user interactions from illustrative forced visual states.

Use actual focus and hover interactions in browser tests where possible.

Do not add production-only debugging props solely to simulate showcase states.

## 11. Create mock fixture conventions

Prepare lightweight typed fixture infrastructure for future component scenarios.

Reuse existing frontend DTO types.

Fixtures must:

- Be clearly identified as development/test data.
- Be deterministic.
- Respect the verified API contract.
- Support missing images and nullable descriptions where valid.
- Preserve decimal prices as strings.
- Use valid identifiers where required.

Do not introduce unsupported discounts, ratings, review counts or invented API fields.

Currency convention D8 remains unresolved.

Do not implement a production currency format decision.

Do not make real backend HTTP requests from showcase scenarios.

Avoid creating large mock inventories before they are needed.

## 12. Register actual ThemeSwitcher scenarios

ThemeSwitcher is the currently implemented production UI component.

Register meaningful scenarios for:

- Icon variant.
- List variant.
- Active professional theme.
- Active gaming theme.
- Active premium theme.
- Open and closed popup states where applicable.
- Keyboard navigation.
- Focus management.
- Mobile presentation.

Use the real production ThemeSwitcher implementation.

Do not duplicate its production logic in the showcase.

Provide appropriate controls and reproduction instructions.

Verify actual selected-theme behavior.

Do not create production Button, Badge, Input, ProductCard or other unimplemented catalog components during this task.

## 13. Verify isolated theme rendering

Create a small clearly labeled development-only token diagnostic fixture to validate the three-theme comparison infrastructure.

It may display representative:

- Background.
- Primary text.
- Muted text.
- Action background.
- Borders.
- Typography.
- Component token values.

This is a diagnostic fixture, not a production catalog component.

Use actual approved tokens.

Verify computed styles for each isolated theme container.

Ensure the global theme and localStorage remain unchanged when comparing themes.

Do not invent new design values.

## 14. Implement accessibility-oriented showcase controls

Support meaningful:

- Accessible labels.
- Keyboard navigation.
- Visible focus.
- Component state descriptions.
- Keyboard interaction instructions.

Do not describe a text approximation as actual screen-reader testing.

Do not claim full WCAG compliance.

Do not build a custom accessibility scanning framework during this task.

Preserve the seven browser-dependent design checks until their actual production scenarios are available.

## 15. Prepare future visual regression workflow

Define stable showcase scenario identifiers and deterministic URL conventions.

Document a repeatable screenshot naming convention using:

- Component identifier.
- Scenario.
- Theme.
- Viewport.
- Interaction state, where applicable.

Do not generate hundreds of placeholder screenshots.

Do not establish unapproved visual regression baselines.

Distinguish the future component screenshot matrix from the separate 36-page baseline matrix.

Keep screenshot storage and comparison threshold decisions explicit where unresolved.

## 16. Add unit tests

Use Vitest and React Testing Library.

Verify:

- Registry inventory and unique identifiers.
- Category grouping.
- Implemented versus planned entries.
- Component filtering.
- Scenario selection.
- Viewport preview selection.
- Theme comparison controls.
- Navigation to planned entries.
- Unknown component handling.
- Actual ThemeSwitcher scenario rendering.
- Mock fixture validity.

Add regression tests for the targeted Step 34 corrections.

Avoid assertions that pass without verifying the behavior described by the test name.

Do not introduce mandatory snapshots for every component.

## 17. Add Playwright browser tests

Verify:

1. Showcase index loads.
2. Actual ThemeSwitcher scenarios are available.
3. Planned components are clearly identified.
4. Unknown component routes are handled.
5. Global theme switching works.
6. Three isolated theme diagnostic panels resolve correct computed styles.
7. Comparison mode preserves global theme and localStorage.
8. Actual viewport changes exercise mobile, tablet and desktop layouts.
9. ThemeSwitcher keyboard interactions work in the showcase.
10. Showcase does not issue production API requests.

Include at least one actual viewport test at 390px, 768px and 1440px.

Verify the request-count and cache preservation scenarios from Step 34.

Use controlled mocks where appropriate.

Record actual test results.

## 18. Verify production exclusion

Build the production frontend.

Verify that:

- Showcase modules are excluded from production chunks.
- Development scenario fixtures are excluded.
- Production navigation does not expose showcase.
- Production requests to /showcase follow the normal unknown-route behavior.
- Existing /dev/tokens and /dev/api remain development-only.

Inspect actual build output.

Do not rely only on conditional rendering to claim bundle exclusion.

## 19. Execute Playwright MCP visual review

Delegate actual browser review to visual-reviewer.

Inspect the running Component Showcase.

Capture evidence for:

- Showcase index.
- ThemeSwitcher icon variant.
- ThemeSwitcher list variant.
- Three-theme diagnostic comparison.
- Mobile layout.
- Tablet layout.
- Desktop layout.
- Representative keyboard focus state.

Save selected screenshots under:

structure/steps/phase03-frontend-foundation/artifacts/step35/

Record actual viewport dimensions separately from PNG dimensions.

Inspect relevant browser console errors and warnings.

Distinguish diagnostic screenshot evidence from approved production component baselines.

Do not fabricate visual evidence.

## 20. Execute validation

Run:

- npm run typecheck
- npm run lint
- npm test
- npm run build
- npm run test:e2e

Run existing Python design validators.

Record actual commands, exit codes, test counts and warnings.

Verify Step 34 regression fixes.

Preserve unresolved CSS validator limitations as TD-11.

Do not report real backend integration as verified unless actual backend calls succeeded.

Do not hide security or environment limitations.

## 21. Delegate code review

Review:

- Development-only isolation.
- Registry design.
- Incremental scenario architecture.
- Theme isolation.
- CSS inheritance.
- Actual viewport versus container width.
- Global state preservation.
- Fixture boundaries.
- Query filter normalization.
- UUID validation.
- Base URL handling.
- Test quality.
- Production bundle exclusion.
- Scope compliance.

Use the established bounded correction loop with a maximum of two iterations.

Repeat affected checks.

Report unresolved mandatory failures.

## 22. Delegate QA validation

Verify actual:

- Component registry coverage.
- Implemented component availability.
- Scenario behavior.
- Global and isolated theme modes.
- Responsive browser checks.
- ThemeSwitcher behavior.
- Production exclusion.
- API request isolation.
- Targeted Step 34 regression tests.
- Build and test execution.

Distinguish VERIFIED, PARTIAL, BLOCKED and NOT_TESTED.

Do not count planned component entries as implemented components.

## 23. Update documentation

Update:

- CLAUDE.md
- structure/progress.md
- structure/plan_frontend.md
- structure/plan_frontend_testing.md
- structure/design/components/component-showcase.md
- structure/ai/environment.md
- structure/ai/technical-debt.md

Correct the stale showcase technology decision. Custom internal showcase was approved in Phase 1.

Document:

- Actual showcase routes.
- Registry structure.
- How to register a newly implemented component.
- How to define scenarios.
- How to use mock fixtures.
- How to verify components across themes.
- How to capture visual evidence.
- Production exclusion.
- Current implementation limitations.

Correct the stale Gaming four-column assumption in showcase documentation by referring to the unresolved authoritative design conflict.

Do not silently approve unresolved design decisions.

## 24. Save execution report

Create:

structure/steps/phase03-frontend-foundation/result35.md

Include:

1. Task objective.
2. Verified prerequisites.
3. Actual Skill and Agent invocation evidence.
4. Step 34 corrections.
5. Showcase architecture.
6. Component registry inventory.
7. Implemented versus planned component counts.
8. Scenario infrastructure.
9. Theme preview architecture.
10. Viewport preview strategy.
11. Mock fixture strategy.
12. ThemeSwitcher scenarios.
13. Actual unit test results.
14. Actual E2E test results.
15. Production exclusion evidence.
16. Playwright MCP artifacts.
17. Code review findings and corrections.
18. QA results.
19. Created and modified files.
20. Remaining technical debt.
21. Readiness for Step 36.
22. Actual task completion status.

## 25. Constraints

- Implement custom Component Showcase infrastructure and targeted Step 34 corrections only.
- Use existing frontend dependencies.
- Do not install Storybook or another showcase framework.
- Do not implement all 43 production components.
- Do not implement production pages.
- Do not introduce unrelated application functionality.
- Do not implement cart functionality.
- Do not modify backend API contracts.
- Do not perform unauthorized major dependency upgrades.
- Do not change approved design values.
- Do not fabricate agent invocation, test results or screenshots.
- Do not claim full WCAG compliance.
- Do not commit or push without explicit authorization.
- Write source code and documentation in English.

Stop after completing Step 35.

Do not proceed automatically to Step 36 — Foundation Validation.