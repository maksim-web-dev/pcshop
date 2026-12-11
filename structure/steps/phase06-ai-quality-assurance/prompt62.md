# Step 62 — AI-Assisted Visual Review

**Execution profile: FULL**

## Objective

Perform a systematic AI-assisted visual review of PCShop across all three themes, four pages and three viewport sizes.

Compare the actual React implementation against human-approved design specifications and Stitch visual references.

Produce an evidence-based deviation report for project-owner review.

Do not automatically redesign pages, fix visual deviations or approve regression baselines.

## 1. Context loading

Load:

- structure/plan.md
- structure/progress.md
- structure/plan_frontend_testing.md
- structure/design/design-baseline.md
- structure/design/design-system.md
- structure/design/responsive-design.md
- structure/ai/skills/visual-review.md
- structure/steps/phase06-ai-quality-assurance/result61a.md
- CLAUDE.md
- Visual Reviewer agent definition
- QA Engineer agent definition
- Visual Review Skill and deviation report template

Load page-specific design guidance and screenshots individually during each review.

Follow context-engineering rules. Do not load all design artifacts into every agent context.

## 2. Visual review preparation

Complete the following focused infrastructure corrections:

- Make compare_runs.py reject empty, incomplete or unexpected screenshot matrices.
- Add regression tests for empty directories, missing files, extra files, different dimensions and different pixels.
- Ensure reproducibility runs do not accidentally reuse stale candidates.
- Document the exact reference environment and required Python/Pillow dependencies.
- Complete visual-review-manifest.json with route, viewport width and height, dataset reference, approved guidance path, font status, reproducibility results and known limitations.
- Record actual browser and Node.js versions.

Do not reopen the entire functional E2E suite.

Record remaining E2E reliability gaps as mandatory Step 65 regression tasks.

## 3. Prepare representative visual states

Use deterministic, contract-compatible test data.

The CatalogPage review must include:

- Populated product grid.
- Product type navigation.
- Selected category.
- Dynamic filter controls.
- Sorting.
- Pagination.
- Mobile FilterDrawer.

The ProductPage review must include:

- Product gallery.
- PurchaseSection.
- Description.
- Specifications.
- Populated Related Products.

Verify HomePage includes all required sections.

Verify NotFoundPage uses the unmatched-route state.

Preserve the required 36-image core matrix.

Create supplementary review-only screenshots where interactive components cannot be evaluated from the default page state.

Document all placeholders and missing production assets.

Do not modify backend implementation or seed data.

## 4. Font, image and content readiness

Verify the expected fonts and required font weights have loaded.

Verify image loading and decoding.

Wait for all required page sections before capturing screenshots.

If fonts or approved assets are unavailable, classify affected review criteria as BLOCKED or limited.

Do not classify fallback rendering as an approved visual baseline.

Do not modify production font configuration without approval.

## 5. Invoke Visual Review Skill and agents

Use the project's visual-review skill and Visual Reviewer Agent.

Use Playwright MCP for live browser inspection where available.

Review each theme and page combination independently.

The agent must receive:

- Actual screenshot.
- Relevant approved Stitch screenshot.
- Relevant approved-design-guidance.md.
- Page specification.
- Relevant theme tokens.
- Responsive rules.

For NotFoundPage, use the shared NotFoundPage specification and established theme guidance. No separate Stitch reference is required.

If an agent or skill is unavailable, report the blocker explicitly.

Do not fabricate agent invocation or independent review findings.

## 6. Review matrix

Review all 36 combinations:

Themes:
- professional
- premium
- gaming

Pages:
- HomePage
- CatalogPage
- ProductPage
- NotFoundPage

Viewport widths:
- 1440px
- 768px
- 390px

Evaluate every combination using:

- Theme identity.
- Page structure and required sections.
- Header and Footer.
- Typography and heading hierarchy.
- Colors and semantic token usage.
- Spacing and alignment.
- ProductCard and ProductGrid presentation.
- CTA hierarchy.
- Image proportions.
- Responsive behavior.
- Horizontal overflow.
- Content density and readability.
- Visible interaction affordances.

Evaluate supplementary interactive states separately.

Do not claim full WCAG compliance. Detailed accessibility verification belongs to Step 63.

## 7. Source-of-truth rules

Follow the established project source hierarchy:

1. API contracts and approved functionality.
2. Human-approved design decisions.
3. Shared Design System.
4. Approved per-page/per-theme design guidance.
5. Page and responsive specifications.
6. Original Stitch artifacts as visual references.

Do not treat every difference from Stitch as a defect.

Distinguish:

- Confirmed implementation defects.
- Approved deviations.
- Specification conflicts.
- Missing production assets.
- Backend data limitations.
- Review environment limitations.
- New design suggestions requiring human approval.

Do not silently resolve conflicts.

## 8. Deviation reporting

For every confirmed deviation record:

- Unique ID.
- Theme.
- Page.
- Viewport.
- Component or section.
- Severity: CRITICAL / MAJOR / MINOR.
- Expected behavior or appearance.
- Actual behavior or appearance.
- Screenshot evidence.
- Exact specification reference.
- Likely implementation location.
- Proposed correction.
- Whether human approval is required.

Use ACCEPTED and BLOCKED classifications where appropriate.

Group recurring defects that share the same root cause.

Do not duplicate a shared component defect as unrelated findings across dozens of screenshots.

Produce a 36-entry review coverage matrix with PASS / FAIL / BLOCKED status.

Do not mark unreviewed criteria as PASS.

## 9. Prioritize proposed corrections

Group findings into:

- Shared Design System or token defects.
- Shared component defects.
- Theme-specific presentation defects.
- Page-specific layout defects.
- Responsive defects.
- Missing assets or test data.
- Accepted deviations.

Recommend a minimal correction sequence.

Prefer CSS token changes over duplicated theme-specific components.

Preserve shared business logic and component contracts.

Do not implement the proposed visual corrections during this step.

## 10. Review artifacts

Create:

structure/steps/phase06-ai-quality-assurance/artifacts/step62/

Include:

- visual-review-report.md
- deviation-register.md
- review-coverage-matrix.md
- proposed-correction-plan.md

Link all relevant screenshot evidence and approved design references.

Record review limitations explicitly.

## 11. Validation

Run:

- Comparator regression tests.
- npm run typecheck.
- npm run lint.
- npm run build.
- Visual candidate capture.
- Reproducibility verification if candidates change.
- All five Python validators.

Invoke the independent Code Reviewer for infrastructure changes.

Invoke QA Engineer to verify review matrix completeness and screenshot readiness.

Report actual execution results.

Do not claim successful execution of unavailable checks.

## 12. Execution records

Create:

structure/steps/phase06-ai-quality-assurance/result62.md

Include:

- Agent and skill invocation records.
- Infrastructure preparation.
- Review coverage.
- Confirmed deviation counts by severity.
- Accepted deviations.
- Blocked criteria.
- Proposed correction sequence.
- Changed files.
- Validation results.
- Remaining Step 65 regression obligations.
- Decisions requiring project-owner approval.

Update structure/plan.md, structure/progress.md and CLAUDE.md.

Correct stale roadmap statuses and repository navigation descriptions.

Preserve historical execution records.

## Scope restrictions

- No redesign.
- No automatic implementation of visual corrections.
- No unrelated production code changes.
- No backend modifications.
- No new dependencies without approval.
- No changes to original Stitch artifacts.
- No baseline approval or promotion.
- No automatic commits.
- Do not begin Step 63.

Stop after completing the visual review and await project-owner decisions.