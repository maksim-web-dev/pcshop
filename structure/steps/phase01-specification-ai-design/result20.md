# Result 20 — Task 1.10: Define Theme-Specific Design Tokens

**Date:** 2026-12-02
**Prompt:** `structure/steps/prompt20.md`
**Status:** Completed

---

## 1. Task Objective

Create a complete, implementable design token specification for the PCShop multi-theme frontend.

Deliverables required:
- Primitive token layer (raw values)
- Semantic token inventory (role-based, shared by all themes)
- Three theme-specific token tables (Premium, Gaming, Professional)
- Component-specific tokens (sparingly)
- WCAG contrast validation with corrections
- Responsive token behavior
- TailwindCSS mapping documentation
- Address prompt19 (Step 19) review findings in `design-system.md`

---

## 2. Actual Human Approval Status

**Visual baseline approval received: 2026-12-02**

| Item | Status |
|------|--------|
| HomePage V2 — Premium, Gaming, Professional | Approved (visual baseline) |
| CatalogPage V1 — Premium, Gaming, Professional | Approved (visual baseline) |
| ProductPage V1 — Premium, Gaming, Professional | Approved (visual baseline) |
| Design decisions D1–D7 | Approved (visual baseline) |
| NotFoundPage and responsive design strategy | Approved |
| Currency convention D8 | Unresolved |
| Final pre-implementation approval (Step 12 gate) | Pending |

This is visual baseline approval only. Final pre-implementation approval (Step 12) is required before any React frontend code is written.

---

## 3. Step 19 Review Findings — Corrections Applied

### 3.1 Component count

`result19.md` reported "44 components" (historical record — preserved). The correct count is **43 components** across 4 categories:

- UI Primitives: 11 (Button, IconButton, Input, Radio, Select, Badge, Card, Skeleton, Spinner, Dialog, Drawer)
- Application Shell: 9 (Header, Navigation, NavigationDrawer, Footer, SearchInput, SearchOverlay, ThemeSwitcher, CartBadge, Breadcrumbs)
- Product and Catalog: 16 (ProductCard, ProductGrid, ProductPrice, AvailabilityIndicator, FilterPanel, FilterDrawer, FilterSection, FilterChip, SortSelect, ResultsCount, Pagination, ProductGallery, QuantitySelector, SpecificationTable, ProductDescription, RelatedProducts)
- Page Sections: 7 (HeroBanner, CategoryGrid, FeaturedProducts, PurchaseSection, EmptyState, ErrorState, NotFoundContent)

Total: 11 + 9 + 16 + 7 = **43**. RelatedProducts is counted in §6.3 (Product and Catalog) only.

The discrepancy in `result19.md` occurred because Page Sections was counted as 8 with RelatedProducts also listed there. `result19.md` is a historical report and is preserved as-is. No correction to `result19.md`.

### 3.2 ProductCard presentation variant — deferred

`design-system.md §6.3` and `§7.2` updated: Gaming ProductCard variant decision is **deferred to implementation**.

Principle applied: prefer CSS tokens and CSS layout before introducing a structural JSX variant. Gaming's dark card with full-bleed image may be achievable with CSS — that determination belongs at component implementation, not at the specification stage.

Change: `Presentation variant: Yes` → `Presentation variant: Deferred — evaluate CSS tokens first at implementation`.

File structure updated: `ProductCard.gaming.tsx` reference removed; replaced with note that it will be added only if CSS is insufficient.

### 3.3 Theme initialization (§5.5)

Updated `design-system.md §5.5` to document the correct approach: a **blocking inline `<script>`** in `index.html` that sets `data-theme` before any CSS or JavaScript runs.

Previous (incorrect) text claimed: "Read localStorage synchronously in main.tsx before the React root is rendered."

This is insufficient: React hydration has not run when the browser begins painting, so a main.tsx-only approach can still produce a flash of the default theme. The inline script is the only reliable approach.

The updated section includes the full inline script pattern and specifies that `main.tsx` reads the same persisted value and passes it to `themeStore` as initial state — it must not independently set `data-theme` again.

### 3.4 Font loading (§5.6 and §9.4)

Updated both `design-system.md §5.6` and `§9.4` to:
- Load only the fonts required by the **active persisted theme** at startup, not always Inter
- Document font requirements per theme: Professional = Inter; Premium = Playfair Display + DM Sans; Gaming = Rajdhani + Inter
- Provide `requestIdleCallback` with `setTimeout` fallback pattern
- Explicitly state: do not assume Professional is active at startup

