# Step 64 — Visual Corrections and Token Integrity

**Profile: STANDARD**

## Objective

Resolve N-01, N-02, N-05 and confirmed token regressions from the independent Step 63 review.

Use visual-review and react-component skills with developer and independent reviewer delegation.

## CTA typography

- Introduce component-level CTA typography tokens for font family, weight and text transformation.
- Gaming CTA: Rajdhani 700 uppercase.
- Premium CTA: DM Sans 600, normal case.
- Professional CTA: preserve approved Inter typography.
- Scope the changes to applicable CTAs.
- Preserve other Button variants and nested theme isolation.

## Section headings

Correct Gaming ProductPage section headings, including RelatedProducts, to approved Rajdhani typography and uppercase presentation.

## Token integrity

Strict CSS validation currently fails with three VALUE_MISMATCH errors in Premium and Gaming availability status tokens.

- Restore existing global semantic token contracts.
- Introduce component-level availability presentation tokens where needed.
- Preserve approved Premium neutral text and hidden dot, and Gaming cyan uppercase presentation.
- Replace ancestor-based availability-dot hiding with isolated theme-scoped token behavior.
- Synchronize token documentation.
- Verify contrast against actual component colors.

## Specification badges

N-03 is blocked by the current API contract.

GET /api/products returns Product[], without parameters. Only ProductDetail includes parameters.

Do not invent fields, introduce N+1 requests or modify the backend.

Record the proposed list API extension as a separate owner decision.

## Validation

- Targeted unit and affected browser tests.
- Verify computed CTA fonts, weights and text transformations.
- Verify nested theme isolation.
- Run all five Python token validators. All must pass.
- Typecheck and lint.
- Recapture affected visual candidates.
- Record actual font loading status.

## Deliverables

Create result64.md and update deviation register, technical debt, progress.md and CLAUDE.md.

Report actual agent usage and validation results.

Do not promote visual candidates to the official baseline.

No backend changes, new dependencies, commits or subsequent prompts.

Stop and await project-owner review.