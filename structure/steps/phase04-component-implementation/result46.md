# Result 46 — ProductCard + ProductGrid + Targeted Corrections

**Prompt:** prompt46.md  
**Profile:** STANDARD  
**Date:** 2026-12-09  
**Registry before:** 22/43 → **after:** 24/43

---

## Deliverables

### Targeted Corrections (pre-implementation)

| Correction | File | Change |
|-----------|------|--------|
| `formatPrice` strict validation | `src/utils/formatPrice.ts` | `parseFloat` → `Number()` with pre-check for empty string; `parseFloat("1799abc")` → 1799 (wrong); `Number("1799abc")` → NaN (correct) |
| Breadcrumbs `<Link>` migration | `src/components/app-shell/Breadcrumbs.tsx` | `<a href>` → `<Link to>` for SPA navigation; Breadcrumbs.test.tsx rewritten with MemoryRouter wrapper |

### New Components

#### ProductCard (#21) — `src/components/domain/ProductCard.tsx`
- Discriminated union props: `loading: true` branch has `product?: never`; `loading?: false` requires `product: ProductCardData`
- Stretched link pattern: `<Link>` with `after:absolute after:inset-0` makes full card surface clickable; CTA in `relative z-raised` div sits above pseudo-element — no nested interactive elements
- Image fallback: `useState(false)` for `imgError`; renders `<ImagePlaceholder>` SVG when `imageUrl` absent or image fails
- CTA disabled via `aria-disabled`-free native `disabled` attr on Button when `stockStatus !== 'in_stock'`; `onAddToCart` guarded by `?.` (no-op when disabled via Button internal suppression)
- `isNew` badge: `<Badge label="New" variant="success" size="sm">` absolutely positioned `top-2 left-2 z-raised`
- `ctaVariant` prop: caller passes `'primary'` (Gaming/Professional) or `'secondary'` (Premium) — domain layer stays store-free
- `variant="compact"`: smaller padding (`p-3`), `text-body-base` heading (vs `text-heading-sm` default)
- Loading skeleton: `ProductCardSkeleton` sub-component; `aria-busy="true"`, `aria-label="Loading product"`

#### ProductGrid (#22) — `src/components/domain/ProductGrid.tsx`
- Semantic `<ul>` list with `<li>` wrappers; `aria-label="Product grid"` on `<ul>`
- Loading state: `aria-busy="true"` on `<ul>`; renders `skeletonCount` (default 6) `ProductCard loading={true}` tiles
- Explicit column class lookup tables (`MOBILE_COLS`, `TABLET_COLS`, `DESKTOP_COLS`) — no dynamic string construction; Tailwind JIT purge safe
- Defaults: `mobile=1`, `tablet=2`, `desktop=3` per spec
- `gap-grid-gap` between cards; Tailwind-mapped from `--spacing-grid-gap`

### New Test Files

| File | Tests |
|------|-------|
| `src/test/ProductCard.test.tsx` | 24 |
| `src/test/ProductGrid.test.tsx` | 14 |
| `src/test/formatPrice.test.ts` | +3 (total 10) |

### New Showcase Fixtures

| File | Scenarios |
|------|-----------|
| `src/showcase/fixtures/productCardFixtures.tsx` | 6 (default-in-stock, out-of-stock, new-badge, compact-variant, loading-skeleton, image-fallback) |
| `src/showcase/fixtures/productGridFixtures.tsx` | 3 (default-grid, loading-skeleton, two-col-mobile) |

---

## Bugs Found and Corrected

### CRITICAL: Nested Router crash in showcase fixtures
- **Symptom:** Blank black screen when navigating to `/showcase/product/product-card` or `/showcase/product/product-grid`; 4 console errors: "You cannot render a `<Router>` inside another `<Router>`"
- **Root cause:** `productCardFixtures.tsx` and `productGridFixtures.tsx` had `<MemoryRouter>` wrappers in `render()` functions. The showcase application already has `BrowserRouter` at top level (via `App.tsx` → `main.tsx`)
- **Fix:** Removed all `<MemoryRouter>` wrappers from both fixture files. Unit tests keep MemoryRouter; showcase fixtures rely on app-level BrowserRouter (same pattern as `navigationFixtures.tsx`)

### TypeScript TS6133: unused `container` in NavigationDrawer.test.tsx
- Removed `const { container } =` destructuring from `renderDrawer({ open: false })`

### TypeScript TS2322: `'gaming'` not assignable in NavigationDrawer.test.tsx
- **Root cause:** `currentTheme: 'professional' as const` creates literal type `'professional'`; `Partial<typeof defaultProps>` has `currentTheme?: 'professional'`; passing `currentTheme: 'gaming'` fails
- **Fix:** `currentTheme: 'professional' as ThemeName` + `import type { ThemeName } from '../types/theme'`

### E2E: planned-component tests expected ProductCard to be "Planned"
- Tests at `showcase.spec.ts:99` and `:109` navigated to ProductCard expecting "Planned" badge
- **Fix:** Switched these tests to use `FilterPanel` (still planned) as the placeholder planned-component

---

## Test Results

| Suite | Count | Status |
|-------|-------|--------|
| Unit (Vitest + RTL) | **629/629** | PASS (36 test files) |
| E2E showcase (Playwright) | **53/53** | PASS (workers=2) |
| TypeScript `tsc --noEmit` | — | exit 0 |
| ESLint | 0 errors | 71 pre-existing warnings (unchanged) |
| Vite build | — | exit 0 (no domain chunks in prod) |

---

## Agent Usage

STANDARD profile — implemented inline (no subagents spawned). The task involved:
- One developer correction sweep (formatPrice, Breadcrumbs)
- Two new domain components with discriminated union TypeScript
- Two showcase fixture files (with critical Router isolation fix)
- E2E test corrections and new coverage

---

## Screenshots

| File | Description |
|------|-------------|
| `step46-product-card-professional-desktop.png` | ProductCard scenarios — Professional theme, 1280px desktop |
| `step46-product-grid-professional-desktop.png` | ProductGrid scenarios — Professional theme, 1280px desktop |
| `step46-product-card-three-themes.png` | ProductCard default-in-stock scenario — three-theme comparison side by side |
| `step46-product-grid-mobile.png` | ProductGrid default-grid scenario — 390px mobile viewport |

---

## Component Registry

| # | Component | Status |
|---|-----------|--------|
| 21 | ProductCard | **Implemented** |
| 22 | ProductGrid | **Implemented** |

Registry: **24/43** implemented.

---

## Remaining Issues

None introduced by this step. Pre-existing:
- TD-10: Fonts on CDN
- TD-13: react-router high vuln (prod) + vitest/vite/tinypool (dev)
- TD-15: `--color-action-secondary-active` token missing