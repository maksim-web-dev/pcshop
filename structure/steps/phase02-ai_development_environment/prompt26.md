# Task 2.4 — Custom React Component Skill

Act as a senior AI engineering architect, Claude Code skill developer and React/TypeScript frontend architect.

## 1. Verify prerequisites

Read:

- CLAUDE.md
- structure/progress.md
- structure/plan_ai_workflow.md
- structure/plan_frontend.md
- structure/plan_frontend_testing.md
- structure/ai/environment.md
- structure/ai/context-engineering.md
- structure/ai/technical-debt.md
- structure/ai/skills/README.md
- structure/ai/skills/design-system.md
- structure/steps/phase02-ai_development_environment/result25.md
- .claude/skills/design-system/SKILL.md

Inspect the actual repository and existing Claude Code configuration.

Verify Phase 1 closure and the actual status of Steps 23–25.

Do not treat the previous manual equivalent smoke test as confirmed skill activation.

## 2. Confirm Custom Design System Skill activation

Inspect the actual available skill identifiers.

Verify the repository-local design-system skill using the supported invocation mechanism.

The expected local invocation is /design-system, but verify it against the installed Claude Code environment.

Do not assume a plugin-style namespaced identifier for a repository-local skill.

If the project owner performed a fresh-session smoke test, record the actual supplied evidence.

Distinguish:

- Skill file exists.
- Skill is discovered.
- Skill is explicitly invoked.
- Skill is automatically activated.
- Instructions were manually read.

These are different verification levels.

If activation cannot be verified, preserve pending status and provide exact manual verification instructions.

Do not fabricate activation evidence.

Do not overwrite result25.md.

## 3. Correct remaining Step 25 instruction inconsistencies

Update CLAUDE.md, the design-system SKILL.md and relevant current documentation.

### Theme architecture

Remove remaining absolute CSS-only statements.

Use CSS-first implementation:

- Prefer semantic tokens and responsive CSS.
- Allow justified structural presentation variants.
- Preserve shared business logic, state and component contracts.
- Do not duplicate entire page or component implementations merely for decorative differences.

### Disabled and loading behavior

Avoid blanket requirements to use aria-disabled for all CTA buttons.

- Prefer native disabled semantics where appropriate.
- Use aria-disabled when retaining focusability is intentional.
- Suppress actual pointer, keyboard and form activation.
- Prevent duplicate submission.
- Preserve accessible names.
- Use meaningful loading announcements when appropriate.

### Validation instructions

Remove fixed automated test counts from reusable skill instructions.

Report the actual executed test count instead.

Correct obsolete skill identifiers and configuration paths where confirmed.

Preserve historical execution reports.

## 4. Complete TD-01 validation improvements

Inspect the existing validation scripts and actual token declarations.

The current implementation checks synchronization between named tokens and stored HEX values, but validate_contrast.py still calculates contrast from stored HEX values.

Improve this without creating a duplicate validation framework.

Requirements:

- Resolve current mandatory contrast pair values directly from named tokens.
- Reuse token_resolver.py functionality.
- Do not maintain duplicate authoritative HEX values for current token checks.
- Missing mandatory token identifiers must be fatal.
- Missing, circular or invalid token references must be fatal.
- Historical comparisons may retain explicitly identified literal values.
- Browser-dependent checks must remain IMPL_VERIFY.
- Preserve relevant existing validation coverage.
- Running the contrast validator directly must not silently validate stale mandatory color values.

Use Python standard library only.

## 5. Complete TD-02 component token validation

The existing resolver detects 11 component token defaults but does not fully resolve documented inline theme-specific overrides.

Improve the existing parser or normalize the canonical declaration format.

Validate:

- Shared defaults.
- Theme-specific overrides.
- Responsive overrides where declared.
- Effective component token values.
- Required component token references in component specifications.
- Duplicate and undefined declarations.
- Active versus explicitly rejected token proposals.

Preserve all approved visual values.

If any required validation cannot be implemented without architectural changes, document the remaining limitation rather than inventing successful results.

## 6. Add CLI-level regression tests

Extend the existing Python unittest suite.

Use temporary fixtures and subprocess.

Include:

1. Valid token declarations produce exit code 0.
2. Changing a referenced token to an inaccessible color causes the same contrast rule to fail.
3. The actual contrast validator process returns a non-zero exit code.
4. Missing mandatory token identifiers produce a non-zero exit code.
5. Theme-specific component overrides are resolved to their actual values.
6. Responsive overrides are resolved where applicable.

Do not modify approved production token values for tests.

Do not merely assert that an error category belongs to a set of fatal categories.

Execute the complete validation suite.

Record actual outputs and exit codes.

Update TD-01 and TD-02 status based on acceptance criteria, not merely successful execution.

## 7. Create the React Component Skill

Create:

.claude/skills/react-component/SKILL.md

Use the name:

react-component

Verify supported Claude Code YAML frontmatter fields.

The description must identify when to use this skill:

- React component implementation.
- TypeScript props contracts.
- Component refactoring.
- Component state and event handling.
- Component test creation.
- Shared reusable UI implementation.

