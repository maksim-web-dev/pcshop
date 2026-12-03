# Task 3.3 — Theme Management and ThemeSwitcher

Act as the PCShop main Claude Code orchestrator.

Implement production-ready theme management using the existing React 18, Zustand and CSS Design System infrastructure.

## 1. Read project context

Read:

- CLAUDE.md
- structure/progress.md
- structure/plan_frontend.md
- structure/design/design-system.md
- structure/design/responsive-design.md
- structure/design/components/application-shell.md
- Relevant component states and variants specifications.
- structure/design/tokens/README.md
- structure/design/tokens/component-tokens.md
- structure/design/tokens/tailwind-mapping.md
- structure/ai/technical-debt.md
- structure/steps/phase03-frontend-foundation/result32.md

Inspect:

- frontend/src/types/theme.ts
- frontend/src/components/dev/TokenPreview.tsx
- frontend/src/themes/
- frontend/src/index.css
- frontend/src/App.tsx
- frontend/src/main.tsx
- frontend/index.html
- frontend/package.json
- frontend/package-lock.json
- frontend/e2e/
- Existing validation scripts.

Verify actual Step 32 implementation status.

## 2. Activate Skills and delegate tasks

Use the implement-page orchestration skill.

Use the design-system and react-component skills for implementation.

Use visual-review for browser-stage verification.

Record actual skill invocation evidence separately from manually reading skill instructions.

Select appropriate agents:

- design-system-architect
- frontend-developer
- code-reviewer
- visual-reviewer
- qa-engineer

Consult frontend-architect only if architectural decisions require clarification.

Use actual agent delegation and structured handoffs.

Prefer foreground execution for Bash and MCP tasks.

Use the established orchestrator-mediated fallback when required.

## 3. Correct targeted Step 32 findings

### CSS token validator

Independent negative testing demonstrated that validate_css_tokens.py --strict returns exit code 0 when a semantic token references a nonexistent primitive.

Improve the existing validator.

Reuse token_resolver.py where practical.

Validate:

- Canonical primitive names and values.
- Canonical semantic names and values for all three themes.
- Effective values after reference resolution.
- Undefined references.
- Circular references.
- Missing required declarations.
- Component token defaults and theme overrides.
- Duplicate declarations within the same selector scope.

Do not treat valid declarations in different theme scopes as duplicates.

Normalize insignificant whitespace, including multiline shadow declarations.

Do not rely exclusively on hardcoded token counts or a duplicate manually maintained registry.

Do not introduce a general-purpose CSS parser if a documented restricted grammar is sufficient for the actual token files.

Fail with a non-zero exit status on mandatory discrepancies.

Add temporary-fixture regression tests covering:

1. Undefined primitive reference.
2. Incorrect semantic value.
3. Missing required theme token.
4. Circular reference.
5. Incorrect component theme override.
6. Valid multiline shadow declaration.
7. Valid repeated token name in different theme selectors.

Include at least one actual CLI-level negative test.

Do not mutate approved token files to demonstrate failure.

### Design conflicts

Preserve the existing implementation values unless project owner approval is available.

Record:

- C-01: Professional page max width, 1280px versus 1320px.
- C-02: Gaming page max width, 1280px versus 1360px.
- C-03: Gaming badge radius, 2px versus a 3px specification comment.

Recommended future decisions are 1320px Professional, 1360px Gaming and 2px Gaming badge radius.

These recommendations are not owner approval.

Do not silently apply them.

### Node.js compatibility

Inspect all installed dependency engine requirements.

The current frontend engine range >=22.22.2 permits Node versions that are incompatible with jsdom.

Align frontend engine requirements with the verified Node 24 environment and frontend Docker runtime.

Do not modify the backend runtime.

### Security evidence

Save actual npm audit --json and npm audit --omit=dev --json reports under an appropriate Step 33 artifact directory.

Record:

- Advisory identifiers.
- Affected packages.
- Dependency paths.
- Severity.
- Available fixes.
- Production versus development exposure.

Apply compatible, authorized non-breaking fixes where justified.

Do not run npm audit fix --force.

Do not perform unauthorized major dependency migrations.

Record remaining critical and high vulnerabilities explicitly.

Defer unresolved dependency migration decisions to Foundation Validation.

### Documentation

