# Step 51 — Product Details Components and Domain Checkpoint

**Profile: STANDARD + FULL checkpoint**

## Objective

Implement SpecificationTable (#34), ProductDescription (#35) and RelatedProducts (#36).

Expected registry: 36/43 implemented.

Verify Steps 49–50 completion. Load relevant specification sections only.

## Implementation

SpecificationTable:
- Semantic key-value table with accessible caption and row headers.
- Map backend parameters to display labels, values and units.
- Handle long content and empty data.
- Use approved typography and border tokens.

ProductDescription:
- Render backend nullable description safely as plain text.
- Preserve readable paragraphs.
- Do not introduce unsupported HTML rendering or unsafe dangerouslySetInnerHTML usage.

RelatedProducts:
- Reuse ProductGrid and ProductCard.
- Accept parent-provided product data.
- Exclude current and inactive products.
- Maximum three related products according to approved page behavior.
- Hide the section when empty.
- Do not invent a recommendation endpoint.

## Targeted corrections

- Align SortSelect with the default API sorting.
- Verify pagination boundaries.
- Review all domain component contracts and API presentation mappings.
- Confirm unresolved TD-06/07/08/09 decisions and accurately document their status.

## FULL checkpoint

Run once after implementation and corrections:

- Typecheck and lint.
- Full unit suite.
- Full E2E suite with 2 workers.
- Production build.
- All five Python token validators.

Perform representative domain component visual checks across all three themes and responsive viewports.

Do not repeat successful validation unnecessarily.

## Deliverables

Create concise result51.md with implementation summary, actual agent usage, validation results, elapsed time and remaining debt.

Update showcase registry, progress.md and CLAUDE.md.

Confirm Product & Catalog group completion only when acceptance criteria are satisfied.

No new dependencies, backend changes, commits or Page Sections implementation.