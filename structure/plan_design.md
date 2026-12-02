# PCShop — Design Process Plan

← [plan.md](plan.md)

AI-driven design process producing approved visual specifications for all three themes
before any frontend implementation begins.

---

## Step 1 — Define Visual Requirements

**Objective:** Translate theme descriptions from `project.md` into concrete, measurable visual requirements for each theme.

**Deliverables:**
- Visual requirements document per theme covering:
  - Color mood and palette direction (primary, accent, neutral, semantic colors)
  - Typography direction (font families, weight, hierarchy)
  - Layout density (whitespace philosophy, grid structure)
  - Component style characteristics (border radius, shadow style, button shape)
  - Animation philosophy (presence, speed, easing)
  - Photography/imagery treatment (cropping, overlay, framing)

**Acceptance Criteria:**
- Each theme has a written requirements document, not just mood words
- Requirements are specific enough to evaluate a generated design against them
- Contradictions between themes identified and resolved

---

## Step 2 — Collect Visual References

**Objective:** Build a visual reference library per theme to ground AI generation and human review.

**Deliverables:**
- Moodboard per theme (8–12 reference images: existing e-commerce sites, UI kits, editorial layouts)
- Annotated references: highlight specific elements to adopt (card style, typography scale, color use)
- Anti-reference list: elements explicitly not wanted per theme

**Acceptance Criteria:**
- Each moodboard communicates a distinct, unambiguous visual identity
- References are sourced from real, high-quality products (not generic placeholders)
- Human approves moodboards before proceeding to design generation

---

## Step 3 — Generate HomePage Concepts

**Objective:** Generate AI design concepts for the HomePage in all three themes using Google Stitch.

**Pages scope:** HomePage layout: hero banner, featured categories row, top products grid, header, footer.

**Deliverables:**
- 1 AI-generated desktop concept per theme (3 concepts total)
- Prompt documentation: exact prompts used for each generation
- Annotated output: notes on what works, what to adjust

**Acceptance Criteria:**
- Each concept is visually consistent with its theme requirements and moodboard
- Layout covers all required sections (hero, categories, products, header, footer)
- Human reviews and approves or requests a regeneration with refined prompt

---

## Step 4 — Generate CatalogPage Concepts

**Objective:** Generate AI design concepts for the CatalogPage in all three themes.

**Page scope:** Product grid, filter sidebar, sort controls, pagination, category navigation, header.

**Deliverables:**
- 1 AI-generated desktop concept per theme (3 concepts total)
- Notes on filter sidebar treatment per theme (drawer vs. sidebar vs. inline)
- Product card design direction per theme (image prominence, metadata density)

**Acceptance Criteria:**
- Filter and product grid layouts are clear and functional in all 3 themes
- Product card design is distinct per theme and consistent with theme identity
- Human approves before proceeding

---

## Step 5 — Generate ProductPage Concepts

**Objective:** Generate AI design concepts for the ProductPage in all three themes.

**Page scope:** Product image gallery, product title, price, parameter badges, description, add-to-cart CTA, related products.

**Deliverables:**
- 1 AI-generated desktop concept per theme (3 concepts total)
- Notes on image gallery treatment (carousel style, thumbnail layout)
- CTA button prominence per theme

**Acceptance Criteria:**
- Product image is the visual hero in all 3 themes (not buried)
- Price and CTA are prominent and immediately visible
- Parameter badges are readable and don't clutter the layout
- Human approves before proceeding

---

## Step 6 — Define NotFoundPage Design  `[done]`

**Objective:** Define the 404 page design for all three themes.

**Note:** Google Stitch generation is not required. The NotFoundPage is specified in writing
using the established design language from steps 3–5.

**Deliverables (completed 2026-11-27):**
- `structure/design/pages/not-found.md` — shared NotFoundPage specification for all 3 themes
- Error state taxonomy: unknown route / product not found / inactive product / temporary API failure
- Theme-specific 404 presentations: Premium (Playfair serif, subdued gray), Gaming (Rajdhani UPPERCASE, purple glow), Professional (Inter, blue)
- Responsive layout: 404 indicator scales 96–120px → 72–96px → 56–72px
- Accessibility: `aria-hidden` on decorative 404 numeral; `<h1>` carries meaning; primary CTA receives focus on mount

**Acceptance Criteria (met):**
- Page is clearly branded per theme ✓
- Navigation back to home and catalog is unambiguous ✓
- Temporary API failures explicitly excluded from NotFoundPage scope ✓
- No Google Stitch generation required ✓

---

