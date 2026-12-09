# Prompt 53 — Step 53: HeroBanner, CategoryGrid, FeaturedProducts, PurchaseSection

**Phase:** 4 — Component Implementation  
**Step:** 53  
**Profile:** FULL (Phase 4 closure — final 4 components)  
**Date:** 2026-12-09  

---

## Objective

Implement the final 4 Page Sections components to complete the 43-component catalog:

- **HeroBanner** (#37) — homepage hero section
- **CategoryGrid** (#38) — homepage category tiles
- **FeaturedProducts** (#39) — homepage featured product row
- **PurchaseSection** (#40) — product page purchase area

After this step: registry 43/43, Phase 4 complete.

---

## Specifications

- `structure/design/components/page-sections.md` §37–40
- `structure/design/pages/home.md` §5–7
- `structure/design/pages/product.md` §PurchaseSection context
- `structure/design/stitch/homepage/{gaming,premium,professional}/approved-design-guidance.md`
- `structure/design/tokens/semantic-tokens.md`
- `frontend/src/themes/component-tokens.css` (existing tokens; add hero tokens)

---

## New Component Tokens Required

Add to `frontend/src/themes/component-tokens.css`:

```css
/* ── HeroBanner background ───────────────────────────── */
:root,
[data-theme="professional"] {
  --color-hero-bg:     #EFF6FF;
  --color-hero-bg-end: #EFF6FF;
}
[data-theme="premium"] {
  --color-hero-bg:     #FAFAF8;
  --color-hero-bg-end: #FAFAF8;
}
[data-theme="gaming"] {
  --color-hero-bg:     #0A0A0F;
  --color-hero-bg-end: #12101F;
}
```

Add to `frontend/tailwind.config.ts` colors:
```ts
'hero-bg':     'var(--color-hero-bg)',
'hero-bg-end': 'var(--color-hero-bg-end)',
```

---

## Component Specifications

### HeroBanner (#37)

```tsx
interface HeroBannerProps {
  headline: string;
  subheadline?: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryCta?: { label: string; href: string };
  backgroundImageUrl?: string;
  backgroundImageAlt?: string;
}
```

- `<section aria-labelledby="hero-heading">`
- `<h1 id="hero-heading">` — only H1 on HomePage
- Background: `bg-gradient-to-br from-hero-bg to-hero-bg-end` (token-driven per theme)
- Min-height: `min-h-[var(--hero-min-height-mobile)]` mobile, `md:min-h-[var(--hero-min-height-desktop)]` desktop
- Layout: `flex-col` mobile → `md:flex-row` desktop (text left, image right)
- Primary CTA: `<Link>` with `btn-primary` marker class + primary action token classes
- Secondary CTA: outline-style `<Link>` (optional — used by Professional theme)
- Image: `<img>` when `backgroundImageUrl` provided; alt from `backgroundImageAlt`

### CategoryGrid (#38)

```tsx
interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  imageUrl?: string;
  imageAlt?: string;
}

interface CategoryGridProps {
  categories: CategoryItem[];
  loading?: boolean;
  title?: string;  // default: "Shop by Category"
}
```

- `<section aria-labelledby="category-heading">`
- `<ul>/<li>` structure; 2-col mobile, 3-col tablet, 4-col desktop
- Each tile: `<Link to="/catalog?productTypeId={id}">` wrapping card
- Image with fallback placeholder; "Browse →" affordance in `text-text-secondary`
- Loading: 4 skeleton tiles in `<div aria-busy="true">`
- Section title uses `font-display font-heading text-heading-lg`

### FeaturedProducts (#39)

```tsx
interface FeaturedProductsProps {
  products: ProductCardData[];
  title?: string;  // default: "Featured Products"
  loading?: boolean;
  onAddToCart?: (productId: string) => void;
  ctaVariant?: 'primary' | 'secondary';
}
```

- Composes `ProductGrid`
- Returns `null` when empty and not loading
- `<section aria-labelledby="featured-products-heading">`
- `<h2>` heading with `font-display font-heading text-heading-lg`

### PurchaseSection (#40)

```tsx
interface PurchaseSectionProps {
  product: {
    id: string;
    name: string;
    price: number;
    stockStatus: 'in_stock' | 'out_of_stock' | 'discontinued';
    stockCount?: number;
  };
  onAddToCart: (productId: string, quantity: number) => void;
  loading?: boolean;
}
```

- Composes: ProductPrice, AvailabilityIndicator, QuantitySelector, Button
- Internal `quantity` state (useState, default 1)
- Loading: `<div aria-busy="true">` with Skeleton rows
- `in_stock`: QuantitySelector + enabled Button "Add to Cart"
- `out_of_stock` / `discontinued`: no QuantitySelector, Button disabled with status label
- Button: `variant="primary" size="lg" className="w-full"`, `aria-label="Add {product.name} to cart"`
- Section: `aria-label="Purchase {product.name}"`

---

## Showcase Fixtures

- `heroBannerFixtures.tsx` — 3 scenarios: default (text-only), with-image, professional-secondary-cta
- `categoryGridFixtures.tsx` — 3 scenarios: default (4 categories), loading, no-images
- `featuredProductsFixtures.tsx` — 3 scenarios: default (6 products), loading, three-products
- `purchaseSectionFixtures.tsx` — 4 scenarios: in-stock, out-of-stock, discontinued, loading

Do NOT wrap showcase fixtures in MemoryRouter — app-level BrowserRouter already in place.

---

## Registry Update

Change all 4 entries from `status: 'planned'` → `status: 'implemented'` and add scenario imports.

---

## E2E Updates

Replace the "planned components" test block (lines ~96–113) — HeroBanner will be implemented.
Add new sections for HeroBanner, CategoryGrid, FeaturedProducts, PurchaseSection.

---

## Unit Tests

New files in `frontend/src/test/`:

- `HeroBanner.test.tsx` — ~12 tests (uses MemoryRouter)
- `CategoryGrid.test.tsx` — ~12 tests (uses MemoryRouter)
- `FeaturedProducts.test.tsx` — ~10 tests (uses MemoryRouter)
- `PurchaseSection.test.tsx` — ~15 tests (no Router needed)

---

## Validation — FULL Profile

```bash
cd frontend && npx tsc --noEmit
cd frontend && npm run lint
cd frontend && npm test
cd frontend && npm run build
cd structure/design/tokens/validation && python3 token_resolver.py
cd structure/design/tokens/validation && python3 validate_contrast.py
cd structure/design/tokens/validation && python3 test_validation.py
cd frontend && npm run test:e2e
```

---

## Deviations Anticipated

- Professional hero 45/55 column split: implemented as 50/50 (`flex-1` both columns). Visual difference is minor; avoids inline styles.
- Gaming hero gradient `#0A0A0F→#12101F`: implemented via `--color-hero-bg` / `--color-hero-bg-end` tokens with Tailwind `bg-gradient-to-br`. Gradient is subtle.
- CategoryGrid `font-display` heading in gaming will NOT apply `text-transform: uppercase` via CSS — caller must pass uppercase text for gaming to match spec. This avoids a global CSS rule with side effects on other components.
