# Deviation Register — Step 62 Visual Review

**Review date:** 2026-12-11  
**Reviewer:** AI Visual Reviewer (Claude Sonnet 4.6, Mode B — Playwright MCP browser)  
**Coverage:** 36 combinations (3 themes × 4 pages × 3 viewports)  
**Evidence base:** 36 official visual regression candidates (`e2e/visual/__candidates__/`), supplementary screenshots in `artifacts/step62/screenshots/`, agent browser observations, source-code analysis  

---

## Severity key

| Severity | Meaning |
|----------|---------|
| CRITICAL | Contradicts explicit spec value; visually prominent; likely user-facing regression |
| MAJOR | Structural or typographic error against approved spec; affects most users |
| MINOR | Subtle contrast/weight/sizing deviation; approved spec exists |
| IMPL_VERIFY | Likely deviation based on code analysis; requires DevTools confirmation |

---

## D-01 — Premium NotFoundPage: incorrect font family on h1 and 404 indicator

| Field | Value |
|-------|-------|
| **ID** | D-01 |
| **Severity** | MAJOR |
| **Theme** | premium |
| **Page** | NotFoundPage |
| **Viewport** | all (1440, 768, 390) |
| **Component** | NotFoundContent — `<p>` 404 indicator, `<h1>` |
| **Expected** | Playfair Display (`--font-display`) for the decorative 404 numeral and h1 "Page Not Found" |
| **Actual** | DM Sans (body font inherited) — no Playfair Display applied |
| **Screenshot evidence** | `e2e/visual/__candidates__/premium-not-found-1440.png` |
| **Spec reference** | Premium approved design guidance; `--font-display: var(--primitive-font-playfair)` in `themes/premium.css` |
| **Implementation location** | `src/components/domain/NotFoundContent.tsx` lines 23 (`<p>`) and 27 (`<h1>`) |
| **Root cause** | Both elements use `font-heading` Tailwind class. `font-heading` maps to `fontWeight.heading` in `tailwind.config.ts` — it sets **font-weight only** (via `--weight-heading`), NOT font-family. The `font-display` class (which sets `font-family: var(--font-display)`) is missing. |
| **Proposed correction** | Add `font-display` class alongside `font-heading` on lines 23 and 27 of `NotFoundContent.tsx` |
| **Human approval required** | No — straightforward alignment with approved spec |

---

## D-02 — Gaming NotFoundPage: incorrect font family on h1 and 404 indicator

| Field | Value |
|-------|-------|
| **ID** | D-02 |
| **Severity** | MAJOR |
| **Theme** | gaming |
| **Page** | NotFoundPage |
| **Viewport** | all (1440, 768, 390) |
| **Component** | NotFoundContent — `<p>` 404 indicator, `<h1>` |
| **Expected** | Rajdhani (`--font-display`) for 404 numeral and h1 |
| **Actual** | Inter (body font inherited) — Rajdhani not applied |
| **Screenshot evidence** | `e2e/visual/__candidates__/gaming-not-found-1440.png` |
| **Spec reference** | Gaming approved design guidance; `--font-display: var(--primitive-font-rajdhani)` in `themes/gaming.css` |
| **Implementation location** | `src/components/domain/NotFoundContent.tsx` lines 23 and 27 |
| **Root cause** | Same root cause as D-01: `font-heading` only sets font-weight; `font-display` class missing |
| **Proposed correction** | Same fix as D-01 — add `font-display` class to lines 23 and 27 |
| **Human approval required** | No |

---

## D-03 — Gaming NotFoundPage: h1 and CTA text not uppercase