## Step 7 — Responsive Design Specification  `[done]`

**Objective:** Produce a comprehensive responsive design specification for all pages and components.

**Note (strategy change):** Additional Stitch generations for responsive variants are not
required. Responsive design is specified in writing and validated at implementation.

**Deliverables (completed 2026-11-27):**
- `structure/design/responsive-design.md` — 17-section specification covering breakpoints, grids, typography, components, all 4 pages
- `structure/design/responsive-component-matrix.md` — per-component desktop/tablet/mobile behavior matrix with accessibility and state preservation requirements

**Key decisions:**
- CSS breakpoints: `md: 768px`, `lg: 1024px` (Tailwind defaults)
- Test viewports: 390px (mobile), 768px (tablet), 1440px (desktop) — separate from CSS breakpoints
- Mobile-first CSS; desktop enhancements via `md:` and `lg:` modifiers
- FilterPanel (desktop immediate) vs FilterDrawer (mobile deferred Apply) — defined behavior
- No additional Stitch generation for responsive variants

**Acceptance Criteria (met):**
- All 4 pages have responsive specifications ✓
- All shared components have desktop/tablet/mobile behavior defined ✓
- FilterDrawer behavior (focus trap, Apply action, state) documented ✓
- Responsive acceptance criteria added to `plan_frontend_testing.md` ✓
- Validation at implementation (not from static files) ✓

---

## Step 8 — Create Shared Design System Specification  `[done]`

**Objective:** Extract the shared component inventory and design system structure from approved designs.

**Deliverables (completed 2026-12-02):**
- `structure/design/design-system.md` — complete Shared Design System Specification (12 sections + 2 appendices)
- Responsive specification corrections applied to `responsive-design.md` and `responsive-component-matrix.md`:
  - ProductGrid: context-dependent columns (not universal theme-specific)
  - Gaming desktop search: icon-only → SearchOverlay (confirmed normative)
  - FilterDrawer staged state: preserved on resize, not auto-applied, not silently discarded
  - MobileStickyPurchaseCTA: deferred from initial implementation

**Acceptance Criteria (met):**
- Component inventory covers all 44 components (UI primitives, application shell, product/catalog, page sections) ✓
- Design token architecture (3 layers, naming, TailwindCSS mapping) defined ✓
- Multi-theme architecture (Zustand, localStorage, switching lifecycle, state preservation) specified ✓
- Presentation variant decisions documented for HeroBanner, ProductCard, SearchOverlay, FilterPanel/Drawer, NotFoundContent ✓
- AI consumption rules (required context, conflict resolution, visual self-review) defined ✓
- Source-of-truth hierarchy established ✓
- Actual human approval status preserved (no fabrication) ✓
- Currency convention D8 preserved as unresolved ✓

**Deliverables:**
- Component inventory: list of all UI components used across all pages and themes
- For each component: shared props interface, visual states required (see Step 11)
- Layout grid specification: column counts and gutters per breakpoint
- Icon set selection (or custom icon direction)
- Image placeholder/fallback style per theme

**Acceptance Criteria:**
- Every visual element in the approved designs is mapped to a named component
- No "mystery" styled elements that aren't in the component inventory
- Document is complete enough to implement without referring back to raw designs

---

## Step 9 — Define Theme-Specific Design Tokens `[done]`

**Completed:** 2026-12-02

**Deliverables created:**
- `structure/design/tokens/README.md` — token architecture overview and naming convention
- `structure/design/tokens/primitives.md` — primitive token layer (colors, fonts, spacing, shadows, motion)
- `structure/design/tokens/semantic-tokens.md` — semantic token inventory (surfaces, text, actions, borders, status, layout, effects)
- `structure/design/tokens/premium.md` — Premium Minimalism theme-specific token values
- `structure/design/tokens/gaming.md` — Gaming & Technology theme-specific token values
- `structure/design/tokens/professional.md` — Modern Technology Store theme-specific token values (also `:root` baseline)
- `structure/design/tokens/component-tokens.md` — component-specific tokens (header height, hero height, filter width, gallery aspect)
- `structure/design/tokens/contrast-validation.md` — WCAG contrast calculations and corrections
- `structure/design/tokens/tailwind-mapping.md` — TailwindCSS v3 (assumed) mapping documentation

