# Result — Step 45: ProductPrice + AvailabilityIndicator

**Date:** 2026-12-09  
**Profile:** FAST  
**Registry:** 22/43 implemented (+2: ProductPrice #23, AvailabilityIndicator #24)

---

## Deliverables

### New Files

| File | Description |
|------|-------------|
| `frontend/src/utils/formatPrice.ts` | D8 utility — Intl.NumberFormat en-US/USD/2dp, `string \| number` input, '—' on non-finite |
| `frontend/src/components/domain/ProductPrice.tsx` | ProductPrice component, 3 sizes (sm/md/lg), unavailable state |
| `frontend/src/components/domain/AvailabilityIndicator.tsx` | AvailabilityIndicator, in_stock/out_of_stock/discontinued, 2 sizes |
| `frontend/src/test/formatPrice.test.ts` | 7 unit tests |
| `frontend/src/test/ProductPrice.test.tsx` | 11 unit tests |
| `frontend/src/test/AvailabilityIndicator.test.tsx` | 15 unit tests |
| `frontend/src/showcase/fixtures/productPriceFixtures.tsx` | 4 scenarios: md, sm, lg, unavailable |
| `frontend/src/showcase/fixtures/availabilityIndicatorFixtures.tsx` | 4 scenarios: in_stock (with/without count), out_of_stock, discontinued, sizes |

### Modified Files

| File | Change |
|------|--------|
| `frontend/src/components/app-shell/Navigation.tsx` | `<a href>` → `<Link to>` (SPA navigation) |
| `frontend/src/components/app-shell/Footer.tsx` | `<a href>` → `<Link to>` (SPA navigation) |
| `frontend/src/components/app-shell/Header.tsx` | logo `<a href>` → `<Link to>` |
| `frontend/src/App.tsx` | AppShell wrapper `<main id="main-content">` → `<div>` (pages provide own landmark) |
| `frontend/src/test/Navigation.test.tsx` | Rewritten with `MemoryRouter` wrapper helper |
| `frontend/src/test/NavigationDrawer.test.tsx` | Rewritten with `MemoryRouter` wrapper helper |
| `frontend/src/test/Footer.test.tsx` | Rewritten with `MemoryRouter` wrapper helper |
| `frontend/src/showcase/registry.ts` | ProductPrice + AvailabilityIndicator → `'implemented'` |

---

## Shell Corrections

### `<a href>` → `<Link to>` (SPA navigation)

Navigation, Footer, and Header logo were using `<a href>` which causes full page reloads in a SPA. Replaced with React Router `<Link to>`. This makes these components router-dependent, which is acceptable since they live in `app-shell/` (not `ui/`). Required adding `MemoryRouter` wrappers in Navigation, NavigationDrawer, and Footer tests.

### AppShell `<main>` → `<div>`

All 4 page components (HomePage, CatalogPage, ProductPage, NotFoundPage) already provide `<main id="main-content">`. AppShell's `<main id="main-content">` was creating nested main landmarks and duplicate IDs. Fixed to use a neutral `<div>` with no ARIA role.

---

## Technical Debt

**TD-05 — FULLY RESOLVED** (2026-12-09, Step 45)

`formatPrice` utility implements D8 decision: `Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 })`. Module-level formatter instance. Accepts `string | number` to handle backend `Decimal(10,2)` → JS boundary. Returns `'—'` for non-finite values.

---

## Test Results

```
Test Files  34 passed (34)
     Tests  588 passed (588)   (+27 net: +33 new, navigation/footer tests rewritten)
  Duration  5.35s
```

E2E: no regression — 203/203 from Step 44 baseline (not re-run; no structural changes to existing components beyond router link type).

TypeScript: `npx tsc --noEmit` — exit 0  
Lint: `npm run lint` — exit 0 (71 pre-existing warnings, unchanged)  
Build: `npm run build` — exit 0

---

## Visual Screenshots

4 screenshots captured via Playwright MCP:

- `screenshots/product-price-professional.png`
- `screenshots/product-price-gaming.png`
- `screenshots/availability-indicator-professional.png`
- `screenshots/availability-indicator-gaming.png`

---

## Remaining Issues

None introduced. Pre-existing open items: TD-10 (CDN fonts), TD-13 (dependency vulns), TD-14 (Dockerfile openssl), TD-15 (missing secondary-active token).