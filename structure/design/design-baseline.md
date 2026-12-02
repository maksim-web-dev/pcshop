# PCShop — Final Design Baseline Manifest

**Version:** 1.0 (2026-12-02)
**Status:** Approved visual baselines (2026-12-02) — final pre-implementation approval pending (prompt22 human review)
**Purpose:** Authoritative index of all approved design artifacts and specifications for Phase 2 AI development environment and Phase 3 frontend implementation.

---

## 1. Approved Visual Baselines

### Status

| Item | Status | Date |
|------|--------|------|
| Visual baseline (designs) | **Approved** | 2026-12-02 |
| Shared Design System + tokens | **Specified** — pending final approval |
| Component catalog | **Specified** — pending final approval |
| Final pre-implementation approval | **PENDING** | — |

The visual baselines below are **approved for use as design reference**. They represent the target visual output for the React implementation. They are **not** approved as final pre-implementation specifications until the prompt22 human approval is received.

### Desktop Design Baselines

| Page | Theme | Version | Approval status |
|------|-------|:-------:|----------------|
| HomePage | Premium Minimalism | V2 | **Visual baseline approved** 2026-12-02 |
| HomePage | Gaming & Technology | V2 | **Visual baseline approved** 2026-12-02 |
| HomePage | Modern Technology Store | V2 | **Visual baseline approved** 2026-12-02 |
| CatalogPage | Premium Minimalism | V1 | **Visual baseline approved** 2026-12-02 |
| CatalogPage | Gaming & Technology | V1 | **Visual baseline approved** 2026-12-02 |
| CatalogPage | Modern Technology Store | V1 | **Visual baseline approved** 2026-12-02 |
| ProductPage | Premium Minimalism | V1 | **Visual baseline approved** 2026-12-02 |
| ProductPage | Gaming & Technology | V1 | **Visual baseline approved** 2026-12-02 |
| ProductPage | Modern Technology Store | V1 | **Visual baseline approved** 2026-12-02 |

**Total: 9 primary desktop designs across 3 themes × 3 pages.**

---

## 2. Artifact Paths

### Stitch Visual Artifacts

| Page | Theme | HTML artifact path |
|------|-------|--------------------|
| HomePage V2 | Premium | `structure/design/stitch/homepage/premium/` |
| HomePage V2 | Gaming | `structure/design/stitch/homepage/gaming/` |
| HomePage V2 | Professional | `structure/design/stitch/homepage/professional/` |
| CatalogPage V1 | Premium | `structure/design/stitch/catalog/premium/` |
| CatalogPage V1 | Gaming | `structure/design/stitch/catalog/gaming/` |
| CatalogPage V1 | Professional | `structure/design/stitch/catalog/professional/` |
| ProductPage V1 | Premium | `structure/design/stitch/product/premium/` |
| ProductPage V1 | Gaming | `structure/design/stitch/product/gaming/` |
| ProductPage V1 | Professional | `structure/design/stitch/product/professional/` |

### Normalized Design Guidance Files

Each path contains `approved-design-guidance.md` — the authoritative per-page-per-theme design reference for implementation.

| Page | Theme | Guidance file |
|------|-------|--------------|
| HomePage | Premium | `structure/design/stitch/homepage/premium/approved-design-guidance.md` |
| HomePage | Gaming | `structure/design/stitch/homepage/gaming/approved-design-guidance.md` |
| HomePage | Professional | `structure/design/stitch/homepage/professional/approved-design-guidance.md` |
| CatalogPage | Premium | `structure/design/stitch/catalog/premium/approved-design-guidance.md` |
| CatalogPage | Gaming | `structure/design/stitch/catalog/gaming/approved-design-guidance.md` |
| CatalogPage | Professional | `structure/design/stitch/catalog/professional/approved-design-guidance.md` |
| ProductPage | Premium | `structure/design/stitch/product/premium/approved-design-guidance.md` |
| ProductPage | Gaming | `structure/design/stitch/product/gaming/approved-design-guidance.md` |
| ProductPage | Professional | `structure/design/stitch/product/professional/approved-design-guidance.md` |

---

## 3. Page Specifications