| Field | Value |
|-------|-------|
| **ID** | D-03 |
| **Severity** | MAJOR |
| **Theme** | gaming |
| **Page** | NotFoundPage |
| **Viewport** | all (1440, 768, 390) |
| **Component** | NotFoundContent — `<h1>`, `<Link>` CTA "Browse all products", secondary link "Go to Home" |
| **Expected** | UPPERCASE text ("PAGE NOT FOUND", "BROWSE ALL PRODUCTS", "GO TO HOME") — consistent with Gaming theme where all headings and interactive labels are uppercase |
| **Actual** | Mixed-case ("Page Not Found", "Browse all products", "Go to Home") |
| **Screenshot evidence** | `e2e/visual/__candidates__/gaming-not-found-1440.png` |
| **Spec reference** | Gaming design guidance — Rajdhani display font with text-transform uppercase for all headings and CTAs |
| **Implementation location** | `src/components/domain/NotFoundContent.tsx` lines 23 (indicator), 27 (h1), 33 (Link CTA), 36 (secondary link) |
| **Root cause** | No `uppercase` Tailwind class applied to Gaming-specific text elements. Gaming homepage and ProductPage section headings correctly use uppercase through component-level classes; NotFoundContent does not. |
| **Proposed correction** | Add `uppercase` class to h1 and CTA elements, OR apply `text-transform: uppercase` via Gaming theme CSS token for display-level text. If theme-conditional rendering is needed, consider a `useTheme()` hook to conditionally add the class. |
| **Human approval required** | Yes — confirm whether the 404 numeral indicator should also be uppercase (it already renders as "404" which is case-invariant, but confirm treatment of the decorative indicator text) |

---

## D-04 — Premium NotFoundPage: conflicting font-weight on 404 indicator

| Field | Value |
|-------|-------|
| **ID** | D-04 |
| **Severity** | MINOR |
| **Theme** | premium |
| **Page** | NotFoundPage |
| **Viewport** | all (1440, 768, 390) |
| **Component** | NotFoundContent — `<p>` 404 indicator |
| **Expected** | font-weight 400 (`--weight-heading` = 400 in Premium) — Premium h1 uses Regular weight for a refined aesthetic |
| **Actual** | font-weight 700 — `font-bold` class (700) overrides `font-heading` class (400) because Tailwind applies them in declaration order and bold is later |
| **Screenshot evidence** | `e2e/visual/__candidates__/premium-not-found-1440.png` (indicator renders bolder than spec) |
| **Spec reference** | Premium `--weight-heading: var(--primitive-weight-regular)` = 400 |
| **Implementation location** | `src/components/domain/NotFoundContent.tsx` line 23 |
| **Root cause** | `className="font-heading font-bold ..."` — `font-bold` (700) conflicts with `font-heading` (400). The `font-heading` class loses because Tailwind's utility ordering applies `font-bold` after. |
| **Proposed correction** | Remove `font-bold` from line 23. The weight is already controlled by `font-heading` → `--weight-heading`. |
| **Human approval required** | No |

---

## D-05 — Premium ProductPage: CTA "Add to Cart" uses secondary (outline) variant

| Field | Value |
|-------|-------|
| **ID** | D-05 |
| **Severity** | CRITICAL |
| **Theme** | premium |
| **Page** | ProductPage |
| **Viewport** | all (1440, 768, 390) |
| **Component** | PurchaseSection — primary CTA button "Add to Cart" |
| **Expected** | `#1A1A1A` fill, `#FAFAF8` text, DM Sans 600 — primary dark-fill button per Premium approved design guidance line 83 |
| **Actual** | Outline/border style button (secondary variant) with transparent/light background |
| **Screenshot evidence** | `e2e/visual/__candidates__/premium-product-1440.png` |
| **Spec reference** | Premium product approved-design-guidance.md line 83: "Add to Cart button: `#1A1A1A` fill, `#FAFAF8` text, DM Sans 600, 4px radius, h-12 (48px)" |
| **Implementation location** | `src/pages/ProductPage.tsx` line 253: `const ctaVariant = theme === 'premium' ? 'secondary' : 'primary'` |
| **Root cause** | Conditional override forces `secondary` variant for Premium. The Premium spec requires `primary` variant (dark fill), not `secondary` (outline). |
| **Proposed correction** | Remove the conditional: `const ctaVariant = 'primary'`. All three themes use primary (dark fill) CTA on the product page. If a secondary CTA is desired for Premium, this requires explicit human approval. |
| **Human approval required** | Yes — confirm whether Premium should use primary (dark fill) everywhere or whether the secondary (outline) was an intentional product decision that wasn't reflected in the approved spec |

