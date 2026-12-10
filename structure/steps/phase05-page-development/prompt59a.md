# Step 59a — Targeted Functional Corrections

**Profile: STANDARD — Test-Driven Development**

Step 59 is not accepted yet. Independent source review confirmed the following unresolved defects.

Fix only these defects.

## 1. CartStore and PurchaseSection

Files: cartStore.ts, PurchaseSection.tsx, ProductPage.tsx.

Separate total stock from remaining purchase capacity.

CartStore must receive total backend stock. QuantitySelector must receive remaining capacity.

Reject invalid quantity and stock values instead of silently correcting them.

Required regression cases:

- Stock=10, existing cart quantity=6, add=4: returns 4, final quantity=10.
- Stock=10, existing quantity=10, add=1: returns 0.
- Stock=0: returns 0.
- Negative, fractional, NaN and Infinity quantity: returns 0 without mutation.
- Invalid stock: returns 0.
- Stock=200, existing quantity=98, add=5: returns 1.
- Success feedback only when actual added quantity is positive.

Do not use remaining capacity as maxStock.

## 2. FilterDrawer

Replace the ambiguous explicitCloseRef lifecycle with explicit draft ownership and dismissal reasons.

Required regression cases:

- Mount with empty filters, change desktop filters, open drawer: current applied filters are selected.
- Change draft, Cancel/Escape/backdrop: discard draft.
- Reopen after cancellation: initialize from current applied filters.
- Resize while draft exists: preserve draft without changing URL.
- Apply: update URL exactly once.

## 3. Catalog pagination

Use isPlaceholderData from TanStack Query.

Do not correct pagination using metadata from a previous query.

Add a regression test where previous metadata has one page, while the requested query legitimately has multiple pages.

## 4. Catalog presentation

- Premium mobile: one column.
- Gaming/Professional mobile: two columns where space permits.
- Tablet: two columns.
- Desktop: three columns.
- Make URL limit handling consistent with actual requests.

## Execution rules

Write failing regression tests before each fix. Record RED and GREEN results.

Invoke an independent code-reviewer after implementation.

Run targeted unit tests, affected Catalog/Product E2E tests, typecheck and lint.

Do not run unrelated suites or repeat successful checks.

Create result59a.md with exact test cases, actual results, changed files and unresolved issues.

Do not close Phase 5 automatically.

No new dependencies, backend changes, commits or subsequent prompts.

Stop and await owner review.