Keep SKILL.md concise and actionable.

Use progressive disclosure.

Do not duplicate the full project documentation or design-system skill instructions.

## 8. Define component implementation workflow

The skill must instruct Claude Code to:

1. Identify the requested component and task scope.
2. Locate its existing catalog specification.
3. Read relevant architectural rules.
4. Identify required component dependencies.
5. Load the appropriate design tokens and guidance.
6. Use design-system expertise when available.
7. Identify TypeScript props and data ownership.
8. Define applicable component states and events.
9. Implement the smallest required reusable component.
10. Implement appropriate tests.
11. Execute available validation commands.
12. Report actual results and deviations.

For a planning-only task, stop after the implementation brief.

Do not create application source code unless explicitly authorized.

## 9. Define React architecture rules

Follow the approved PCShop frontend architecture.

Include:

- React 18.
- Strict TypeScript.
- Explicit component props.
- Functional components.
- Composition over unnecessary abstraction.
- Shared components across themes.
- Separation of presentational and domain components.
- Predictable state ownership.
- Accessible native HTML where appropriate.
- Stable component identity.
- No unnecessary component remounting.
- No unnecessary effects.
- No duplicated server state.
- No duplicated business logic.

Use the actual approved frontend specification as the source of truth.

Distinguish planned conventions from installed dependencies.

Do not introduce new libraries or framework versions.

## 10. Define component layering

Document rules for:

### UI primitives

- No direct API access.
- No domain-specific business logic.
- No unnecessary router or store dependencies.
- Typed props and callbacks.
- Shared interaction and accessibility behavior.

### Application shell

- Shared navigation.
- Theme switching.
- Search and cart integration.
- Responsive presentation.

### Domain components

- Product and catalog behavior.
- Authoritative backend data.
- Dynamic product parameters.
- Appropriate state and event contracts.

### Page sections and pages

- Compose existing components.
- Coordinate query and application state where appropriate.
- Preserve separation between page composition and low-level UI.

Do not introduce circular component dependencies.

## 11. Define state management rules

Follow existing project specifications.

Include:

- Local React state for isolated transient UI state.
- Zustand for shared client state.
- TanStack Query for server state.
- URL state for supported catalog navigation and applied filters.
- Shared API services.
- Derived state rather than unnecessary duplicated state.

Document which state must survive:

- Theme switching.
- Responsive layout changes.
- Search presentation changes.
- Gallery presentation changes.
- Navigation where required.

Do not include theme identifiers in API query keys unless an actual API response depends on the theme.

Do not trigger API requests solely because visual presentation changes.

## 12. Define styling and Design System integration

The React Component Skill must consume the existing Design System.

Requirements:

- Use approved semantic CSS tokens.
- Use the documented TailwindCSS 3.4.x strategy.
- Prefer CSS-first theme differences.
- Preserve component contracts across presentation variants.
- Do not hardcode theme colors, fonts, shadows or radii.
- Do not copy generated Stitch HTML as production code.
- Do not invent unapproved design values.
- Report missing tokens and conflicting requirements.

Where appropriate, invoke the design-system skill through a verified supported mechanism.

Do not assume that referencing another skill automatically activates it.

If invocation is unavailable, load the minimum relevant authoritative specifications and report the fallback.

## 13. Define TypeScript contract strategy

Document:

- Explicit props interfaces.
- Controlled versus uncontrolled components.
- Event callback naming.
- Domain data types.
- Optional and nullable fields.
- Discriminated unions where useful.
- Appropriate HTML attribute extension.
- Ref handling compatible with React 18.
- Error handling at application boundaries.

Do not use any as a shortcut.

Do not introduce unnecessary generic abstractions.

Do not invent backend DTO fields.

Preserve the existing separation between API values and presentation labels.

## 14. Define component state and accessibility rules

Use existing component specifications.

Cover applicable states:

- Default.
- Hover.
- Focus-visible.
- Active.
- Selected.
- Disabled.
- Loading.
- Empty.
- Error.
- Open and closed.
- Domain-specific states.

Do not require irrelevant states for every component.

Define:

- Semantic HTML.
- Accessible names.
- Keyboard behavior.
- Focus management.
- Disabled behavior.
- Loading announcements.
- Reduced motion.
- Responsive touch targets.

Do not claim verified WCAG compliance from code inspection alone.

## 15. Define testing workflow

Use the approved planned frontend testing stack:

- Vitest.
- React Testing Library.
- Playwright.

Document appropriate test categories:

- Rendering.
- Props.
- User interactions.
- Callbacks.
- Keyboard behavior.
- Disabled and loading behavior.
- State preservation.
- Accessible names and roles.
- Conditional rendering.
- Domain-specific edge cases.
- Integration behavior where required.

Prefer user-observable behavior over internal implementation details.

Do not prescribe unnecessary snapshot tests for every component.

Distinguish unit tests, integration tests, browser tests and visual regression tests.

Do not claim test execution when frontend dependencies are not initialized.

Use existing deterministic Python validators when relevant.

