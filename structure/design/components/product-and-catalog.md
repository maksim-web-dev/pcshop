# PCShop — Product and Catalog Components

**Version:** 1.0 (2026-12-02)
**Status:** Specification — pending final pre-implementation approval

Components 21–36. These handle product display, filtering, and catalog browsing.

---

## 21. ProductCard

**Responsibility:** Product tile — image, name, price, availability indicator, and optional add-to-cart CTA.

**Usage locations:** ProductGrid (CatalogPage, FeaturedProducts, RelatedProducts).

### Props

```typescript
interface ProductCardProps {
  product: {
    id: string;
    name: string;
    slug: string;
    price: number;
    salePrice?: number;
    imageUrl?: string;
    imageAlt?: string;
    categoryName: string;
    stockStatus: 'in_stock' | 'out_of_stock' | 'discontinued';
    stockCount?: number;
    isNew?: boolean;
  };
  variant?: 'default' | 'compact';
  onAddToCart?: (productId: string) => void;
  loading?: boolean;            // skeleton mode
}
```

**Data ownership:** Data from parent (ProductGrid/FeaturedProducts), which sources from API query. No direct API calls.

**Events:** `onAddToCart` callback; card click navigates to ProductPage via `<a href>`.

### Visual Variants

**Single component with CSS token-based presentation.** No separate `ProductCard.gaming.tsx` file.

| Theme | Card surface | Image ratio | CTA style | Hover |
|-------|-------------|------------|-----------|-------|
| Premium | White card on warm-white bg | 4/3 | Secondary outline button | Subtle shadow lift |
| Gaming | Dark `#16161E` on `#0A0A0F` | 4/3 | Primary gradient button | Purple glow shadow |
| Professional | White card on light-grey bg | 4/3 | Primary blue button | Standard shadow lift |

The Gaming presentation differences (glow, gradient CTA, dark surface) are handled via CSS tokens, not structural JSX variants. Structural variants (`variant="compact"`) control layout density only.

### Interaction States

| State | Visual |
|-------|--------|
| default | Base card shadow |
| hover | `--shadow-card-hover`; card lifts |
| focus | Focus ring on the card link |
| loading | Skeleton placeholders for image, name, price |
| missing image | Placeholder image or themed fallback |
| out of stock | `AvailabilityIndicator` shows out-of-stock; CTA disabled |
| discontinued | Product hidden from listing (backend filter) |

### Key Tokens

`--color-bg-card`, `--shadow-card`, `--shadow-card-hover`, `--radius-card`, `--color-text-primary`, `--color-text-secondary`, `--color-text-muted`, `--product-card-image-aspect`

### Accessibility

- `<article>` element with accessible name from product name heading.
- Product name is `<h2>` (or `<h3>` depending on page heading hierarchy).
- Image `alt` from `product.imageAlt`; fallback alt = product name.
- Price: visually formatted by `ProductPrice`; screen reader text conveys full value.
- CTA: `aria-label="Add {product.name} to cart"`.

### Implementation Constraints

- Do not evaluate structural JSX variants before confirming CSS-token approach is insufficient.
- `--product-card-image-aspect` (4/3) from component tokens; controlled via `aspect-ratio` CSS.
- Card is linked — card boundary is an interactive boundary (not just decorative). Shadow provides accessible identification per WCAG 1.4.11.

### Test Scenarios

1. Gaming card renders purple glow on hover with correct CSS.
2. Missing image: fallback renders without breaking layout.
3. Out-of-stock: CTA disabled; `AvailabilityIndicator` shows out-of-stock state.
4. Loading: skeleton fills image and text areas.
5. All three themes: card background, text, and CTA match token values.

### Acceptance Criteria

- No separate `.gaming.tsx` file unless CSS-token approach is confirmed insufficient.
- Image maintains 4/3 aspect ratio across all themes.
- Gaming `--shadow-card-hover` renders purple glow.
- ProductCard link accessible via keyboard (Enter navigates to ProductPage).

**Design artifacts:** All CatalogPage and ProductPage designs; FeaturedProducts section.

---

## 22. ProductGrid

**Responsibility:** Responsive grid container for ProductCard items.