| Page | Specification file |
|------|-------------------|
| HomePage | `structure/design/pages/home.md` |
| CatalogPage | `structure/design/pages/catalog.md` |
| ProductPage | `structure/design/pages/product.md` |
| NotFoundPage | `structure/design/pages/not-found.md` |

NotFoundPage design is specification-only — no Stitch artifact generated or needed.

---

## 4. Shared Design System

| Artifact | File |
|---------|------|
| Design System specification | `structure/design/design-system.md` |
| Responsive design specification | `structure/design/responsive-design.md` |
| Responsive component matrix | `structure/design/responsive-component-matrix.md` |
| Visual requirements | `structure/design/visual-requirements.md` |

---

## 5. Design Token Specifications

| Artifact | File | Status |
|---------|------|--------|
| Primitive tokens | `structure/design/tokens/primitives.md` | Draft — pending approval |
| Semantic token inventory | `structure/design/tokens/semantic-tokens.md` | Draft — pending approval |
| Premium theme tokens | `structure/design/tokens/premium.md` | Draft — corrections applied 2026-12-02 |
| Gaming theme tokens | `structure/design/tokens/gaming.md` | Draft — corrections applied 2026-12-02 |
| Professional theme tokens | `structure/design/tokens/professional.md` | Draft — corrections applied 2026-12-02 |
| Component tokens | `structure/design/tokens/component-tokens.md` | Draft — pending approval |
| Contrast validation | `structure/design/tokens/contrast-validation.md` | v2.0 — programmatic values |
| TailwindCSS mapping | `structure/design/tokens/tailwind-mapping.md` | Documentation only |

### Exact Token Inventory

| Category | Count |
|---------|-------|
| Primitive tokens | 159 |
| Semantic tokens (required) | 91 |
| Professional total tokens (`:root` baseline) | 91 |
| Premium override tokens | 91 |
| Gaming override tokens | 92 (includes `--color-action-primary-bg-end`) |
| Component tokens | ~10 (defined in tables, not CSS blocks) |

---

## 6. Component Catalog

| Artifact | File |
|---------|------|
| Component catalog README | `structure/design/components/README.md` |
| UI Primitives (1–11) | `structure/design/components/ui-primitives.md` |
| Application Shell (12–20) | `structure/design/components/application-shell.md` |
| Product and Catalog (21–36) | `structure/design/components/product-and-catalog.md` |
| Page Sections (37–43) | `structure/design/components/page-sections.md` |
| Component States | `structure/design/components/component-states.md` |
| Component Variants | `structure/design/components/component-variants.md` |
| Component Dependencies | `structure/design/components/component-dependencies.md` |
| Component Showcase spec | `structure/design/components/component-showcase.md` |

**Total components: 43 (sequential 1–43, no duplicates, no gaps)**

---

## 7. Validation Scripts and Results

| Artifact | File |
|---------|------|
| Token resolver script | `structure/design/tokens/validation/token_resolver.py` |
| Contrast validation script | `structure/design/tokens/validation/validate_contrast.py` |
| Validation input | `structure/design/tokens/validation/pairs.json` |
| Validation output | `structure/design/tokens/validation/results.txt` |

### Latest Validation Run (2026-12-02, prompt22)

| Metric | Result |
|--------|--------|
| Total pairs evaluated | 87 |
| PASS | 67 |
| FAIL | 0 |
| ADVISORY_FAIL | 13 |
| IMPL_VERIFY | 7 |
| Token resolver exit code | 0 |
| Fatal token errors | 0 |

---

## 8. Source-of-Truth Hierarchy

When a conflict exists between documents, the following precedence applies:

1. **Backend API contracts** (`backend/` source code, `plan.md`) — authoritative for data shape
2. **Approved design guidance files** (per-page per-theme) — authoritative for visual intent
3. **Token specification files** — authoritative for color and spacing values
4. **Page specifications** — authoritative for behavior and content requirements
5. **Component specifications** — authoritative for props, states, accessibility
6. **Stitch HTML artifacts** — reference only; take specifications over Stitch HTML

---

## 9. Known Implementation Corrections

### Token corrections (applied programmatically, 2026-12-02)

