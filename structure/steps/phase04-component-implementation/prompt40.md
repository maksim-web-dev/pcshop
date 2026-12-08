# Step 40 — Dialog, Drawer and Workflow Optimization

## Objective

Implement Dialog and Drawer according to the approved UI Primitives specification.

Expected registry: 12/43 implemented.

## Workflow optimization

The project owner requests shorter execution times and reduced context consumption.

Introduce three execution profiles in the existing orchestration documentation and relevant skills:

- FAST: simple components, one implementation session, targeted validation.
- STANDARD: complex components, developer and independent reviewer, targeted browser validation.
- FULL: phase or component-group closure, complete regression and required visual/accessibility review.

Update CLAUDE.md to reference these profiles. Remove redundant instructions and move historical step summaries to the progress tracker where appropriate.

Keep architecture, authorization, accessibility and evidence requirements unchanged.

Load only relevant specification sections. Avoid duplicate context loading, redundant agent calls and repeated validation.

## Implementation — STANDARD

Apply the react-component skill.

Use a frontend-developer agent and an independent code-reviewer. Additional agents only when justified.

Implement Dialog first, then Drawer.

Follow authoritative component contracts and existing tokens.

Verify:

- Controlled open/close behavior.
- Focus trapping and restoration.
- Escape and approved backdrop behavior.
- Scroll locking and cleanup.
- Accessible dialog name and description.
- Background interaction prevention.
- Reduced motion.
- Nested theme scope preservation, including portal rendering.

Reuse Dialog behavior in Drawer where appropriate.

No new dependencies.

## Showcase and testing

Register both components using existing showcase conventions.

Add targeted unit and Playwright tests covering behavior, accessibility and theme isolation.

Use three-theme comparison screenshots and one mobile verification per component. Additional screenshots only when necessary.

Review previous Step 39 findings relevant to these components. Ensure Card composition and Button loading accessibility do not introduce regressions.

## Final UI Primitives checkpoint — FULL validation

Run typecheck, lint, full unit suite, full E2E suite, production build and Python token validators once after implementation and corrections.

Do not repeat the complete suite after each minor change.

Report actual results and elapsed time for:

- Context loading and planning.
- Implementation.
- Agent reviews.
- Automated testing.
- Browser verification.
- Total execution, if measurable.

## Deliverables

Create a concise result40.md containing implementation summary, agent invocations, validation results, timing, blockers and remaining debt.

Update CLAUDE.md, orchestration documentation and progress.md.

Preserve historical records.

No backend changes, unapproved dependencies, commits or subsequent component implementation.

Stop after Step 40.