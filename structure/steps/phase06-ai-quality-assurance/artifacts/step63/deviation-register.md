# Deviation Register — Step 63 Visual Review

**Review date:** 2026-12-12  
**Reviewer:** AI Visual Reviewer (Claude Sonnet 4.6, Mode B — screenshots + source analysis)  
**Coverage:** 36 combinations (3 themes × 4 pages × 3 viewports)  
**Evidence base:** 36 official visual regression candidates (`e2e/visual/__candidates__/`), source-code analysis, browser DevTools verification (IV-01)  
**Step 62 register:** `artifacts/step62/deviation-register.md`

---

## Severity key

| Severity | Meaning |
|----------|---------|
| CRITICAL | Contradicts explicit spec value; visually prominent; likely user-facing regression |
| MAJOR | Structural or typographic error against approved spec; affects most users |
| MINOR | Subtle contrast/weight/sizing deviation; approved spec exists |
| IMPL_VERIFY | Likely deviation based on code analysis; requires DevTools confirmation |

---

## Step 62 Deviations — Resolution Status

| ID | Severity | Description | Step 63 Status |
|----|----------|-------------|----------------|
| D-01 | MAJOR | Premium NotFoundPage: missing `font-display` on 404 indicator | **RESOLVED** |
| D-02 | MAJOR | Gaming NotFoundPage: missing `font-display` on 404 indicator and h1 | **RESOLVED** |
| D-03 | MAJOR | Gaming NotFoundPage: h1/CTAs not uppercase | **RESOLVED** |
| D-04 | MINOR | Premium NotFoundPage: `font-bold` conflicts with `font-heading` on 404 indicator | **RESOLVED** |
| D-05 | CRITICAL | Premium ProductPage: CTA `secondary` outline instead of `primary` dark fill | **RESOLVED** |
| D-06 | MAJOR | All themes ProductPage: SpecBadge not rendered | **RESOLVED** |
| D-07 | MAJOR | All themes ProductPage 768px: two-column starts at 1024px instead of 768px | **RESOLVED** |
| IV-01 | IMPL_VERIFY | Gaming/Premium ProductPage and CatalogPage h1 font family | **RESOLVED** |

---

## N-01 — Gaming CTA button: sentence case (should be uppercase)

| Field | Value |
|-------|-------|
| **ID** | N-01 |
| **Severity** | MAJOR |
| **Theme** | gaming |
| **Page** | ProductPage, CatalogPage, HomePage |
| **Viewport** | all (1440, 768, 390) |
| **Component** | Button (via PurchaseSection, ProductCard) — "Add to Cart" CTA |
| **Expected** | "ADD TO CART" — uppercase per Gaming spec §5: "Rajdhani 700 UPPERCASE" |
| **Actual** | "Add to Cart" — sentence case. `Button` component does not apply `text-transform-display` class |
| **Screenshot evidence** | `e2e/visual/__candidates__/gaming-product-1440.png`, `gaming-catalog-1440.png` |
| **Spec reference** | Gaming product approved-design-guidance.md §5; gaming catalog approved-design-guidance.md card CTA |
| **Implementation location** | `src/components/ui/Button.tsx` — baseClasses lack `text-transform-display` |
| **Root cause** | D-03 correction applied `text-transform-display` to NotFoundContent and CatalogPage h1 only. The `Button` component was not updated. `--text-transform-display: uppercase` token is in place for gaming but not applied to the Button. |
| **Proposed correction** | Add `text-transform-display` to Button base classes (or specifically to the primary variant classes). CSS-first approach is preferred: the token already resolves to `none` for professional/premium, so this would only affect gaming. |
| **Human approval required** | Yes — confirm CSS-first approach (add to Button base) vs. prop-based approach |

---

## N-02 — Gaming CTA button: Inter font instead of Rajdhani