Correct stale frontend directory descriptions in CLAUDE.md.

Update validation commands to match actual package scripts.

Do not rewrite historical execution reports.

## 4. Plan theme management

Request an implementation plan covering:

- ThemeName type.
- Default professional theme.
- Zustand store.
- Persistence strategy.
- Early theme bootstrap.
- DOM synchronization.
- Storage error handling.
- ThemeSwitcher.
- Font loading.
- Unit and browser tests.
- State preservation.

Maintain a single authoritative runtime theme state.

Do not introduce parallel independent React theme states.

## 5. Implement theme types and constants

Reuse frontend/src/types/theme.ts.

Preserve the supported theme names:

- premium
- gaming
- professional

Use professional as the default.

Define reusable typed constants where appropriate.

Provide a runtime type guard for untrusted persisted values.

Reject unsupported values safely.

Do not introduce a system theme or automatic dark-mode selection.

## 6. Implement Zustand themeStore

Create the store using the existing approved Zustand dependency.

Suggested location:

frontend/src/store/themeStore.ts

The store must expose:

- Current theme.
- setTheme(theme).
- Initialization from a valid persisted theme or professional fallback.

Requirements:

- Strict TypeScript.
- Shared state across all consuming components.
- No duplicate store instances.
- Idempotent updates when selecting the current theme.
- No router dependency.
- No server-state dependency.
- No API requests during theme switching.
- No resetting of unrelated application state.

Choose either explicit safe persistence or a correctly configured Zustand persistence adapter.

Do not use both mechanisms as competing sources of truth.

Preserve compatibility with the existing raw-string localStorage format where practical.

Do not accidentally replace the existing value with a JSON envelope that the bootstrap script cannot interpret.

Document the chosen persistence format.

## 7. Implement safe persistence

Use the existing storage key:

pcshop-theme

Handle:

- Missing storage value.
- Valid stored theme.
- Invalid stored theme.
- Storage read failures.
- Storage write failures.
- Unavailable localStorage.

If storage is unavailable, the application must still render and allow theme switching in memory.

Do not treat localStorage failures as fatal application errors.

Do not expose storage errors to users unnecessarily.

Keep persistence logic separate from UI rendering.

## 8. Implement early theme initialization

Update the bootstrap mechanism in frontend/index.html.

Requirements:

- Apply the valid persisted theme before first paint where practical.
- Default to professional when storage is missing, invalid or unavailable.
- Protect localStorage access with appropriate error handling.
- Keep storage key and value format consistent with themeStore.
- Avoid a visible flash of an incorrect theme.
- Do not remove the professional CSS fallback.

Initialize the runtime store consistently with the pre-render bootstrap.

Do not describe the React CSR startup as SSR hydration.

Avoid unnecessary double initialization.

Document any unavoidable small duplication between the inline bootstrap and runtime storage utilities.

Add a regression check for bootstrap/runtime consistency.

## 9. Synchronize runtime state with the DOM

Ensure changes to themeStore update:

document.documentElement.dataset.theme

Use one explicit synchronization mechanism.

Avoid duplicated effects in individual components.

Requirements:

- Selecting a new theme updates CSS immediately.
- Selecting the current theme does not cause unnecessary work.
- The application is not reloaded.
- Unrelated components are not remounted.
- Router state is preserved.
- Existing TanStack Query cache remains untouched.
- No theme-driven API refetch is introduced.

Account for React StrictMode behavior.

Ensure subscriptions and listeners are cleaned up appropriately.

Cross-tab synchronization is optional unless already required by the approved specifications.

If implemented, test it and avoid feedback loops.

## 10. Implement production ThemeSwitcher

Read the authoritative ThemeSwitcher component specification.

Create the actual reusable ThemeSwitcher under the appropriate application-shell component directory.

Requirements:

- All three themes are available.
- Active theme is clearly identified.
- Uses Zustand themeStore.
- Uses existing semantic CSS tokens.
- Uses approved typography and interaction states.
- Responsive presentation.
- Accessible name.
- Visible keyboard focus.
- No hardcoded theme colors.
- No duplicated theme business logic.

Implement the approved listbox interaction pattern correctly.

Include applicable:

- Trigger behavior.
- Enter and Space.
- Arrow keys.
- Home and End where required.
- Selection behavior.
- Escape.
- Tab behavior.
- Focus restoration.
- aria-expanded where applicable.
- aria-selected on options.

