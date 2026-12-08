# Step 42 — SearchInput and SearchOverlay

**Profile: STANDARD**

## Objective

Implement SearchInput (#16) and SearchOverlay (#17) according to application-shell.md and existing component contracts.

Expected registry: 16/43 implemented.

Load only relevant context. Apply react-component skill and use developer + reviewer agents.

## Shared modal corrections

Before implementing SearchOverlay:

- Preserve nested theme scopes when rendering Dialog and Drawer portals. Do not modify global theme state.
- Fix focus restoration on close and unmount.
- Verify focus trapping and background interaction prevention.
- Constrain Dialog height and support scrollable long content.
- Use --dialog-max-width for default Dialog size.
- Correct Drawer mobile full-width behavior and restore specified slide animation with reduced-motion support.
- Prevent CartBadge overlay from intercepting clicks.

Add targeted regression tests.

## Search components

SearchInput:

- Controlled value and callbacks.
- Native search form, Enter and search-button submission.
- Clear action and loading state.
- Accessible names and existing tokens.

SearchOverlay:

- Controlled open state and internal query.
- Full-screen modal presentation.
- Focus search input on open; restore focus on close.
- Escape, backdrop dismissal and keyboard focus trap.
- Reuse shared modal behavior where appropriate.

Do not implement Header, API requests or navigation logic. Follow approved contracts.

## Execution efficiency

Clarify in CLAUDE.md that execution profiles govern validation scope.

Set Playwright local workers to 2; keep CI workers unchanged. Report actual timing and stability.

Run only:

- Typecheck and lint.
- Targeted unit tests.
- Related E2E tests.
- One representative visual comparison per component and mobile overlay verification.

Do not run full regression, production build or unrelated validators unless shared changes specifically require them. Do not repeat successful checks.

## Deliverables

Register showcase fixtures and create concise result42.md with actual agent usage, corrections, validation results, timing and blockers.

Update progress.md and CLAUDE.md. Record the unresolved Step 41 full-suite timeout accurately.

Do not introduce dependencies, rewrite historical reports, create commits or start Step 43.