| Field | Value |
|-------|-------|
| **ID** | N-02 |
| **Severity** | MAJOR |
| **Theme** | gaming |
| **Page** | ProductPage, CatalogPage, HomePage |
| **Viewport** | all (1440, 768, 390) |
| **Component** | Button (via PurchaseSection, ProductCard) — "Add to Cart" CTA |
| **Expected** | Rajdhani (`--font-display`) per Gaming spec §5: "Rajdhani 700 UPPERCASE" |
| **Actual** | Inter (`font-body`) — Button baseClasses include `font-body font-body-weight` |
| **Screenshot evidence** | `e2e/visual/__candidates__/gaming-product-1440.png` — CTA text visually Inter, not Rajdhani |
| **Spec reference** | Gaming product approved-design-guidance.md §5 |
| **Implementation location** | `src/components/ui/Button.tsx` — baseClasses: `font-body font-body-weight` |
| **Root cause** | Same root as N-01. IV-01 fix introduced `--font-page-h1` token for page h1 elements but did not address Button CTA font in gaming context. |
| **Proposed correction** | Add `font-display` to Button base classes. For gaming this resolves to Rajdhani; for professional/premium it resolves to their respective display fonts (Inter for professional, Playfair Display for premium). Note: Playfair Display CTA may not match premium spec — confirm premium CTA font expectation before applying globally. Alternative: apply `font-display` only to primary variant. |
| **Human approval required** | Yes — scope of font change (all variants vs primary only; interaction with premium CTA font) |

---

## N-03 — All themes CatalogPage and HomePage: spec badges absent on ProductCard

| Field | Value |
|-------|-------|
| **ID** | N-03 |
| **Severity** | MAJOR |
| **Theme** | all |
| **Page** | CatalogPage, HomePage (featured products) |
| **Viewport** | all (1440, 768, 390) |
| **Component** | ProductCard — spec badge area |
| **Expected** | 2 spec badges (GPU, RAM) for premium/gaming; 3 badges (GPU, RAM, CPU) for professional per approved design guidance for catalog cards |
| **Actual** | No spec badges visible on any catalog card or homepage featured card in any theme |
| **Screenshot evidence** | `e2e/visual/__candidates__/professional-catalog-1440.png`, `gaming-catalog-1440.png`, `premium-catalog-1440.png` |
| **Spec reference** | All three catalog approved-design-guidance.md files — product card structure section |
| **Implementation location** | `src/components/domain/ProductCard.tsx` — no SpecBadge component imported or rendered |
| **Root cause** | D-06 correction added SpecBadge to ProductPage only. ProductCard (used in CatalogPage and HomePage) was not updated. |
| **Proposed correction** | Add optional `parameters?: ProductParameter[]` prop to ProductCard. Import and render SpecBadge inside ProductCard (between product name and price/CTA area). Thread `theme` prop or use Zustand `useThemeStore` inside SpecBadge. Update CatalogPage and HomePage callers to pass `parameters` from API response. |
| **Human approval required** | Yes — confirm spec badge placement within ProductCard layout (above/below price); confirm `parameters` passed from API (available in ProductListItem type) |

---

## Pre-Existing Issues (Not Introduced by Step 63)

### N-04 — Simplified footer (pre-existing)

| Field | Value |
|-------|-------|
| **ID** | N-04 |
| **Severity** | ACCEPTED |
| **Description** | Footer shows lightweight strip (Home/Catalog links + copyright) instead of 4-column design from stitch files. Consistent across all pages and themes. |
| **Status** | Pre-existing; not introduced by Step 63. No code fix in this step. |

### N-05 — Gaming ProductPage h2 headings use Inter not Rajdhani (pre-existing)

| Field | Value |
|-------|-------|
| **ID** | N-05 |
| **Severity** | MAJOR |
| **Theme** | gaming |
| **Page** | ProductPage |
| **Component** | Section h2 headings ("ABOUT THIS PRODUCT", "SPECIFICATIONS") |
| **Expected** | Rajdhani 700 20px UPPERCASE — Gaming spec §6/§7 |
| **Actual** | Inter uppercase (via text-transform-display) — `font-heading` without `font-display` |
| **Status** | Pre-existing; not introduced by Step 63. Requires `font-display` added to h2 elements in ProductPage. |
| **Human approval required** | Yes — confirm scope in next correction step |

---

## Known Limitations (Carried from Step 62)

| ID | Description |
|----|-------------|
| KL-01 | Hero/product image assets absent (no backend media storage) — accepted |
| KL-02 | Related Products section absent for review product (no sibling products in Gaming PC category) — expected |
| KL-03 | "No filters available" for review product type — backend data limitation |
| ENV-02 | `autoFocus` on NotFoundContent CTA — preserved per project-owner decision; noted as UX anomaly |