Do not use ARIA roles as substitutes for actual keyboard behavior.

If the component specification is inconsistent with the required accessible interaction pattern, document and resolve the implementation detail without changing the approved visual design.

Do not implement the complete Header.

Do not implement unrelated production components.

## 11. Refactor TokenPreview

Replace its independent useState theme management with the shared themeStore and ThemeSwitcher.

Remove duplicated localStorage access and direct DOM mutation from the preview component.

Ensure displayed token values match the actual active theme.

Do not rely on external DOM mutations to update React state.

Use the real ThemeSwitcher for visual verification and screenshots.

Refactor representative preview styles to use actual Tailwind semantic utility classes.

Implement the Gaming primary CTA preview gradient using the approved start and end tokens.

Avoid referencing the Gaming-only gradient token in themes where it is undefined.

Ensure preview layout remains usable at 390px.

Clearly identify all preview controls and content as development infrastructure.

Ensure TokenPreview is not exposed as a production page.

Use a suitable development-only rendering strategy and a minimal temporary production foundation screen.

Update existing smoke tests accordingly.

## 12. Implement font loading

Inspect the approved typography and loading strategy.

Fonts:

- Inter.
- DM Sans.
- Playfair Display.
- Rajdhani.

Verify actual licenses and official font sources.

Prefer self-hosted WOFF2 files with required license notices.

Do not use font assets copied from Stitch exports.

Preserve approved font weights and fallback families.

Use font-display: swap.

Load only fonts needed for the initial active theme where practical.

Other theme fonts may load on demand or through justified idle prefetching.

Do not preload every font at startup.

Remove external Google Fonts requests after successful self-hosted integration.

Verify actual browser font availability and network requests.

Do not claim self-hosting is implemented if fonts are still loaded remotely.

If necessary assets cannot be retrieved, document the blocker and preserve usable fallback fonts.

## 13. Add unit tests

Create appropriate Vitest and React Testing Library tests.

### Theme store

Cover:

- Default professional theme.
- Valid persisted theme.
- Invalid persisted theme.
- Theme changes.
- Idempotent selection.
- Storage read failure.
- Storage write failure.
- Runtime state and DOM synchronization.

### ThemeSwitcher

Cover:

- Rendering supported theme options.
- Active selection.
- Pointer interaction.
- Keyboard interaction.
- Accessible names.
- Focus management.
- Escape behavior where applicable.
- Updating the shared store.

### TokenPreview integration

Verify that the preview and ThemeSwitcher use the same store.

Reset global store state and localStorage safely between tests.

Do not depend on test execution order.

Do not use unnecessary snapshot tests.

## 14. Improve Playwright token tests

Replace truthiness-only assertions for representative semantic values with exact expected values derived from approved token specifications.

Verify:

- Background color.
- Primary text color.
- Primary action colors.
- Gaming gradient endpoints.
- Representative typography.
- Representative Tailwind utility classes.
- Component token overrides.
- Reduced-motion behavior.

Normalize computed browser color representations appropriately.

Test theme transitions without page reload.

Do not claim all tokens are browser-verified unless all were actually checked.

## 15. Add Playwright theme management tests

Cover:

1. Fresh application defaults to professional.
2. Selecting gaming updates data-theme.
3. Selecting premium updates data-theme.
4. ThemeSwitcher reflects the active theme.
5. Actual rendered colors change.
6. Theme persists after reload.
7. Invalid persisted theme falls back safely.
8. Storage read/write errors do not prevent rendering and in-memory switching.
9. Theme changes do not reload the page.
10. An unrelated temporary UI state survives theme changes.
11. Keyboard navigation and selection.
12. Mobile layout and keyboard focus.

Use isolated test fixtures where needed.

Verify state preservation using actual observable behavior.

Do not claim production cart preservation or catalog filter preservation before those features are implemented.

Do not claim absence of theme-driven API refetch in production until real query behavior can be tested.

## 16. Perform visual review through Playwright MCP

Delegate browser verification to visual-reviewer.

Verify the real ThemeSwitcher across:

- Professional.
- Premium.
- Gaming.

Capture screenshots using actual interaction with ThemeSwitcher.

Use desktop viewport 1440 × 900 and mobile viewport 390 × 844.

