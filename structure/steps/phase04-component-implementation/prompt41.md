# Step 41 — Application Shell Foundations

**Execution profile: FAST**

## Objective

Implement:

- CartBadge.
- Breadcrumbs.

Review the existing ThemeSwitcher for compatibility with the new UI primitives. Modify it only if necessary.

Expected registry: 14/43 implemented.

## Preconditions

Verify that Step 40 is complete and its acceptance criteria are satisfied. If blocking issues remain, report them before proceeding.

## Implementation

Follow the approved component specifications, CLAUDE.md and the react-component skill.

Load only relevant specification sections and existing dependencies.

### CartBadge

- Follow the approved props contract.
- Display the supplied cart quantity.
- Use existing Badge and IconButton primitives where appropriate.
- Preserve accessible cart quantity information.
- Do not implement cart store or checkout functionality.

### Breadcrumbs

- Follow the approved props contract.
- Support navigation links and the current page.
- Use semantic navigation and aria-current.
- Support long labels and responsive layouts.
- Do not invent application routes.

### ThemeSwitcher

- Check compatibility with the implemented UI primitives.
- Preserve theme persistence, accessibility and existing behavior.
- Avoid unnecessary refactoring.

## Validation

- Add showcase fixtures for the two new components.
- Verify all three themes using comparison mode.
- Capture one representative comparison screenshot per new component.
- Run typecheck, lint, targeted unit and related E2E tests.
- Run additional validation only when affected by the changes.
- Use additional agents only when justified.

## Deliverables

Create a concise result41.md containing:

- Implementation summary.
- Changed files.
- Actual agent and skill usage.
- Validation results.
- Execution time.
- Remaining issues.

Update progress.md and CLAUDE.md.

Preserve approved design decisions and historical records.

Do not introduce dependencies, modify backend logic, create commits or begin Step 42.