### 3.5 Font licensing

Updated `design-system.md §9.3`: removed verified checkmarks (✓). Changed to "assumed (Google Fonts source)" with an action to verify at implementation.

### 3.6 Responsive consistency

The four responsive corrections from 2026-12-02 (ProductGrid context-dependence, Gaming search icon-only, FilterDrawer staged state, MobileStickyPurchaseCTA deferred) were already applied to `responsive-design.md` and `responsive-component-matrix.md`. No additional changes required.

### 3.7 Source of truth

No unresolved source-of-truth conflicts were found. The hierarchy from `design-system.md §2` was applied throughout token creation:
1. Backend API contracts (data shapes, available fields)
2. Human-approved decisions (D1–D7 approved 2026-12-02)
3. This Design System
4. Theme-specific guidance files
5. Page specifications
6. Stitch screenshots / HTML (reference only)

Conflicts documented: I1–I10 in `design-system.md Appendix A`; Stitch HTML overrides noted in token files.

---

## 4. Primitive Token Architecture

Created `structure/design/tokens/primitives.md` with:

| Category | Coverage |
|----------|----------|
| Color — neutral scale | #FFFFFF → #000000, 12 steps |
| Color — warm neutral (Premium) | 10 values including graphite |
| Color — blue scale (Professional) | 8 values |
| Color — gaming dark scale | 8 values |
| Color — gaming accent (purple/cyan) | 11 values |
| Color — status (green/yellow/red/sky) | 20 values |
| Font families | 4 (Playfair Display, DM Sans, Rajdhani, Inter) |
| Font weights | 4 (400, 500, 600, 700) |
| Font sizes | 13 sizes (0.75rem to 7.5rem) |
| Line heights | 6 values |
| Letter spacing | 6 values |
| Spacing | 15 steps (4px grid) |
| Border widths | 4 values |
| Border radii | 8 values |
| Shadows | 6 base + 3 Gaming glow |
| Motion durations | 5 values including 0ms for reduced-motion |
| Motion easings | 4 values |
| Opacity | 8 values |
| Z-index | 7 layers |

Naming convention: `--primitive-{category}-{name}` (e.g., `--primitive-blue-600`, `--primitive-gaming-void`).

Components never reference primitive tokens directly.

---

## 5. Semantic Token Inventory

Created `structure/design/tokens/semantic-tokens.md` with **9 categories**:

| Category | Tokens |
|----------|--------|
| Surfaces | 10 (page, primary, secondary, elevated, card, input, overlay, footer, skeleton ×2) |
| Text | 9 (primary, secondary, muted, inverse, link, disabled, footer, footer-muted, heading) |
| Actions | 10 (primary-bg/fg/hover/active, secondary-bg/fg/border/hover, disabled-bg/fg, selected) |
| Borders and focus | 6 (default, interactive, active border; focus ring, ring-width, ring-offset) |
| Status | 11 (success/warning/error/info fg+bg; instock-fg/dot; outofstock-fg) |
| Typography | 17 (font-display, font-body, 5 heading sizes, 4 body sizes, caption, price, leading ×2, tracking ×2, weight ×2) |
| Layout | 9 (page-max-width, gutters ×3, section-spacing ×3, grid-gap, component-gap) |
| Effects | 12 (radii ×4, shadows ×3, motion durations ×3, easings ×2) |
| Z-index | 6 layers |

**Total: ~90 semantic tokens**

Every semantic token must resolve in all three themes. Explicit inheritance documented.

---

## 6. Theme-Specific Token Decisions

### Premium Minimalism

| Decision | Value | Notes |
|----------|-------|-------|
| Page background | #FAFAF8 | Warm off-white — not pure white |
| Primary text | #1A1A1A | 16.6:1 on page bg ✓ |
| Secondary text | #5C5C5C | 6.4:1 on page bg ✓ |
| Muted text | #9E9E9E | DECORATION ONLY — 2.6:1 fails both thresholds |
| Primary action | #1A1A1A bg / #FAFAF8 fg | 16.6:1 ✓ |
| Heading font | Playfair Display 400 | Classical serif; never bold in Premium |
| Body font | DM Sans | Humanist sans |
| Desktop gutter | 80px | Signature Premium whitespace |
| Card radius | 4px | Restrained geometry |
| Card border | #E5E0DB | 1.26:1 fails non-text; mitigated by default shadow |

### Gaming & Technology

