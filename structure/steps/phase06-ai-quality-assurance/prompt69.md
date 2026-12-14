# Step 69 — Final Visual Acceptance

**Profile: FULL**

## Objective

Complete the final functional and visual quality gate after Step 67b image integration.

Preserve existing business functionality and architecture.

## Visual regression corrections

The candidates directory currently contains 45 PNG files instead of 36.

- Restore canonical screenshot naming: `{theme}-{page}-{viewport}.png`.
- Remove obsolete duplicate candidates.
- Recapture the complete 36-combination matrix using the existing visual test infrastructure.
- Verify actual image loading and font availability.
- Run two independent capture passes and compare reproducibility.
- Regenerate visual-review-manifest.json with current metadata.
- Remove obsolete missing-hero-assets limitations.

## Final visual review

Invoke the independent visual-reviewer agent.

Review all four pages across three themes and three approved viewports.

Record remaining deviations with severity and evidence.

Verify the three image-related IMPL_VERIFY N/A decisions against actual layout and approved specifications.

Check theme switching without page reload, preserving cart, filters and application state.

Verify responsive overflow and nested theme isolation.

Fix confirmed critical or major defects only. Do not introduce a new redesign.

## Final validation

Run once after corrections:

- Frontend typecheck and lint.
- Full frontend unit and functional E2E suites.
- Frontend production build.
- All five Python token validators.
- Visual comparison utility tests.

Reuse Step 68 backend validation if backend files remain unchanged.

## Deliverables

Create result69.md containing actual validation results, agent usage, the final 36-candidate review matrix and remaining deviations.

Update progress.md, technical-debt.md and CLAUDE.md.

Record security vulnerabilities as deployment blockers, not visual defects.

Prepare a concise human-approval checklist.

Do not approve or promote visual candidates to official baselines automatically.

No new dependencies, backend changes, commits or subsequent prompts.

Stop and await project-owner approval.