**Usage locations:** CatalogPage (main product listing), FeaturedProducts, RelatedProducts.

### Props

```typescript
interface ProductGridProps {
  products: ProductCardProps['product'][];
  loading?: boolean;
  skeletonCount?: number;       // number of skeletons while loading
  onAddToCart?: (productId: string) => void;
  columns?: {
    mobile?: number;
    tablet?: number;
    desktop?: number;
  };
}
```

**Data ownership:** Products from parent. No API calls.

### Column Configuration

Default columns (all themes unless overridden by context):

| Viewport | Default |
|----------|---------|
| Mobile | 2 columns |
| Tablet | 2–3 columns |
| Desktop | 3 columns (baseline for all themes) |

Context-dependent overrides (not universal theme rules):
- Gaming CatalogPage at 1440px: **4 columns** only on CatalogPage wide-desktop.
- FeaturedProducts section: may use different column count per design.

**Do not implement Gaming as universally 4-column.** See responsive-design.md correction.

### Key Tokens

`--layout-grid-gap`, `--layout-page-max-width`

### Accessibility

`<ul>` or `<ol>` of `<li>` wrappers around ProductCards. Pagination handled by Pagination component.

---

## 23. ProductPrice

**Responsibility:** Formatted price display — regular, sale (strikethrough), or unavailable.

**Usage locations:** ProductCard, PurchaseSection.

### Props

```typescript
interface ProductPriceProps {
  price: number;
  salePrice?: number;
  currency?: string;            // default: inferred from app config (D8 unresolved)
  size?: 'sm' | 'md' | 'lg';
  unavailable?: boolean;
}
```

**Data ownership:** Price from product data. Currency format per design decision D8 (unresolved — use `$1,799` mock format; confirm at implementation).

### Key Tokens

`--color-text-primary` for current price; `--color-text-muted` for strikethrough original; `--color-status-error-fg` for sale price (optional — confirm per design); `--size-price`, `--size-body-sm`

### Accessibility

Sale price: provide visually hidden text "Original price: $X, Sale price: $Y" for screen readers.

---

## 24. AvailabilityIndicator

**Responsibility:** In-stock / out-of-stock text with optional colored dot.

**Usage locations:** ProductCard, PurchaseSection.

### Props

```typescript
interface AvailabilityIndicatorProps {
  status: 'in_stock' | 'out_of_stock' | 'discontinued';
  count?: number;               // "10 in stock" — from product.stockCount
  size?: 'sm' | 'md';
}
```

**Data ownership:** `status` and `count` from product API data (backend authoritative, design decision D5).

### Key Tokens

| Status | Token |
|--------|-------|
| in_stock | `--color-status-instock-fg`, `--color-status-instock-dot` |
| out_of_stock | `--color-status-outofstock-fg` |

### Accessibility

Colored dot: `aria-hidden="true"`. Status text is the accessible content.

---

## 25. FilterPanel

**Responsibility:** Desktop sidebar filter — collapsible filter sections, active filter chips, clear all.

**Usage locations:** CatalogPage (desktop/tablet sidebar layout).

### Props

```typescript
interface FilterPanelProps {
  filters: FilterConfig[];
  activeFilters: ActiveFilters;
  onFilterChange: (filters: ActiveFilters) => void;
  onClearAll: () => void;
  loading?: boolean;
}
```

**Data ownership:** `filters` from API (`/api/products/filters`); `activeFilters` from URL/store. Backend authoritative for original filter values (D5).

**Events:** `onFilterChange` on any filter toggle; `onClearAll` resets all.

### Key Tokens

`--color-bg-primary`, `--color-text-primary`, `--color-text-secondary`, `--color-border-default`, `--filter-panel-width`, `--layout-component-gap`

### Responsive Behavior

| Viewport | Behavior |
|----------|---------|
| Mobile/tablet | FilterDrawer (not this component) |
| Desktop | Sidebar panel rendered alongside ProductGrid |

Width: `--filter-panel-width` component token (Premium: 240px, Gaming: 260px, Professional: 280px).

---

## 26. FilterDrawer

**Responsibility:** Mobile/tablet slide-in filter panel sharing state with FilterPanel.

**Usage locations:** CatalogPage (mobile/tablet).

### Props

