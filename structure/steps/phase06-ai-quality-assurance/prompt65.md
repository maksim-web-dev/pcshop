# Step 65 — Accessibility and Shared Visual Consistency

**Profile: STANDARD**

## Objective

Complete accessibility validation and remaining shared presentation corrections before visual baseline approval.

## Shared visual corrections

- Review HeroBanner and NotFoundContent primary Link CTAs.
- Apply approved CTA typography tokens where required by their specifications.
- Preserve Premium and Professional typography.
- Document new component tokens in the relevant token specifications.
- Verify nested theme isolation for CTA typography, availability colors and dot visibility.

## Accessibility validation

Review all four pages across three themes.

- Keyboard navigation and visible focus.
- Skip links and semantic landmarks.
- Modal focus trapping and restoration.
- Background inert behavior.
- Accessible names and status announcements.
- Filter and pagination controls.
- Reduced-motion behavior.
- 44px interactive target requirements.
- Resolve the seven remaining IMPL_VERIFY contrast checks using actual browser-computed styles.

Do not claim full WCAG compliance.

## Responsive validation

Check overflow and layout at 390px, 768px and 1440px.

Correct confirmed defects only.

## Technical debt

- Record missing hero and category assets separately.
- Keep N-03 blocked pending owner approval of API extension.
- Do not introduce per-product detail requests.
- Remove stale resolved issues from CLAUDE.md.
- Reconcile the component inventory regarding SpecBadge.

## Validation

Use targeted tests, Playwright MCP and relevant Python validators.

Capture affected screenshots.

Do not promote candidates to the official baseline.

Create result65.md with accessibility evidence, actual test results, agent usage and unresolved issues.

No new dependencies, backend changes, commits or subsequent prompts.

Stop and await owner review.