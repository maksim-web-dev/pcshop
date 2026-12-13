# PCShop — Component Catalog

**Version:** 1.0 (2026-12-02)
**Status:** Specification — pending final pre-implementation approval

This catalog defines all 44 components in the PCShop design system. (SpecBadge added Step 63 — see product-and-catalog.md §SpecBadge.) Each component is specified with its props contract, states, tokens, accessibility requirements, and acceptance criteria. This catalog is the authoritative reference for AI-assisted implementation in Phase 2.

---

## Catalog Organization

| File | Category | Components |
|------|----------|-----------|
| `ui-primitives.md` | UI Primitives | Button, IconButton, Input, Radio, Select, Badge, Card, Skeleton, Spinner, Dialog, Drawer |
| `application-shell.md` | Application Shell | Header, Navigation, NavigationDrawer, Footer, SearchInput, SearchOverlay, ThemeSwitcher, CartBadge, Breadcrumbs |
| `product-and-catalog.md` | Product & Catalog | ProductCard, ProductGrid, ProductPrice, AvailabilityIndicator, FilterPanel, FilterDrawer, FilterSection, FilterChip, SortSelect, ResultsCount, Pagination, ProductGallery, QuantitySelector, SpecificationTable, ProductDescription, RelatedProducts |
| `page-sections.md` | Page Sections | HeroBanner, CategoryGrid, FeaturedProducts, PurchaseSection, EmptyState, ErrorState, NotFoundContent |
| `component-states.md` | — | State definitions and transition rules for all components |
| `component-variants.md` | — | Visual variants, size variants, responsive layouts, theme presentation |
| `component-dependencies.md` | — | Dependency hierarchy and recommended implementation order |
| `component-showcase.md` | — | Specification for the internal development showcase |

---

## Component Inventory

### UI Primitives (11)

| # | Component | Responsibility |
|---|-----------|----------------|
| 1 | Button | Primary interactive control — text label, icon support, loading state |
| 2 | IconButton | Icon-only interactive control with accessible label |
| 3 | Input | Text input field with label, helper text, error state |
| 4 | Radio | Single-selection control within a RadioGroup |
| 5 | Select | Dropdown single-selection with keyboard navigation |
| 6 | Badge | Small label indicating status, count, or category |
| 7 | Card | General-purpose elevated container surface |
| 8 | Skeleton | Loading placeholder with optional shimmer animation |
| 9 | Spinner | Inline or overlay loading indicator |
| 10 | Dialog | Modal dialog with focus trap and backdrop |
| 11 | Drawer | Side panel with overlay, focus trap, and animation |

### Application Shell (9)

| # | Component | Responsibility |
|---|-----------|----------------|
| 12 | Header | Fixed top navigation bar — logo, nav links, actions |
| 13 | Navigation | Horizontal desktop nav links — theme-aware |
| 14 | NavigationDrawer | Mobile slide-in nav panel |
| 15 | Footer | Page footer — links, copyright, theme-aware |
| 16 | SearchInput | Inline search field — visible on Professional/Premium desktop |
| 17 | SearchOverlay | Full-screen search overlay — Gaming desktop, all mobile |
| 18 | ThemeSwitcher | Theme selection control |
| 19 | CartBadge | Cart icon button with item count badge |
| 20 | Breadcrumbs | Page location trail — CatalogPage and ProductPage |

### Product & Catalog (17)