| Theme | Token | Original value | Corrected value | Ratio change |
|-------|-------|---------------|-----------------|-------------|
| Gaming | `--color-text-muted` | #707090 | #8989A5 | 4.15:1 → 5.82:1 ✓ |
| Gaming | `--color-text-footer-muted` | #707090 | #8989A5 | 4.15:1 → 5.82:1 ✓ |
| Gaming | `--color-action-primary-bg` | #8B5CF6 | #7C3AED | 3.75:1 → 5.05:1 ✓ |
| Gaming | `--color-action-primary-hover` | #7C3AED | #6D28D9 | — → 6.30:1 ✓ |
| Gaming | `--color-action-primary-active` | — | #5B21B6 | — → 7.96:1 ✓ |
| Gaming | `--color-border-interactive` | #3A3A5C | #7070B0 | 1.53:1 → 3.66:1 ✓ |
| Professional | `--color-text-muted` | #6B7280 | #4B5563 | 4.63:1 → 7.23:1 ✓ |
| Professional | `--color-text-footer-muted` | #6B7280 | #9CA3AF | 3.67:1 → 6.99:1 ✓ |
| Professional | `--color-border-interactive` | #9CA3AF | #6B7280 | 2.54:1 → 4.83:1 ✓ |
| Premium | `--color-border-interactive` | #B8B4AA | #7A7A7A | 2.07:1 → 4.30:1 ✓ |
| Premium | `--color-text-muted` | #9E9E9E | #5C5C5C | 2.56:1 → 6.40:1 ✓ |

### Stitch inconsistencies to fix at implementation

| ID | Description | Affected theme | Fix |
|----|-------------|----------------|-----|
| I1 | Product name h1 at 20px | Gaming ProductPage | Implement at 26px |
| I2 | Section heading at 22px | Premium ProductPage | Implement at 24px |
| I3 | ThemeSwitcher `role="menu"` | All themes (Gaming) | Standardize to `role="listbox"` |
| I4 | Refresh Rate row color intent | Professional ProductPage | Use neutral by default; clarify at implementation |

---

## 10. Required Browser-Stage Verification

The following cannot be verified without a running browser environment. Each item requires explicit Playwright verification during Phase 3–6.

| Item | Verification method |
|------|-------------------|
| Gaming CTA gradient — text legibility mid-gradient | Playwright screenshot + color sampling |
| Premium/Professional card shadow — boundary identification | Playwright screenshot at all viewport sizes |
| Focus ring geometry (2px × 2px offset) — WCAG 2.4.11 | Playwright + axe-core |
| rgba overlay contrast against variable backgrounds | Playwright screenshot in context |
| HeroBanner text over decorative image | Playwright screenshot + color sampling |
| Responsive layout correctness at 390px / 768px / 1440px | Playwright multi-viewport screenshots |
| ThemeSwitcher ARIA and keyboard navigation | Playwright + axe-core |
| QuantitySelector min/max state keyboard behavior | Playwright keyboard navigation test |

---

## 11. Unresolved Items

| Item | Status | Action |
|------|--------|--------|
| Currency convention D8 | **Unresolved** | Confirm locale and format at implementation |
| TailwindCSS exact version | **Pending approval** | Prefer 3.4.x; pin at Frontend Foundation setup |
| Component showcase technology | **Pending approval** | Custom internal vs Storybook vs Ladle |
| Playwright MCP browser launch | **Configured, unverified** | Verify in Phase 2 Step 29 |

---

## 12. Distinction: Approved Visual Mockups vs. Implemented Application Behavior

The 9 approved Stitch designs show the **target visual appearance** of the application at desktop viewports. They are **not** implemented application behavior. The following are explicitly unimplemented:

- Dynamic product data from the backend API
- Routing and navigation between pages
- Theme switching (ThemeSwitcher component behavior)
- Filter and sort interactions (CatalogPage)
- Cart state and quantity management
- Error and loading states
- Responsive layouts (mobile, tablet)
- Keyboard navigation and screen reader behavior
- Authentication or user accounts

All of the above are covered by component specifications and must be implemented in Phase 3–6.