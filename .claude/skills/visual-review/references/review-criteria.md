# Visual Review Skill — Review Criteria

Checklists for each subject type. Apply only the criteria relevant to the specific review subject.

---

## UI Primitive Review Criteria

**Applies to:** Button, IconButton, Input, Radio, Select, Checkbox, Badge, Skeleton, Pagination, Spinner, ThemeSwitcher

### Layout and Spacing
- [ ] Minimum touch target met (44×44px for interactive primitives)
- [ ] Padding and sizing tokens applied — no hardcoded px values in tokens
- [ ] `--radius-button` or `--radius-input` applied per component spec

### Color and Token Mapping
- [ ] All background and foreground colors from semantic tokens — no hardcoded hex
- [ ] `--color-action-primary-bg` for primary CTA background
- [ ] `--color-action-primary-fg` for primary CTA text
- [ ] `--color-action-disabled-bg` / `--color-action-disabled-fg` for disabled state
- [ ] `--color-border-interactive` for input default border (not `--color-border-default`)
- [ ] `--color-focus-ring` for focus ring color

### Interaction States (verify all applicable)
- [ ] default: base variant tokens applied
- [ ] hover: correct hover token applied (`--color-action-primary-hover`, bg tint for secondary)
- [ ] focus-visible: 2px ring, 2px offset, `--color-focus-ring` color
- [ ] active: `--color-action-primary-active` applied
- [ ] disabled: `aria-disabled="true"`, `--color-action-disabled-*`, cursor not-allowed
- [ ] loading: Spinner shown, `aria-busy="true"`, click/keyboard suppressed

### Gaming Gradient (Button primary variant only)
- [ ] `background-image: linear-gradient(...)` applied — not `background-color`
- [ ] Gradient start: `--color-action-primary-bg` → `#7C3AED`
- [ ] Gradient end: `--color-action-primary-bg-end` → `#3B0764`
- [ ] Hover collapses gradient to solid `--color-action-primary-hover` → `#6D28D9`
- [ ] Gradient direction confirmed against Stitch design

### Accessibility (specification alignment only — cannot verify compliance from spec alone)
- [ ] Semantic HTML element specified (e.g., `<button>`, not `<div onClick>`)
- [ ] `aria-disabled="true"` specified where retaining focus is intentional (CTA in loading state)
- [ ] `aria-busy="true"` specified during loading
- [ ] Keyboard suppression documented: Enter and Space blocked when disabled/loading
- [ ] Focus ring token specified (`--color-focus-ring`)
- [ ] Loading state includes meaningful SR text specification
- Note: ARIA attribute presence in a brief does NOT confirm accessibility compliance. Rendered behavior must be verified in browser (Phase 3+).

### Theme Fidelity
- [ ] Premium: `--radius-button: 4px`; graphite (#1A1A1A) primary
- [ ] Gaming: `--radius-button: 6px`; gradient CTA; cyan (#22D3EE) secondary fg
- [ ] Professional: `--radius-button: 6px`; blue (#2563EB) primary

---

## Application Shell Review Criteria

**Applies to:** Header, NavigationDrawer, Footer, Breadcrumb, SearchInput, SearchOverlay, CartCounter, BackToTop, ProgressBar

### Layout
- [ ] `--header-height-desktop` and `--header-height-mobile` component tokens applied
- [ ] Mobile: collapsed navigation with hamburger menu
- [ ] Desktop: horizontal navigation bar
- [ ] Gaming desktop: `SearchOverlay` rendered instead of inline `SearchInput`
- [ ] Footer: multi-column on desktop, single-column on mobile

### Responsive Behavior
- [ ] Header collapses to hamburger at `< 768px`
- [ ] NavigationDrawer opens from left on mobile
- [ ] CartCounter visible at all viewports
- [ ] ThemeSwitcher accessible at all viewports

### Token Mapping
- [ ] Header background: `--color-bg-header`
- [ ] Footer background: `--color-bg-footer`
- [ ] Footer text: `--color-text-footer`
- [ ] Navigation link: `--color-text-nav`
- [ ] Active navigation item: `--color-action-selected` underline or indicator

---

## Domain Component Review Criteria

**Applies to:** ProductCard (#21), ProductGrid (#22), ProductPrice (#23), AvailabilityIndicator (#24), FilterPanel (#25), FilterDrawer (#26), FilterSection (#27), FilterChip (#28), SortSelect (#29), ResultsCount (#30), Pagination (#31), ProductGallery (#32), QuantitySelector (#33), SpecificationTable (#34), ProductDescription (#35), RelatedProducts (#36) — catalog: `product-and-catalog.md`

### Product Data
- [ ] Only fields from `structure/project.md` CONTRACT section used
- [ ] No `salePrice`, `discount`, `ratings`, or `reviews` (out of scope)
- [ ] `isActive: false` products handled explicitly (not treated as HTTP error)
- [ ] `specifications` array rendered dynamically — no hardcoded spec names
- [ ] Price: `Decimal(10,2)` from backend, formatted with `Intl.NumberFormat`

### ProductCard Specific
- [ ] `--product-card-min-height` component token applied
- [ ] `--product-card-image-aspect` token applied
- [ ] Image fallback rendered when image URL fails
- [ ] AvailabilityIndicator (#24) present and uses correct status tokens
- [ ] Add to Cart behavior uses Button component (not custom element)

### FilterPanel Specific
- [ ] `--filter-panel-width` component token applied (280px professional, 240px premium, 260px gaming)
- [ ] On mobile: renders as FilterDrawer (not side panel)
- [ ] Applied filter state preserved through responsive layout changes

---

## Full Page Review Criteria

**Applies to:** HomePage, CatalogPage, ProductPage, NotFoundPage

### Layout
- [ ] Overall layout matches approved-design-guidance per theme per viewport
- [ ] Consistent component hierarchy: Header → page content → Footer
- [ ] No layout artifacts at breakpoint boundaries (390/768/1440px)

### Theme Fidelity (per theme)
- [ ] All page-level colors from approved-design-guidance token values
- [ ] Typography: font family, weight, size per theme spec
- [ ] Spacing and density consistent with theme identity

### Cross-Theme Verification
- [ ] One codebase: no `Page.gaming.tsx` without confirmed structural need
- [ ] Theme switching does not reset cart, filters, or trigger refetch
- [ ] ThemeSwitcher visible and functional on all pages

### Responsive (per viewport)
- [ ] 390px: mobile layout, touch targets ≥44px, no overflow
- [ ] 768px: tablet layout, FilterPanel adapts or becomes FilterDrawer
- [ ] 1440px: desktop layout, correct grid columns, full navigation

---

## IMPL_VERIFY Items (all subjects)

The following checks cannot be verified in static analysis (Mode A) or by screenshot comparison (Mode B). They require browser-stage Playwright + accessibility tools:

| Check | Verification method | Phase |
|-------|-------------------|-------|
| Gaming CTA gradient mid-point contrast | Color sampling at gradient mid-point | Phase 3+ |
| Premium card shadow boundary (3:1) | Browser shadow rendering | Phase 3+ |
| Professional card shadow boundary (3:1) | Browser shadow rendering | Phase 3+ |
| Focus ring geometry (2px + 2px) WCAG 2.4.11 | Browser rendering + axe-core | Phase 3+ |
| Hero banner text over image | In-browser color sampling | Phase 3+ |
| Gaming search overlay contrast | In-browser rgba rendering | Phase 3+ |
| Gaming footer gradient contrast | In-browser gradient rendering | Phase 3+ |

Always mark these as `IMPL_VERIFY` in the deviation report — never as PASS or FAIL in Phase 2.
