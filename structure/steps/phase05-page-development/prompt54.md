# Step 54 — HomePage Implementation

**Phase:** 5 (Page Development)  
**Step:** 54  
**Execution profile:** STANDARD  
**Date:** 2026-12-09

---

## Objective

Implement the `HomePage` — the first full page of Phase 5, replacing the development stub with a real data-connected implementation that composes:

- `HeroBanner` with theme-specific copy (read from `themeStore`)
- `CategoryGrid` from `useProductTypes()` data
- `FeaturedProducts` from `useProducts({ limit: 6, sortBy: 'createdAt', sortDir: 'desc' })`
- `ErrorState` on products fetch failure

Also:
- Add `addItem(productId: string)` action to `cartStore` stub so the CartBadge updates on "Add to Cart"
- Update heading assertions in `routing.test.tsx`, `App.smoke.test.tsx`, and `e2e/routing.spec.ts` (all previously checked for `'PCShop'` h1 on `/`)

---

## Scope

### New files
- `frontend/src/pages/HomePage.tsx` (replace stub)
- `frontend/src/test/HomePage.test.tsx`

### Modified files
- `frontend/src/store/cartStore.ts` — add `addItem` action
- `frontend/src/test/routing.test.tsx` — heading assertion `'PCShop'` → `'Build Your Perfect PC'`
- `frontend/src/test/App.smoke.test.tsx` — same heading assertion update
- `frontend/e2e/routing.spec.ts` — heading assertions for `'/'` and `back/forward` test

---

## Design References

Page spec: `structure/design/pages/home.md`  
Theme guidance: `structure/design/stitch/homepage/{theme}/approved-design-guidance.md`

### Theme-specific hero config

| Theme | Headline | CTA | Secondary CTA |
|-------|----------|-----|---------------|
| professional | "Build Your Perfect PC" | "Shop Now" | "Browse All Products" |
| gaming | "DOMINATE YOUR BUILD" | "SHOP LAPTOPS" | — |
| premium | "Crafted for Performance" | "Shop Laptops" | — |

### Category section heading

| Theme | Heading |
|-------|---------|
| professional | "Shop by Category" |
| premium | "Explore by Category" |
| gaming | "SHOP BY CATEGORY" |

### Featured products heading

| Theme | Heading |
|-------|---------|
| professional | "Featured Products" |
| premium | "Featured Products" |
| gaming | "FEATURED HARDWARE" |

---

## Data Mapping

**ProductType → CategoryItem:**
```ts
{ id: pt.id, name: pt.name, slug: pt.slug }
```

**Product → ProductCardData:**
```ts
{
  id: p.id,
  name: p.name,
  slug: p.slug,
  price: p.price,           // string from API, accepted by ProductCardData
  imageUrl: p.imageUrls[0],
  imageAlt: p.name,
  categoryName: productTypes.find(pt => pt.id === p.productTypeId)?.name ?? '',
  stockStatus: !p.isActive ? 'discontinued' : p.stock > 0 ? 'in_stock' : 'out_of_stock',
  stockCount: p.stock,
}
```

---

## Deviations from spec

None anticipated. The spec allows for 50/50 layout in HeroBanner (already implemented that way in Step 53).

---

## Tests

### Unit tests (HomePage.test.tsx)
- renders `<main id="main-content">`
- renders professional hero heading by default
- renders gaming hero heading when theme=gaming
- renders premium hero heading when theme=premium
- CategoryGrid is in the document
- FeaturedProducts is in the document when products loaded
- loading skeletons visible when types loading
- loading skeletons visible when products loading
- ErrorState visible on products error
- category tiles link to /catalog?productTypeId=
- product stock mapping: in_stock, out_of_stock, discontinued

### Updated tests
- `routing.test.tsx`: `'PCShop'` → `/build your perfect pc/i`
- `App.smoke.test.tsx`: `'PCShop'` → `/build your perfect pc/i`
- `e2e/routing.spec.ts`: two assertions updated

---

## Validation

```
npx tsc --noEmit
npm test
npm run build
npm run test:e2e  (requires running dev server)
```