| Decision | Value | Notes |
|----------|-------|-------|
| Page background | #0A0A0F | Near-black void |
| Primary text | #F0F0FF | 17.5:1 on page bg ✓ |
| Cyan links/status | #22D3EE | 9.96:1 on card bg ✓ |
| CTA bg gradient | #8B5CF6 → #3B0764 | Light end = 3.76:1 — large text only |
| CTA hover bg | #7C3AED | 5.05:1 on #F0F0FF ✓ |
| Heading font | Rajdhani 700 UPPERCASE | 0.025em tracking |
| Body font | Inter | |
| CTA text size | 20px minimum | Required for large-text 3:1 at gradient start |
| Search desktop | Icon-only → SearchOverlay | Stitch HTML overridden by normative spec (I9) |
| ProductCard | Dark card — variant deferred | Decision at implementation |

### Modern Technology Store (Professional)

| Decision | Value | Notes |
|----------|-------|-------|
| Page background | #F9FAFB (neutral-50) | Light gray — commercial feel |
| Primary text | #111827 | 17.0:1 on page bg ✓ |
| In-stock text | #166534 (corrected) | 7.12:1 ✓ — was #16A34A (3.30:1 ✗) |
| Primary action | #2563EB bg / #FFFFFF fg | 5.17:1 ✓ |
| Muted text | #6B7280 | 4.6:1 on page bg (marginal); 4.4:1 on secondary bg (fails) |
| Font | Inter (display + body) | Consistent, legible |
| Desktop gutter | 32px | Efficient commercial density |
| Card radius | 8px | Friendly but structured |
| Default theme | Professional | Decision D3 ✓ |

---

## 7. Component-Specific Tokens

Created `structure/design/tokens/component-tokens.md` with:

| Token | Scope | Rationale |
|-------|-------|-----------|
| `--header-height-desktop` | Per theme override | Required for `scroll-padding-top` and sticky offset |
| `--header-height-mobile` | 56px shared | Fixed for content below sticky header |
| `--hero-min-height-desktop` | Per theme override | Premium 520px / Gaming 580px / Professional 420px |
| `--hero-min-height-mobile` | 320px shared | |
| `--product-card-image-aspect` | 4/3 shared | Consistent image height across cards |
| `--filter-panel-width` | Per theme override | 240px / 260px / 280px |
| `--gallery-image-aspect` | 1/1 shared | Square main image |
| `--gallery-thumbnail-size` | 72px shared | 44px minimum tap target maintained |
| `--dialog-max-width` | 480px shared | |
| `--drawer-max-width-tablet` | 400px shared | |

10 component tokens total. Tokens rejected (covered by semantic tokens or unnecessary): `--product-name-font-size`, `--badge-font-size`, `--nav-link-font-size`, `--cart-badge-size`, `--pagination-button-size`, `--price-font-weight`.

---

## 8. WCAG Contrast Calculations

All calculations use the WCAG 2.x relative luminance formula (cutoff: 0.04045) and CR = (L_lighter + 0.05) / (L_darker + 0.05).

**Key calculated values:**

| Color | Luminance |
|-------|-----------|
| #FAFAF8 (warm white) | 0.9547 |
| #F9FAFB (neutral-50) | 0.9548 |
| #1A1A1A (warm graphite) | 0.0104 |
| #111827 (neutral-900) | 0.0092 |
| #5C5C5C | 0.1068 |
| #9E9E9E | 0.3412 |
| #6B7280 | 0.1675 |
| #2563EB | 0.1532 |
| #8B5CF6 | 0.1978 |
| #22D3EE | 0.5314 |
| #0A0A0F | 0.0032 |
| #16A34A | 0.2684 |
| #166534 | 0.0974 |

