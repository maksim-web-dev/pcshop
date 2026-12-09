# Step 43 — Navigation and NavigationDrawer

**Profile: STANDARD**

## Objective

Implement Navigation (#13) and NavigationDrawer (#14) according to application-shell.md.

Expected registry: 18/43 implemented.

Use the react-component skill and developer + reviewer agents. Load only relevant specification sections and dependencies.

## Implementation

Navigation:
- Semantic navigation links.
- Active route indication with aria-current.
- Existing theme tokens and native keyboard navigation.

NavigationDrawer:
- Compose existing Drawer, Navigation and ThemeSwitcher.
- Controlled open state and close callbacks.
- Preserve navigation and theme selection behavior.
- Verify focus restoration, Escape and responsive behavior.
- Ensure desktop-hidden drawers do not retain scroll lock or focus trapping.

Do not implement Header or Footer yet.

## Targeted corrections

- Preserve nested theme scope in SearchOverlay portals and NavigationDrawer.
- Ensure actual SearchInput and SearchOverlay interactive targets meet 44×44px requirements.
- Complete modal background interaction prevention and cleanup.
- Add regression tests for these corrections.
- Avoid unnecessary refactoring.

## Validation budget

- Typecheck and lint.
- Targeted unit tests for changed components.
- Related E2E tests only, with 2 workers.
- One representative screenshot per new component and mobile drawer verification.
- Do not run the full primitives spec or full regression suite.
- Do not repeat successful tests unless affected by subsequent changes.
- Run token validators only if relevant token files change.

Clarify that execution profiles govern test scope in CLAUDE.md.

## Deliverables

Update showcase registry and fixtures, progress.md and CLAUDE.md.

Create concise result43.md with actual agent invocations, changed files, test results, elapsed time and unresolved issues.

Keep D9 approval status accurate; do not fabricate owner approval.

No new dependencies, backend changes, commits or Step 44 implementation.