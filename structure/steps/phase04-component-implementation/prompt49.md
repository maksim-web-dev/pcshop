# Step 49 — FilterPanel and FilterDrawer

**Profile: STANDARD**

## Objective

Implement FilterPanel (#25) and FilterDrawer (#26).

Expected registry: 31/43 implemented.

Use react-component skill and actual developer + reviewer delegation. Load relevant component and responsive specification sections only.

## Implementation

Reuse FilterSection, FilterChip and Drawer.

- Desktop: immediate filter changes.
- Mobile/tablet: staged changes, Apply and Cancel.
- Preserve draft filters during theme switching and viewport resizing.
- Do not silently apply draft filters on resize.
- Explicit cancellation discards the draft.
- Parent owns applied state, draft lifecycle and API integration.
- Use existing category parameter contracts, not the nonexistent /api/products/filters endpoint.
- Preserve raw single-value parameter values.
- Follow approved sidebar width tokens. Report TD-09 conflicts.

## Targeted corrections

- Use useId for independent FilterSection IDs and radio groups.
- Support clearing an individual selection.
- Ensure FilterChip removal and collapsible headings meet 44px interactive target requirements.
- Complete shared modal background isolation using inert or an equivalent accessible mechanism.
- Verify focus restoration, scroll locking and cleanup.
- Fix independent showcase scenario remounting where necessary.

## Validation

Run typecheck, lint, targeted unit and related E2E tests with 2 workers.

Test Apply/Cancel, resize preservation, independent radio groups, modal isolation and theme switching.

Capture representative desktop and mobile screenshots.

No full regression or unrelated validation.

## Deliverables

Update showcase registry, progress.md, technical debt and CLAUDE.md.

Create concise result49.md with actual test results, agent usage, elapsed time and remaining issues.

No new dependencies, backend changes, commits or Step 50 implementation.