---

## D-06 — All themes ProductPage: spec badges not rendered

| Field | Value |
|-------|-------|
| **ID** | D-06 |
| **Severity** | MAJOR |
| **Theme** | all |
| **Page** | ProductPage |
| **Viewport** | all (1440, 768, 390) |
| **Component** | PurchaseSection — spec badge area (expected between h1 and price/quantity) |
| **Expected** | 2 spec badges (GPU, RAM) rendered per theme: Premium: `#F4F3F0` bg, DM Sans 12px, `#1A1A1A` text; Gaming: `#16161E` bg, Inter 12px, `#22D3EE` cyan text |
| **Actual** | No spec badges visible in any theme at any viewport |
| **Screenshot evidence** | `e2e/visual/__candidates__/premium-product-1440.png`, `gaming-product-1440.png` |
| **Spec reference** | Premium product approved-design-guidance.md line 81; Gaming product approved-design-guidance.md line 84 |
| **Implementation location** | `src/pages/ProductPage.tsx` — no SpecBadge component imported or rendered. `grep "SpecBadge"` returns no results across the codebase. |
| **Root cause** | SpecBadge component was not implemented. It is not referenced anywhere in the codebase. |
| **Proposed correction** | Implement SpecBadge component and render 2 badges (GPU and RAM from `product.specs`) in the PurchaseSection area, between the h1 and the price row. Apply theme-appropriate styling per spec. |
| **Human approval required** | Yes — implementation scope decision (new component required) |

---

## D-07 — All themes ProductPage: single-column layout at 768px (tablet spec requires two-column)

| Field | Value |
|-------|-------|
| **ID** | D-07 |
| **Severity** | MAJOR |
| **Theme** | all |
| **Page** | ProductPage |
| **Viewport** | 768px |
| **Component** | ProductPage — main image+info grid |
| **Expected** | Two-column layout (image left, product info right) at tablet 768–1023px per all three theme product page approved-design-guidance files |
| **Actual** | Single-column layout (image stacked above product info) at 768px — mobile layout |
| **Screenshot evidence** | `e2e/visual/__candidates__/professional-product-768.png` |
| **Spec reference** | Professional product approved-design-guidance.md line 186: "Tablet (768–1023px): Two-column compressed"; Gaming product approved-design-guidance.md line 182: "Tablet (768–1023px): Two-column compressed" |
| **Implementation location** | `src/pages/ProductPage.tsx` — search for `grid-cols-1 lg:grid-cols-2`; the `lg:` prefix = 1024px breakpoint |
| **Root cause** | Tailwind class `lg:grid-cols-2` applies the two-column layout only at ≥1024px. The app-wide desktop breakpoint (`isDesktop = matchMedia('(min-width: 1024px)')`) is used consistently, but the product page grid should switch to two-column at the md: breakpoint (768px) instead of lg: (1024px). |
| **Proposed correction** | Change `grid-cols-1 lg:grid-cols-2` to `grid-cols-1 md:grid-cols-2` for the product page main image+info grid. Note: this is ONLY for the product page layout grid; other components that use `lg:` for the desktop breakpoint should NOT be changed without review. |
| **Human approval required** | Yes — confirm whether the product page should deviate from the app-wide 1024px desktop breakpoint |

---

## IV-01 — Gaming/Premium ProductPage and CatalogPage: heading h1 likely uses wrong font family (IMPL_VERIFY)