**Key corrections applied:**
- Professional in-stock text: #16A34A (3.30:1) → #166534 (7.12:1 ✓)
- Gaming CTA button: 20px Rajdhani 700 required (large text, 3.76:1 meets 3:1 threshold); hover uses #7C3AED (5.05:1)
- Premium/Professional card borders fail 3:1 non-text: mitigated by default shadow on all cards
- Premium muted text #9E9E9E (2.6:1): decoration only; never body text
- Professional muted text #6B7280: white/page bg only; not on secondary surface (#F3F4F6)
- TailwindCSS version unresolved (assumed v3 from tailwind.config.ts references)

**Acceptance Criteria:**
- All token names follow consistent `--{category}-{role}-{modifier?}` convention ✓
- Tokens derive from approved design baselines ✓
- Tokens cover states: default, hover, active, disabled, error, focus ✓
- WCAG contrast validated and corrections applied ✓

---

## Step 10 — Define Shared Components and Presentation Variants `[done]`

**Completed:** 2026-12-02

**Deliverables created:**
- `structure/design/components/README.md` — Catalog overview: 43 components in 4 categories, AI workflow, format spec
- `structure/design/components/ui-primitives.md` — Components 1–11: Button, IconButton, Input, Radio, Select, Badge, Card, Skeleton, Spinner, Dialog, Drawer
- `structure/design/components/application-shell.md` — Components 12–20: Header, Navigation, NavigationDrawer, Footer, SearchInput, SearchOverlay, ThemeSwitcher, CartBadge, Breadcrumbs
- `structure/design/components/product-and-catalog.md` — Components 21–36: ProductCard through RelatedProducts
- `structure/design/components/page-sections.md` — Components 37–43: HeroBanner through NotFoundContent
- `structure/design/components/component-variants.md` — Visual, size, responsive, and theme presentation variants; CSS-token-first principle

**Key decisions:**
- ProductCard: CSS token approach preferred; no `ProductCard.gaming.tsx` without confirmed structural need
- Gaming CTA: Gradient via CSS `background-image`; no separate JSX variant
- HeroBanner: Named presentation variants (editorial, atmospheric, commercial) justified by structural layout differences
- SearchInput vs SearchOverlay: distinct components (not variants); Header decides which to render based on theme + viewport
- FilterPanel vs FilterDrawer: separate components for viewport contexts; share same filter state

---

## Step 11 — Define Component States `[done]`

**Completed:** 2026-12-02

**Deliverables created:**
- `structure/design/components/component-states.md` — All states per component with visual changes, accessibility behavior, transitions, announcements

**Key decisions:**
- States categorized as: visual interaction, application, server request, business domain
- `prefers-reduced-motion`: transitions disabled; immediate show/hide for dialogs/drawers
- FilterDrawer staged state: **preserved** in memory on resize (corrected from earlier conflict); discarded only on explicit Cancel or Escape
- `aria-disabled` preferred over HTML `disabled` for buttons (keeps element focusable)
- All animation durations reference motion tokens; shimmer respects reduced-motion

---

## Step 12 — Review and Approve Designs `[reviewed — awaiting human approval]`

**Objective:** Final human review gate before implementation begins.

**Deliverables:**
- Complete design review checklist per page per theme:
  - [ ] Visual identity matches theme requirements
  - [ ] All required sections/components present
  - [ ] All 3 viewports reviewed
  - [ ] All component states defined
  - [ ] Design tokens complete and consistent
  - [ ] Component variants justified
  - [ ] Accessibility requirements met (focus states, contrast)
  - [ ] Animation reduced-motion alternatives defined

**Acceptance Criteria:**
- All checklist items passed for all 3 themes × 4 pages
- Design token tables reviewed and approved
- Written sign-off recorded before any frontend code is written
- Any post-approval design changes go through a mini revision cycle (steps 3–12 scoped to the changed element)

**AI review completed 2026-12-02 (prompt22 — Task 1.12):**
- 9 specification inconsistencies identified and corrected
- Token corrections: 11 values across 3 themes (muted text, interactive borders, action primary)
- Pricing features (salePrice, strikethrough) removed from ProductCard, ProductPrice, PurchaseSection
- Interactive border default-state fix across all 3 themes and all component specs
- Disabled/loading behavior documented per component (HTML disabled vs aria-disabled)
- Contrast validation expanded to 87 pairs (67 PASS, 0 FAIL, 7 IMPL_VERIFY)
- Token resolver script created (`design/tokens/validation/token_resolver.py`) — exits 0
- Final design baseline manifest: `design/design-baseline.md`
- Final design review report: `design/final-design-review.md`
- Human approval document prepared: `steps/phase01-specification-ai-design/prompt22_human_approval.md`

**Human approval status:** AWAITING — see `steps/phase01-specification-ai-design/prompt22_human_approval.md`