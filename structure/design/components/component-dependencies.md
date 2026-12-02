# PCShop — Component Dependencies

**Version:** 1.0 (2026-12-02)
**Status:** Specification — pending final pre-implementation approval

---

## Dependency Layers

```
Layer 6: Pages
  ├── HomePage
  ├── CatalogPage
  ├── ProductPage
  └── NotFoundPage

Layer 5: Page Sections
  ├── HeroBanner
  ├── CategoryGrid
  ├── FeaturedProducts
  ├── PurchaseSection
  ├── EmptyState
  ├── ErrorState
  └── NotFoundContent

Layer 4: Domain Components
  ├── ProductCard
  ├── ProductGrid
  ├── ProductPrice
  ├── AvailabilityIndicator
  ├── FilterPanel / FilterDrawer
  ├── FilterSection
  ├── FilterChip
  ├── SortSelect
  ├── ResultsCount
  ├── Pagination
  ├── ProductGallery
  ├── QuantitySelector
  ├── SpecificationTable
  ├── ProductDescription
  └── RelatedProducts

Layer 3: Application Shell
  ├── Header
  ├── Navigation
  ├── NavigationDrawer
  ├── Footer
  ├── SearchInput
  ├── SearchOverlay
  ├── ThemeSwitcher
  ├── CartBadge
  └── Breadcrumbs

Layer 2: UI Primitives
  ├── Button
  ├── IconButton
  ├── Input
  ├── Radio
  ├── Select
  ├── Badge
  ├── Card
  ├── Skeleton
  ├── Spinner
  ├── Dialog
  └── Drawer

Layer 1: Infrastructure
  ├── themeStore (Zustand)
  ├── cartStore (Zustand)
  ├── API services (product, category, filter)
  └── CSS custom properties (theme tokens)
```

---

## Component Dependency Map

### UI Primitives — no component dependencies

| Component | Depends on |
|-----------|-----------|
| Button | Spinner (loading state) |
| IconButton | — |
| Input | — |
| Radio | — |
| Select | — |
| Badge | — |
| Card | — |
| Skeleton | — |
| Spinner | — |
| Dialog | Button (action buttons), IconButton (close) |
| Drawer | Button, IconButton |

---

### Application Shell

| Component | Depends on |
|-----------|-----------|
| Header | Navigation, IconButton, SearchInput, SearchOverlay, ThemeSwitcher, CartBadge, NavigationDrawer |
| Navigation | — |
| NavigationDrawer | Drawer, Navigation, ThemeSwitcher |
| Footer | — |
| SearchInput | Input, IconButton |
| SearchOverlay | Input, IconButton, Drawer (overlay) |
| ThemeSwitcher | IconButton |
| CartBadge | IconButton, Badge |
| Breadcrumbs | — |

---

### Domain Components

| Component | Depends on |
|-----------|-----------|
| ProductCard | Card, ProductPrice, AvailabilityIndicator, Button, Skeleton, Badge |
| ProductGrid | ProductCard, Skeleton |
| ProductPrice | — |
| AvailabilityIndicator | — |
| FilterPanel | FilterSection, FilterChip, Button |
| FilterDrawer | Drawer, FilterSection, FilterChip, Button |
| FilterSection | Radio, Input (range), Checkbox (via native input) |
| FilterChip | IconButton |
| SortSelect | Select |
| ResultsCount | — |
| Pagination | Button, IconButton |
| ProductGallery | Skeleton |
| QuantitySelector | Input, IconButton |
| SpecificationTable | — |
| ProductDescription | — |
| RelatedProducts | ProductGrid, ProductCard |

---

### Page Sections

| Component | Depends on |
|-----------|-----------|
| HeroBanner | Button |
| CategoryGrid | Card, Skeleton |
| FeaturedProducts | ProductGrid, ProductCard |
| PurchaseSection | ProductPrice, AvailabilityIndicator, QuantitySelector, Button, Spinner |
| EmptyState | Button (optional action) |
| ErrorState | Button (retry) |
| NotFoundContent | Button |

---

### Pages

| Page | Depends on |
|------|-----------|
| HomePage | Header, Footer, HeroBanner, CategoryGrid, FeaturedProducts, Breadcrumbs |
| CatalogPage | Header, Footer, Breadcrumbs, FilterPanel, FilterDrawer, SortSelect, ResultsCount, ProductGrid, Pagination, EmptyState, ErrorState |
| ProductPage | Header, Footer, Breadcrumbs, ProductGallery, PurchaseSection, SpecificationTable, ProductDescription, RelatedProducts, ErrorState |
| NotFoundPage | Header, Footer, NotFoundContent |

---

## State and Service Dependencies

| Component | Store | API service |
|-----------|-------|------------|
| Header | themeStore, cartStore | — |
| NavigationDrawer | themeStore | — |
| ThemeSwitcher | themeStore | — |
| CartBadge | cartStore | — |
| CatalogPage | — | products (list, filters), categories |
| ProductPage | — | products (single), products (related) |
| HomePage | — | products (featured), categories |
| FilterPanel/Drawer | — | products/filters |

**Rule:** Presentational components (ProductCard, FilterSection, Badge, etc.) do not make API calls. All API calls happen at the page level or in dedicated query hooks. Data flows down via props.

---

## Circular Dependency Prevention

| Rule | Rationale |
|------|-----------|
| UI Primitives never import Domain or Page components | Prevents upward coupling |
| Domain components never import Page components | Prevents layer inversion |
| Application Shell components never import Domain or Page components | Shell is theme-agnostic structurally |
| API services are not imported directly in components | Service layer is called only from hooks/queries; components receive data via props |
| themeStore is accessed only at shell and page level | Prevents deep prop-drilling for theme-aware logic |

---

## Recommended Implementation Order

Implement in this order to satisfy dependencies before consumers:

### Stage 1 — Infrastructure and primitives

1. CSS custom properties and theme tokens (`themes/` directory)
2. Inline theme initialization script (`index.html`)
3. `themeStore` (Zustand)
4. `cartStore` (Zustand — stub only in Phase 2)
5. API service layer (product, category, filter endpoints)
6. Button
7. IconButton
8. Input
9. Spinner
10. Card
11. Skeleton
12. Badge
13. Dialog
14. Drawer
15. Radio
16. Select

### Stage 2 — Application shell

17. Navigation
18. ThemeSwitcher
19. CartBadge
20. SearchInput
21. SearchOverlay
22. NavigationDrawer
23. Breadcrumbs
24. Footer
25. Header (composes all shell components)

### Stage 3 — Domain primitives

26. ProductPrice
27. AvailabilityIndicator
28. FilterChip
29. SortSelect
30. ResultsCount
31. QuantitySelector
32. SpecificationTable
33. ProductDescription

### Stage 4 — Domain composites

34. FilterSection
35. FilterPanel
36. FilterDrawer
37. Pagination
38. ProductGallery
39. ProductCard
40. ProductGrid
41. RelatedProducts

### Stage 5 — Page sections

42. EmptyState
43. ErrorState
44. NotFoundContent
45. HeroBanner
46. CategoryGrid
47. FeaturedProducts
48. PurchaseSection

### Stage 6 — Pages

49. NotFoundPage
50. HomePage
51. CatalogPage
52. ProductPage

---

## Notes on Deferred Components

| Component | Status |
|-----------|--------|
| MobileStickyPurchaseCTA | Deferred from initial implementation (responsive-design.md) |
| Cart page | Out of scope for Phase 2 |
| Checkout flow | Out of scope |
| User account | Out of scope |