| Field | Value |
|-------|-------|
| **ID** | IV-01 |
| **Severity** | IMPL_VERIFY |
| **Theme** | premium, gaming |
| **Page** | ProductPage, CatalogPage |
| **Viewport** | all |
| **Component** | ProductPage h1 (product name), CatalogPage h1 "Catalog" |
| **Expected** | Playfair Display (Premium) or Rajdhani (Gaming) for page-level h1 |
| **Likely actual** | DM Sans (Premium) or Inter (Gaming) — body font inherited, `font-display` missing |
| **Evidence** | Code analysis: `ProductPage.tsx:305` and `CatalogPage.tsx:270` both use `font-heading` without `font-display`. Same root cause pattern as D-01/D-02. |
| **Verification needed** | Browser DevTools: inspect computed `font-family` on the h1 elements in Premium and Gaming themes |
| **Proposed correction** | Add `font-display` class to both h1 elements if DevTools confirms the wrong font is applied |

---

## KL-01 — All themes: hero and product images absent (known limitation)

| Field | Value |
|-------|-------|
| **ID** | KL-01 |
| **Severity** | ACCEPTED |
| **Theme** | all |
| **Page** | HomePage (hero), all pages (product images), CatalogPage (category tiles) |
| **Description** | Hero image, category tile images, and product images are absent; placeholder text/letter shown instead |
| **Status** | Documented in CLAUDE.md as known limitation: "Hero image assets absent (no backend media storage)" |
| **Action** | No code fix. Accepted state. Document in baseline review. |

---

## KL-02 — ProductPage: Related Products section absent for review product

| Field | Value |
|-------|-------|
| **ID** | KL-02 |
| **Severity** | ACCEPTED |
| **Theme** | all |
| **Page** | ProductPage |
| **Description** | ASUS ROG Strix GT35 (Gaming PC category) has no sibling products in the same category meeting the ≥2 related products threshold; Related Products section not rendered |
| **Status** | Expected behavior — backend data limitation for the review product |
| **Action** | Use a different product UUID for future Related Products visual review |

---

## KL-03 — CatalogPage: "No filters available" for some filter combinations

| Field | Value |
|-------|-------|
| **ID** | KL-03 |
| **Severity** | ACCEPTED |
| **Theme** | all |
| **Page** | CatalogPage |
| **Description** | Filter sidebar shows "No filters available" when no filterable spec attributes exist for the selected product type/category |
| **Status** | Backend data limitation; no code fix needed |
| **Action** | Accept for visual review; FilterDrawer interactive states to be evaluated separately |

---

## ENV-01 — 390px viewport capture: Playwright MCP browser persistence issue

| Field | Value |
|-------|-------|
| **ID** | ENV-01 |
| **Severity** | ENVIRONMENT LIMITATION |
| **Description** | Multiple browser_close + browser_resize cycles in the Playwright MCP session caused inconsistent viewport sizing. Some 390px captures may reflect a different viewport. The official 36 regression candidates were captured by the dedicated Playwright test runner (not MCP) and are reliable. |
| **Impact** | Supplementary MCP screenshots at 390px are considered less reliable. Official candidates at `e2e/visual/__candidates__/` are authoritative. |

---

## ENV-02 — autoFocus on Link causes navigation in Playwright automation

| Field | Value |
|-------|-------|
| **ID** | ENV-02 |
| **Severity** | ENVIRONMENT LIMITATION |
| **Description** | `<Link autoFocus to="/catalog">` in `NotFoundContent.tsx` line 33 causes the browser to navigate to `/catalog` when keyboard events (Tab, Enter) are dispatched during Playwright snapshot operations. |
| **Impact** | NotFoundPage captures may be interrupted. The official 36 candidates were captured successfully because `browser_take_screenshot` was used directly after `browser_navigate` without calling `browser_snapshot`. |
| **Action** | Report to project owner — `autoFocus` on a navigation Link is unusual UX. Confirm whether this is intentional. |