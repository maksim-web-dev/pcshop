# Step 63 — Visual Corrections

**Profile: STANDARD**

## Objective

Resolve the Step 62 deviation register using the existing approved specifications and CSS-first architecture.

Apply the visual-review and react-component skills. Use frontend-developer and independent visual-reviewer agents.

## Correction decisions

1. D-01/D-02/D-04: Correct NotFoundContent display font and conflicting font weight.
2. D-03: Use CSS-first text-transform tokens. Gaming headings and applicable CTAs use uppercase; Premium and Professional use none. Preserve nested theme isolation.
3. D-05: Premium ProductPage PurchaseSection must use primary CTA. Preserve secondary CTA on Premium ProductCard.
4. D-06: Implement specification badges by reusing or extending Badge. Read product.parameters[], not product.specs. Professional displays GPU/RAM/CPU; Premium and Gaming display GPU/RAM where available. Never fabricate values.
5. D-07: Use md:grid-cols-2 for ProductPage content and loading skeleton. Preserve mobile single-column layout.
6. IV-01: Verify computed font family, font weight and loaded fonts before correcting ProductPage and CatalogPage headings.
7. ENV-02: Preserve the specified primary CTA keyboard focus on NotFoundPage. Correct focus behavior or test issues without removing the accessibility requirement.

Also correct AvailabilityIndicator presentation according to approved Premium and Gaming specifications.

## Validation

- Targeted unit and affected browser tests.
- Typecheck and lint.
- Relevant token validators.
- Verify computed styles across all three themes.
- Capture a new complete 36-candidate visual matrix.
- Run the reproducibility comparison.
- Review all affected combinations against approved guidance.
- Record actual font loading status.

Do not approve or promote candidates to the official baseline.

Do not introduce new dependencies, backend changes, unsupported API fields or unrelated redesigns.

## Deliverables

Create result63.md and update the deviation register, review matrix, screenshot manifest, technical debt, progress.md and CLAUDE.md.

Record actual agent invocations, test results and unresolved deviations.

Stop after Step 63. Await project-owner review before baseline approval or subsequent steps.