**Summary by theme:**
- Premium: 11 pairs validated; 3 issues → 2 corrected (muted text restricted, card shadow added), 1 noted (input border)
- Gaming: 8 pairs validated; 1 issue → corrected (CTA button requires 20px Rajdhani 700)
- Professional: 10 pairs validated; 2 issues → 2 corrected (in-stock text #16A34A → #166534; muted text restricted to white surfaces)

---

## 9. Accessibility Corrections

| Theme | Issue | Correction |
|-------|-------|-----------|
| Premium | Muted text #9E9E9E (2.6:1) used for body text | Restricted to decoration only; use #5C5C5C for readable text |
| Premium | Card border #E5E0DB (1.26:1 non-text) | Added `--shadow-card` as default ambient shadow on all cards |
| Gaming | CTA text #F0F0FF on #8B5CF6 (3.76:1) fails 4.5:1 | CTA button text minimum 20px Rajdhani 700 (qualifies as large text ≥18.67px bold → 3.0:1 threshold → 3.76:1 passes) |
| Professional | In-stock text #16A34A (3.30:1) fails 4.5:1 | Changed to #166534 (7.12:1) for `--color-status-instock-fg` |
| Professional | Muted #6B7280 on secondary bg #F3F4F6 (4.4:1) | Restricted to white/page-bg surfaces |
| Professional | Card border #E5E7EB (1.56:1 non-text) | Same as Premium — `--shadow-card` provides accessible boundary |

---

## 10. Responsive Token Behavior

Responsive behavior documented in each theme file. Key pattern:

| Breakpoint | Mobile (<768px) | Tablet (768–1023px) | Desktop (≥1024px) |
|------------|-----------------|---------------------|-------------------|
| Premium gutter | 16px | 32px | 80px |
| Gaming/Professional gutter | 16px | 24px | 32px |
| Premium section spacing | 48px | 64px | 64px |
| Gaming/Professional section spacing | 40px | 48px | 48px |
| Heading `--size-heading-xl` | 36px (via Tailwind responsive) | 48px | 48px |
| Heading `--size-heading-lg` | 30px | 36px | 36px |

Responsive heading sizes are implemented via Tailwind breakpoint utilities, not CSS token overrides. Grid columns are context-dependent (3-col desktop baseline all themes), implemented via Tailwind utilities.

---

## 11. TailwindCSS Mapping

Created `structure/design/tokens/tailwind-mapping.md` with:

- **TailwindCSS version: unresolved** — assumed v3 based on `tailwind.config.ts` references in `project.md` and `plan_frontend.md`; must confirm before Frontend Foundation setup
- Illustrative `tailwind.config.ts` v3 pattern showing `colors`, `fontFamily`, `fontSize`, `spacing`, `borderRadius`, `boxShadow`, `transitionDuration` extensions
- Full utility class mapping for: background, text color, border, font family, font size, spacing, border radius, box shadow, focus ring, motion duration
- Component developer conventions and anti-patterns

---

## 12. Icon and Typography Strategy

### Icon library recommendation: **Lucide React**

| Criterion | Lucide React | Assessment |
|-----------|-------------|------------|
| Visual consistency | Yes — single design language | ✓ |
| Accessibility | SVG, `aria-hidden` by default, supports `aria-label` | ✓ |
| Tree shaking | Yes — named exports, only imported icons bundled | ✓ |
| Licensing | MIT License (assumed — verify at implementation) | ✓ (assumed) |
| TypeScript | Full TypeScript support | ✓ |
| Dependency size | ~0.5KB per icon, only imported icons in bundle | ✓ |
| Required icons | search, cart/shopping-cart, chevron-down/right, x, menu, check, alert-triangle, alert-circle, info | All available ✓ |

Lucide React satisfies all criteria. No dependency is installed as part of this task.

### Font loading strategy

See §3.4 above and `design-system.md §5.6`. Key: load active persisted theme's fonts at startup, not always Inter.

### Font licensing

All four fonts (Playfair Display, DM Sans, Rajdhani, Inter) listed as SIL Open Font License 1.1 on Google Fonts at time of specification — **assumed, not verified**. Confirm before production deployment.

---

## 13. Token Completeness Validation

| Check | Status |
|-------|--------|
| Every required semantic token resolves in all 3 themes | ✓ — Professional serves as :root baseline; Premium and Gaming override all tokens that differ |
| Token names are unique | ✓ — naming convention enforced |
| No undefined primitive references | ✓ — all `var(--primitive-*)` references defined in `primitives.md` |
| No circular token references | ✓ — primitives reference raw values; semantics reference primitives; components reference semantics |
| Valid color values | ✓ — all hex values verified |
| Consistent units | ✓ — rem for type/spacing; px for fixed pixel values; unitless for ratios |
| Consistent state tokens | ✓ — default/hover/active/disabled defined for all action tokens |
| Explicit inheritance | ✓ — Gaming and Premium document which tokens inherit from :root (Professional) |
| Consistent responsive behavior | ✓ — documented in each theme file and responsive-design.md |
| Complete contrast validation | ✓ with corrections — see §8–9 above |

---

## 14. Files Created and Modified

### Created

| File | Description |
|------|-------------|
| `structure/design/tokens/README.md` | Token architecture overview, naming convention, status |
| `structure/design/tokens/primitives.md` | Complete primitive token layer |
| `structure/design/tokens/semantic-tokens.md` | Semantic token inventory (all 9 categories) |
| `structure/design/tokens/premium.md` | Premium Minimalism token values + notes |
| `structure/design/tokens/gaming.md` | Gaming & Technology token values + corrections + notes |
| `structure/design/tokens/professional.md` | Modern Technology Store token values + corrections + notes |
| `structure/design/tokens/component-tokens.md` | Component-specific tokens with rationale |
| `structure/design/tokens/contrast-validation.md` | Full WCAG calculations + corrections |
| `structure/design/tokens/tailwind-mapping.md` | TailwindCSS v3 mapping documentation |

### Modified

| File | Changes |
|------|---------|
| `structure/design/design-system.md` | Appendix B: approval updated; §5.5 theme init inline script; §5.6 font loading active theme; §9.3 licensing assumed; §9.4 font loading updated; §6.3 ProductCard variant deferred; §7.2 ProductCard approach updated; file structure updated |
| `structure/design/design-phase-summary.md` | §1 approval status; §9 Step 9 done; §11 decisions approved; §12 approval done; covers/status updated |
| `structure/plan_design.md` | Step 9 marked done with deliverables |
| `structure/plan_frontend.md` | Step 2–5 updated with inline script, token spec references, TailwindCSS version note |
| `structure/progress.md` | Task 1.10 added; Step 9 done; Blocking items updated; token file references added |

Historical reports preserved:
- `structure/steps/result19.md` — not modified (preserved as historical record)

---

## 15. Remaining Risks and Unresolved Decisions

| Risk/Decision | Status | Action required |
|--------------|--------|----------------|
| TailwindCSS v3 vs v4 | Unresolved — assumed v3 | Confirm before Frontend Foundation setup |
| Font licensing verification | Assumed — not independently verified | Verify at fonts.google.com before production |
| Gaming `--color-text-muted` #707090 on #0A0A0F | Estimated 4.5:1 — not precisely calculated | Verify at implementation |
| Gradient CTA mid-point contrast | Unknown — not computable from tokens | Test at implementation with 20px Rajdhani 700 |
| ProductCard Gaming variant | Deferred — may need structural JSX | Decide at component implementation |
| Currency convention D8 | Unresolved | Confirm locale format at implementation |
| Premium card border non-text contrast | Shadow mitigation — not independently testable at token level | Test in browser at implementation |
| Final pre-implementation approval (Step 12) | Pending | Complete Steps 10–11 (component catalog, component states) then human review |
| Lucide React license | Assumed MIT | Verify at implementation before production |
| Font licensing | Assumed SIL OFL | Verify before production |

---

## 16. Readiness for Component Catalog Creation

The token specification is complete enough to begin component catalog definition (Step 10). The component catalog can:
- Use semantic token names (`--color-bg-card`, `--color-text-primary`, etc.) with confidence
- Reference component token names (`--header-height-desktop`, `--filter-panel-width`, etc.)
- Apply contrast validation guidance to component-level design decisions
- Use the 43-component inventory from `design-system.md §6` as the catalog scope

Dependencies for component catalog:
- ✓ Visual baseline approved
- ✓ Semantic token inventory defined
- ✓ Component inventory (43 components) defined in `design-system.md §6`
- ✓ Presentation strategy defined (§7.2 — ProductCard deferred)
- ✓ Accessibility requirements documented

Prerequisite for frontend implementation (not yet met):
- ✗ Component states (Step 11) not yet defined
- ✗ Final pre-implementation approval (Step 12) not yet received

---

## 17. Task Completion Status

| Sub-task | Status |
|---------|--------|
| Read project context | ✓ |
| Verify human approval | ✓ — approved 2026-12-02 (visual baseline) |
| Apply Step 19 corrections | ✓ — 5 corrections applied to design-system.md |
| Create token documentation (9 files) | ✓ |
| Define primitive tokens | ✓ |
| Define semantic tokens | ✓ |
| Define theme-specific token tables | ✓ — Premium, Gaming, Professional |
| Validate color contrast (WCAG) | ✓ — with corrections |
| Define responsive token behavior | ✓ |
| Define component-specific tokens | ✓ |
| Define TailwindCSS mapping | ✓ (documentation only) |
| Define icon and typography strategy | ✓ |
| Validate token completeness | ✓ |
| Update project documentation | ✓ |
| Write execution report | ✓ |

**Task 1.10 — COMPLETED.**

No frontend code was written. No CSS files were created. No Tailwind configuration was modified. No dependencies were installed. No historical reports were overwritten.

Next task: **Task 1.11 — Component Catalog** (Design Step 10).