```typescript
interface FilterDrawerProps extends FilterPanelProps {
  open: boolean;
  onClose: () => void;
}
```

**Data ownership:** Same filter state as FilterPanel — shared via parent state or store.

**State preservation:** Filter selections made in FilterDrawer are preserved in memory when resizing to desktop. They are NOT silently discarded on resize. Selections are discarded only on explicit "Cancel" or Escape (responsive-design.md correction).

### Key Tokens

Same as FilterPanel, plus Drawer tokens: `--color-bg-elevated`, `--z-modal`.

### Implementation Constraints

FilterPanel and FilterDrawer share the same filter state and behavior. The difference is only their layout container (sidebar vs drawer). Both can share `FilterSection` and `FilterChip` subcomponents.

---

## 27. FilterSection

**Responsibility:** Individual collapsible filter group within FilterPanel or FilterDrawer.

**Usage locations:** FilterPanel, FilterDrawer.

### Props

```typescript
interface FilterSectionProps {
  title: string;
  filterKey: string;
  type: 'checkbox' | 'radio' | 'range';
  options: Array<{ value: string; label: string; count?: number }>;
  selected: string[];
  onChange: (key: string, values: string[]) => void;
  collapsible?: boolean;
  defaultExpanded?: boolean;
}
```

**Data ownership:** Controlled by FilterPanel/FilterDrawer.

### Accessibility

- Section heading is a `<button>` with `aria-expanded` and `aria-controls` for collapsible behavior.
- Options: use `<fieldset>` / `<legend>` for group labeling.
- Checkbox group: `role="group"` with `aria-labelledby`.

---

## 28. FilterChip

**Responsibility:** Active filter tag with remove action.

**Usage locations:** FilterPanel (active filter chips area), FilterDrawer.

### Props

```typescript
interface FilterChipProps {
  label: string;
  filterKey: string;
  value: string;
  onRemove: (key: string, value: string) => void;
}
```

### Key Tokens

`--color-bg-secondary`, `--color-text-secondary`, `--color-border-default`, `--radius-badge`, `--size-body-sm`

### Accessibility

Remove button: `aria-label="Remove filter: {label}"`.

---

## 29. SortSelect

**Responsibility:** Sort order dropdown — wraps Select with sort-specific options.

**Usage locations:** CatalogPage (above ProductGrid).

### Props

```typescript
interface SortSelectProps {
  value: string;
  onChange: (sortKey: string) => void;
  options: Array<{ value: string; label: string }>;
}
```

**Data ownership:** `value` and `onChange` from CatalogPage state/URL param. Options from app config.

### Key Tokens

Same as Select (component 5).

---

## 30. ResultsCount

**Responsibility:** Product count display — "Showing N of M products" or "N results for '{query}'".

**Usage locations:** CatalogPage (above ProductGrid).

### Props

```typescript
interface ResultsCountProps {
  total: number;
  showing: number;
  query?: string;
  loading?: boolean;
}
```

**Data ownership:** From CatalogPage API response.

### Key Tokens

`--color-text-secondary`, `--size-body-sm`

### Accessibility

`aria-live="polite"` to announce count changes when filters are applied.

---

## 31. Pagination

**Responsibility:** Page navigation — previous/next and numbered page links.

**Usage locations:** CatalogPage (bottom of product listing).

### Props

```typescript
interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  siblingCount?: number;        // default: 1
}
```

**Data ownership:** `currentPage` from URL/store. `totalPages` from API response.

**Events:** `onPageChange` — parent updates URL and triggers re-fetch.

### Key Tokens

`--color-action-primary-bg`, `--color-action-primary-fg`, `--color-text-primary`, `--color-border-default`, `--radius-button`

### Accessibility

- `<nav aria-label="Pagination">`.
- Current page: `aria-current="page"`.
- Prev/Next buttons: `aria-label="Previous page"` / `aria-label="Next page"`.
- Disabled states for first/last pages: `aria-disabled="true"`.

---

## 32. ProductGallery

**Responsibility:** Product image gallery — main image with thumbnail strip.

**Usage locations:** ProductPage.

### Props

```typescript
interface ProductGalleryProps {
  images: Array<{ url: string; alt: string; }>;
  productName: string;
  loading?: boolean;
}
```