Save six theme screenshots under:

structure/steps/phase03-frontend-foundation/artifacts/step33/

Record viewport dimensions separately from PNG dimensions.

Capture additional keyboard focus or open-control states where useful.

Verify:

- Active theme indicator.
- Correct token preview labels.
- Gaming gradient.
- Actual font loading.
- Keyboard focus.
- Mobile layout.
- Relevant console errors.

Do not manually set data-theme as a substitute for testing ThemeSwitcher interaction.

Do not classify these screenshots as approved production visual regression baselines.

## 17. Execute validation

Run actual commands:

- npm run typecheck
- npm run lint
- npm test
- npm run build
- npm run test:e2e

Run the existing design validators:

- python3 token_resolver.py
- python3 validate_contrast.py
- python3 test_validation.py -q
- python3 validate_css_tokens.py --strict

Run the new CSS validator regression tests.

Verify dependency compatibility and actual audit results.

Verify production builds do not expose TokenPreview.

Record actual outputs and exit codes.

Do not fabricate tests or browser results.

## 18. Code review and bounded correction loop

Delegate actual source review to code-reviewer.

Review:

- Zustand store architecture.
- Persistence compatibility.
- Error handling.
- Early theme initialization.
- DOM synchronization.
- React StrictMode behavior.
- Accessibility of ThemeSwitcher.
- State preservation.
- Font loading.
- Token validation.
- Production exclusion of preview infrastructure.
- Test quality.
- Scope compliance.

Use a maximum of two correction iterations.

Repeat affected validation after corrections.

Report unresolved mandatory failures.

## 19. QA validation

Delegate verification to qa-engineer.

Confirm actual:

- Theme switching.
- Theme persistence.
- Invalid storage handling.
- Storage failure behavior.
- No page reload.
- Temporary unrelated state preservation.
- Keyboard interaction.
- Browser rendering.
- Responsive verification.
- Unit and E2E execution.
- CSS token validator negative tests.
- Remaining security and Docker limitations.

Distinguish actual verification from planned production behavior.

## 20. Update documentation

Update:

- CLAUDE.md
- structure/progress.md
- structure/plan_frontend.md
- structure/plan_frontend_testing.md
- structure/ai/environment.md
- structure/ai/technical-debt.md
- Relevant token and component documentation.

Record:

- Actual themeStore architecture.
- Persistence format.
- Bootstrap behavior.
- ThemeSwitcher implementation.
- Font loading status.
- CSS validator improvements.
- Actual validation results.
- Unresolved C-01, C-02 and C-03 decisions.
- Remaining dependency vulnerabilities.
- Remaining Docker verification requirements.
- Actual skill and agent invocation status.

Preserve unresolved D8 currency convention.

Do not rewrite historical execution reports.

## 21. Save execution report

Create:

structure/steps/phase03-frontend-foundation/result33.md

Include:

1. Task objective.
2. Step 32 findings and corrections.
3. Actual skill activation and agent delegation.
4. Theme management architecture.
5. Zustand store implementation.
6. Persistence strategy.
7. Bootstrap implementation.
8. ThemeSwitcher implementation.
9. Accessibility and keyboard behavior.
10. Font loading implementation.
11. TokenPreview refactoring.
12. CSS validator regression results.
13. Actual npm audit evidence.
14. Unit test results.
15. E2E results.
16. Playwright MCP screenshots.
17. Code review and correction results.
18. QA results.
19. Created and modified files.
20. Remaining blockers and technical debt.
21. Readiness for Step 34.
22. Actual task completion status.

## 22. Constraints

- Implement theme management and ThemeSwitcher only, plus targeted infrastructure corrections.
- Preserve React 18 and TailwindCSS 3.4.x.
- Do not implement complete Header or production pages.
- Do not implement cart functionality.
- Do not implement catalog filters.
- Do not implement the complete API service layer.
- Do not modify backend code or API contracts.
- Do not change approved design values without authorization.
- Do not introduce unrelated dependencies.
- Do not fabricate skill, agent, test or browser evidence.
- Do not claim full WCAG compliance.
- Do not commit or push without explicit authorization.
- Write source code and documentation in English.

Stop after completing Step 33.

Do not proceed automatically to Step 34 — Routing and Data Infrastructure.