## 16. Create supporting references

Create:

.claude/skills/react-component/references/context-map.md

.claude/skills/react-component/references/implementation-workflow.md

.claude/skills/react-component/references/testing-workflow.md

### context-map.md

Map component tasks to the minimum required authoritative context.

### implementation-workflow.md

Describe implementation steps, architectural constraints, state ownership, TypeScript contracts and integration with the design-system skill.

### testing-workflow.md

Describe test selection, execution requirements, expected evidence and handling unavailable test infrastructure.

Reference existing project documents.

Do not duplicate the complete component catalog.

## 17. Prepare controlled smoke tests

### Smoke test A — Button

Prepare an implementation brief for the existing Button specification.

Cover:

- Proposed TypeScript props.
- Native button attributes.
- Primary, secondary and ghost variants.
- Loading and disabled behavior.
- Event handling.
- Semantic token selection.
- Shared implementation across three themes.
- Responsive requirements.
- Accessibility requirements.
- Planned unit tests.

Do not generate production React code.

### Smoke test B — ProductCard

Prepare an implementation brief for the existing ProductCard specification.

Cover:

- Authoritative product data.
- Component props.
- Price and availability.
- Dynamic product specifications.
- Image fallback.
- Add to Cart behavior where specified.
- Theme-specific visual treatment.
- CSS-first presentation.
- Responsive layout.
- Shared business logic.
- Relevant component dependencies.
- Planned unit tests and browser tests.

Do not introduce discounts, ratings, reviews or unsupported features.

Do not invent API fields.

Do not generate production React code.

## 18. Verify actual skill activation

Use the actual supported invocation mechanism for react-component.

Do not assume a newly created skill is immediately discoverable.

If a fresh Claude Code session is required, document the manual verification steps.

Save:

- Actual smoke test input.
- Actual activation evidence.
- Actual output.
- Loaded context.
- Executed validation commands.
- Evaluation results.

If the skill cannot be invoked, clearly distinguish a manual equivalent test from a real activation test.

Do not mark activation as confirmed based only on reading SKILL.md.

## 19. Evaluate cooperation between skills

Compare the responsibilities of:

- External Frontend Design Skill.
- Custom Design System Skill.
- Custom React Component Skill.

Identify:

- Shared knowledge.
- Unique responsibilities.
- Potential overlapping activation conditions.
- Instruction conflicts.
- Context duplication.
- Appropriate cooperation patterns.

Do not create subagents or multi-agent orchestration yet.

Do not claim automatic skill chaining unless actually verified.

## 20. Create skill documentation

Create:

structure/ai/skills/react-component.md

structure/ai/skills/react-component-smoke-test.md

Document:

- Purpose.
- Skill identifier.
- Actual configuration location.
- Activation mechanism.
- Supporting references.
- Context-loading strategy.
- Implementation workflow.
- Testing workflow.
- Design System integration.
- Scope constraints.
- Smoke test evidence.
- Known limitations.

Update structure/ai/skills/README.md.

## 21. Update project documentation

Update:

- CLAUDE.md
- structure/ai/environment.md
- structure/ai/context-engineering.md
- structure/ai/technical-debt.md
- structure/ai/skills/README.md
- structure/plan_ai_workflow.md
- structure/progress.md
- Relevant validation and token documentation.

Record:

- Actual Design System Skill activation status.
- Actual React Component Skill creation and activation status.
- TD-01 and TD-02 validation status.
- Actual automated test results.
- Step 26 completion status.
- Step 27 — Custom Visual Review Skill pending.

Preserve TD-03, TD-04 and TD-05 until their actual acceptance criteria are met.

Do not rewrite historical reports.

## 22. Constraints

- Create only the Custom React Component Skill and complete the specified validation corrections.
- Do not create the Visual Review Skill yet.
- Do not create subagents.
- Do not initialize the frontend.
- Do not install application dependencies.
- Do not implement production React components.
- Do not modify backend code or API contracts.
- Do not change approved design values without authorization.
- Do not overwrite original Stitch artifacts.
- Do not modify the external Anthropic plugin.
- Do not fabricate skill activation or validation evidence.
- Do not claim frontend tests were executed before test infrastructure exists.
- Do not claim verified WCAG compliance.
- Preserve historical execution records.
- Write documentation and skill instructions in English.

## 23. Save execution report

Write:

structure/steps/phase02-ai_development_environment/result26.md

Include:

1. Task objective.
2. Verified prerequisites.
3. Actual Design System Skill activation status.
4. Step 25 corrections.
5. TD-01 and TD-02 resolution status.
6. Actual validation commands and test results.
7. React Component Skill metadata and file structure.
8. Component implementation workflow.
9. State management and architecture rules.
10. Testing workflow.
11. Button smoke test.
12. ProductCard smoke test.
13. Actual skill activation evidence.
14. Cooperation between skills.
15. Created and modified files.
16. Remaining blockers and limitations.
17. Readiness for Step 27.
18. Task completion status.

Stop after completing Step 26.

Do not create the Visual Review Skill or proceed to the next task automatically.