**Data ownership:** `images` from product API data.

### Key Tokens

`--color-bg-card`, `--color-border-default`, `--color-border-active` (selected thumbnail), `--gallery-image-aspect`, `--gallery-thumbnail-size`, `--radius-card`

### Interaction States

- Thumbnail hover: `--color-border-interactive`
- Thumbnail selected: `--color-border-active`
- Main image: `aspect-ratio: var(--gallery-image-aspect)` (1:1)
- Missing image: placeholder with product name as alt text

### Responsive Behavior

| Viewport | Layout |
|----------|--------|
| Mobile | Stacked: main image top, thumbnails below (horizontal scroll) |
| Tablet/Desktop | Side-by-side: thumbnails left, main image right |

### Accessibility

- Thumbnails: `<button aria-label="{productName} image {N} of {total}">`.
- Main image: standard `<img alt>`.
- Selected thumbnail: `aria-pressed="true"`.

---

## 33. QuantitySelector

**Responsibility:** Numeric quantity input with increment/decrement buttons.

**Usage locations:** PurchaseSection.

### Props

```typescript
interface QuantitySelectorProps {
  value: number;
  min?: number;                 // default: 1
  max?: number;                 // from product.stockCount
  onChange: (value: number) => void;
  disabled?: boolean;
}
```

**Data ownership:** `value` from PurchaseSection state. `max` from product stock.

**Events:** `onChange` on increment, decrement, or direct input.

### Key Tokens

Same as Input and IconButton tokens.

### Accessibility

- Input `aria-label="Quantity"`.
- Decrement `aria-label="Decrease quantity"`.
- Increment `aria-label="Increase quantity"`.
- `aria-valuenow`, `aria-valuemin`, `aria-valuemax` on input.
- Min/max enforce limits; buttons `disabled` at limits.

---

## 34. SpecificationTable

**Responsibility:** Product specification key-value table.

**Usage locations:** ProductPage (below PurchaseSection or in tabbed content).

### Props

```typescript
interface SpecificationTableProps {
  specs: Array<{ label: string; value: string; }>;
  caption?: string;
}
```

**Data ownership:** `specs` from product API data (`product.specifications`).

### Key Tokens

`--color-text-primary`, `--color-text-secondary`, `--color-border-default`, `--color-bg-secondary` (alternating rows, optional), `--size-body-sm`

### Implementation Constraints

Professional Stitch shows Refresh Rate row in blue (#2563EB). Intent unconfirmed (Stitch inconsistency I4). Default implementation uses `--color-text-primary`. Clarify at implementation stage.

### Accessibility

`<table>` with `<caption>`. Row headers in `<th scope="row">`. Not interactive.

---

## 35. ProductDescription

**Responsibility:** Rich text product description — rendered from API HTML or markdown.

**Usage locations:** ProductPage.

### Props

```typescript
interface ProductDescriptionProps {
  content: string;              // HTML string from API
  truncated?: boolean;          // "Show more/less" expansion
  maxLines?: number;            // default: show all
}
```

**Data ownership:** `content` from product API data (`product.description`).

**Security note:** HTML from API must be sanitized (use DOMPurify or server-side sanitization) before `dangerouslySetInnerHTML`. Do not render unsanitized HTML.

### Key Tokens

`--color-text-primary`, `--color-text-secondary`, `--font-body`, `--size-body-base`, `--leading-body`

---

## 36. RelatedProducts

**Responsibility:** Related product section — reuses ProductCard and ProductGrid.

**Usage locations:** ProductPage (below main product content).

### Props

```typescript
interface RelatedProductsProps {
  products: ProductCardProps['product'][];
  title?: string;               // default: "Related Products"
  loading?: boolean;
}
```

**Data ownership:** `products` from product API (related products endpoint or computed from category).

### Key Tokens

Same as ProductCard and ProductGrid. Section heading: `--size-heading-md`, `--color-text-heading`.

### Responsive Behavior

Uses ProductGrid with default column config. No special overrides unless design spec requires it.

### Accessibility

Section heading `<h2>` or `<h3>` depending on ProductPage heading hierarchy. `aria-label` on section if heading not present.