| # | Component | Responsibility |
|---|-----------|----------------|
| 21 | ProductCard | Product tile — image, name, price, availability, CTA |
| 22 | ProductGrid | Responsive grid container for ProductCard items |
| 23 | ProductPrice | Formatted price display — regular/sale/unavailable |
| 24 | AvailabilityIndicator | In-stock / Out-of-stock text + dot indicator |
| 25 | FilterPanel | Desktop sidebar filter — collapsible sections |
| 26 | FilterDrawer | Mobile/tablet slide-in filter panel |
| 27 | FilterSection | Individual filter group within panel or drawer |
| 28 | FilterChip | Active filter tag with remove action |
| 29 | SortSelect | Sort order dropdown |
| 30 | ResultsCount | Product count display ("Showing N of M products") |
| 31 | Pagination | Page navigation — prev/next and page numbers |
| 32 | ProductGallery | Product image gallery with thumbnails |
| 33 | QuantitySelector | Numeric quantity input with increment/decrement |
| 34 | SpecificationTable | Product spec key-value table |
| 35 | ProductDescription | Rich text product description |
| 36 | RelatedProducts | Related product section reusing ProductCard + ProductGrid |
| 37 | SpecBadge | Specification badges (GPU/RAM/CPU) on ProductPage — added Step 63 |

### Page Sections (7)

| # | Component | Responsibility |
|---|-----------|----------------|
| 38 | HeroBanner | Homepage hero — headline, subtext, CTA, background |
| 39 | CategoryGrid | Homepage category tiles grid |
| 40 | FeaturedProducts | Homepage featured product row — ProductGrid variant |
| 41 | PurchaseSection | ProductPage sticky purchase area — price, availability, quantity, CTA |
| 42 | EmptyState | No results found — CatalogPage empty search/filter result |
| 43 | ErrorState | Generic error display — API failure, network error |
| 44 | NotFoundContent | 404 page content area |

---

## Component Specification Format

Each component specification includes:

1. **Component ID and responsibility** — single-sentence definition
2. **Usage locations** — which pages render this component
3. **TypeScript props contract** — documentation only, not source code
4. **Input data ownership** — where data originates (store, parent, API)
5. **Events and callbacks** — user actions the component emits
6. **Shared behavior** — reusable behavior patterns
7. **Visual variants** — distinct presentation styles
8. **Interaction states** — default, hover, focus, active, disabled, loading, error, etc.
9. **Required semantic tokens** — color, typography, spacing tokens consumed
10. **Required component tokens** — component-scoped custom properties
11. **Theme-specific presentation** — per-theme rules
12. **Responsive behavior** — mobile / tablet / desktop differences
13. **Accessibility requirements** — ARIA roles, keyboard nav, announcements
14. **State ownership** — controlled vs uncontrolled; where state lives
15. **Dependencies** — which other components this one composes
16. **Implementation constraints** — known restrictions or deviations
17. **Test scenarios** — key cases to verify
18. **Acceptance criteria** — measurable pass/fail conditions
19. **Design artifact references** — which Stitch designs apply
20. **Open issues** — unresolved questions pending approval

---

## AI Implementation Workflow

When implementing any component in Phase 2, follow this workflow:

1. Find the component specification in this catalog.
2. Read the required design tokens from `structure/design/tokens/`.
3. Check the relevant page specification in `structure/design/pages/`.
4. Identify reusable dependencies in `component-dependencies.md`.
5. Implement the smallest required component first (dependency order).
6. Validate all applicable themes (`data-theme` switching).
7. Validate applicable interaction states (focus, hover, disabled, loading, error).
8. Validate responsive behavior (mobile/tablet/desktop breakpoints).
9. Execute relevant tests (unit, Playwright visual, accessibility).
10. Report deviations from this specification with proposed corrections.

Do not create production source files without reading the full component spec and all referenced token files.

---

## Token Reference Summary

All components reference semantic tokens from `structure/design/tokens/semantic-tokens.md`.
Theme values are in `premium.md`, `gaming.md`, `professional.md`.
Component-scoped overrides use tokens from `component-tokens.md`.

---

## References

- `structure/design/design-system.md` — Architecture and rules
- `structure/design/responsive-design.md` — Responsive breakpoints and rules
- `structure/design/responsive-component-matrix.md` — Per-component responsive specs
- `structure/design/pages/` — Page-level specifications
- `structure/design/tokens/` — All design token specifications