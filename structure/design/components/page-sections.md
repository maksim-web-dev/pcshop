# PCShop — Page Section Components

**Version:** 1.0 (2026-12-02)
**Status:** Specification — pending final pre-implementation approval

Components 37–43. These are page-level section components that compose other components into full page sections.

---

## 37. HeroBanner

**Responsibility:** Homepage hero section — headline, subheading, primary CTA, background image or theme-specific treatment.

**Usage locations:** HomePage only.

### Props

```typescript
interface HeroBannerProps {
  headline: string;
  subheadline?: string;
  ctaLabel: string;
  ctaHref: string;
  backgroundImageUrl?: string;
  backgroundImageAlt?: string;
}
```

**Data ownership:** Content from app config or CMS (not from product API). CTA links to CatalogPage.

**Events:** CTA click navigates to `/catalog`.

### Visual Variants (Presentation Variants)

HeroBanner has distinct visual presentations per theme — these are structural enough to warrant named presentation variants, though they share the same props contract.

| Theme | Background | Headline font | CTA |
|-------|-----------|--------------|-----|
| Premium | Warm off-white `#FAFAF8`; large product image | Playfair Display, elegant | Graphite primary button |
| Gaming | Dark atmospheric `#0A0A0F`; gradient overlay or image | Rajdhani uppercase bold | Purple gradient CTA (#7C3AED → #3B0764) |
| Professional | Light neutral `#F9FAFB`; product image | Inter bold | Blue primary button |

### Key Tokens

`--color-bg-page`, `--color-text-heading`, `--color-text-primary`, `--size-heading-xl`, `--size-body-lg`, `--hero-min-height-desktop`, `--hero-min-height-mobile`, `--layout-gutter-desktop`, `--layout-gutter-mobile`

### Responsive Behavior

| Viewport | Min height | Layout |
|----------|-----------|--------|
| Mobile | `--hero-min-height-mobile` (320px) | Stacked: image above text |
| Tablet | Auto (content-driven) | Side-by-side or stacked |
| Desktop | `--hero-min-height-desktop` (Premium: 520px; Gaming: 580px; Professional: 420px) | Side-by-side |

### Accessibility

- `<section aria-labelledby="hero-heading">`.
- Heading `<h1>` — only H1 on HomePage.
- Background image (if CSS `background-image`): `role="img"` on container with `aria-label`.
- CTA button: sufficiently descriptive label (e.g., "Shop Gaming PCs" not just "Shop Now").

### Implementation Constraints

The gaming hero may require a CSS gradient overlay over a background image. This is implementation-stage detail.

---

## 38. CategoryGrid

**Responsibility:** Homepage grid of product category tiles — image, label, link to filtered catalog.

**Usage locations:** HomePage only.

### Props

```typescript
interface CategoryGridProps {
  categories: Array<{
    id: string;
    name: string;
    slug: string;
    imageUrl?: string;
    imageAlt?: string;
  }>;
  loading?: boolean;
}
```

**Data ownership:** Categories from API (`/api/categories`) or static config. No product filtering here.

### Key Tokens

`--color-bg-card`, `--shadow-card`, `--shadow-card-hover`, `--radius-card`, `--color-text-heading`, `--size-heading-sm`

### Responsive Behavior

| Viewport | Columns |
|----------|---------|
| Mobile | 2 columns |
| Tablet | 3 columns |
| Desktop | 4–6 columns (design spec; confirm column count per theme) |

### Accessibility

Each tile: `<a>` with descriptive text. Category image: `alt` from `category.imageAlt`. Missing image: category name as alt text. `<ul>` / `<li>` structure.

---

## 39. FeaturedProducts

**Responsibility:** Homepage featured product row — displays N products (D1: 6 products on all themes).

**Usage locations:** HomePage only.

### Props

```typescript
interface FeaturedProductsProps {
  products: ProductCardProps['product'][];
  title?: string;               // default: "Featured Products"
  loading?: boolean;
}
```

**Data ownership:** Products from `/api/products?featured=true&limit=6`.

### Key Tokens

Same as ProductGrid and ProductCard. Section heading: `--size-heading-lg`, `--color-text-heading`.

### Responsive Behavior

Uses ProductGrid. Desktop: 3 columns (baseline). Gaming may show 4 columns on CatalogPage but FeaturedProducts section uses standard 3-column grid.

### Implementation Constraints

Design decision D1: **6 featured products on all homepage themes** (approved 2026-12-02). Do not implement theme-specific product counts.

---

## 40. PurchaseSection

**Responsibility:** ProductPage purchase area — price, availability, quantity selector, add-to-cart CTA.

**Usage locations:** ProductPage only.

### Props

```typescript
interface PurchaseSectionProps {
  product: {
    id: string;
    name: string;
    price: number;
    salePrice?: number;
    stockStatus: 'in_stock' | 'out_of_stock' | 'discontinued';
    stockCount?: number;
  };
  onAddToCart: (productId: string, quantity: number) => void;
  loading?: boolean;
}
```

**Data ownership:** `product` from ProductPage API data. Quantity state internal to PurchaseSection.

**Events:** `onAddToCart` with product ID and quantity.

### Composed Components

ProductPrice, AvailabilityIndicator, QuantitySelector, Button (CTA).

### Responsive Behavior

| Viewport | Behavior |
|----------|---------|
| Mobile | Fixed sticky bottom bar (MobileStickyPurchaseCTA — deferred from initial implementation) |
| Tablet/Desktop | Inline in product layout |

**MobileStickyPurchaseCTA** is deferred from the initial implementation scope (responsive-design.md). The base implementation shows PurchaseSection inline.

### Accessibility

- Section: `aria-labelledby` pointing to price/product name heading.
- CTA button: `aria-label="Add {product.name} to cart"`.
- Loading: `aria-busy="true"` on section.
- Out-of-stock: CTA `aria-disabled="true"`.

---

## 41. EmptyState

**Responsibility:** No results display — CatalogPage when search/filter returns no products.

**Usage locations:** CatalogPage (replaces ProductGrid when results are empty).

### Props

```typescript
interface EmptyStateProps {
  title?: string;               // default: "No products found"
  message?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  icon?: ReactNode;
}
```

**Data ownership:** Stateless — props from parent (CatalogPage).

### Key Tokens

`--color-text-primary`, `--color-text-secondary`, `--size-heading-md`, `--size-body-base`

### Accessibility

`aria-live="polite"` region — announced when dynamically replacing product grid.

---

## 42. ErrorState

**Responsibility:** Generic error display — API failure, network error, unexpected exceptions.

**Usage locations:** Any page section experiencing an API or network failure.

### Props

```typescript
interface ErrorStateProps {
  title?: string;               // default: "Something went wrong"
  message?: string;
  retry?: () => void;
  error?: Error;                // used for development display only
}
```

**Data ownership:** Stateless — error from parent error boundary or catch block.

### Key Tokens

`--color-status-error-fg`, `--color-status-error-bg`, `--color-text-primary`, `--size-heading-md`

### Accessibility

`role="alert"` for immediate announcement. If inline (not full-page), `aria-live="assertive"`.

---

## 43. NotFoundContent

**Responsibility:** 404 page content — headline, message, return to homepage link.

**Usage locations:** NotFoundPage only.

### Props

```typescript
interface NotFoundContentProps {
  title?: string;               // default: "Page Not Found"
  message?: string;
  homeHref?: string;            // default: "/"
}
```

**Data ownership:** Stateless.

### Key Tokens

`--color-text-heading`, `--color-text-secondary`, `--size-heading-xl`, `--size-body-lg`

### Theme-Specific Presentation

Each theme has a distinct 404 visual treatment per approved designs:
- Premium: clean typographic treatment, restrained.
- Gaming: atmospheric dark with accent elements.
- Professional: standard corporate 404 layout.

Consult `structure/design/pages/not-found.md` and normalized guidance files for per-theme detail.

### Accessibility

- `<main>` with `<h1>` for the 404 headline.
- Return link clearly descriptive: "Return to homepage" not "click here".