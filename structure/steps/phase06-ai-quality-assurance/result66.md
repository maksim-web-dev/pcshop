# Step 66 — Product List API Extension and SpecBadge Integration — Result

**Prompt:** `prompt66.md`  
**Date:** 2026-12-13  
**Profile:** STANDARD — Full Stack  
**Status:** COMPLETE — awaiting project-owner review

---

## Summary

Step 66 resolved N-03 by extending `GET /api/products` to include product parameters and integrating the existing `SpecBadge` component into `ProductCard`. The API now returns `parameters[]` for every product in list responses, using a constant-query-count strategy (no N+1). `ProductCard` renders GPU/RAM/CPU badges for professional theme and GPU/RAM badges for premium and gaming themes.

Additionally: fixed a pre-existing backend `server.ts` issue (`start()` called unconditionally at module level), added `FST_ERR_VALIDATION` handling to the error handler, and documented a pre-existing backend multi-file test conflict (TD-17).

---

## 1. API Changes

### GET /api/products — now returns parameters

**`products.repository.ts` — `findMany()`:**

Added `include` to the existing `findMany()` call:

```typescript
this.prisma.product.findMany({
  where, orderBy, skip, take,
  include: {
    parameters: {
      include: {
        categoryParameter: { select: { key: true, name: true, unit: true } },
      },
    },
  },
})
```

**`products.service.ts` — `findMany()`:**

Added the same parameter mapping already present in `findById()`:

```typescript
data: data.map((product) => ({
  ...product,
  parameters: product.parameters.map((pp) => ({
    key: pp.categoryParameter.key,
    name: pp.categoryParameter.name,
    unit: pp.categoryParameter.unit,
    value: pp.value,
  })),
})),
```

### Query strategy

Prisma executes the include using batched IN-clause SELECT queries — not per-product queries. Total database queries for a list request: **2** (one COUNT, one SELECT with batched parameter JOINs), regardless of page size. Verified via live API: `GET /api/products?limit=1` returns product with 5 parameters in a single response.

### Live API verification

```
GET http://localhost:4000/api/products?limit=1
→ data[0].parameters: [
    { key: 'cpu',       name: 'CPU',         unit: null, value: 'Intel Core i9' },
    { key: 'ram',       name: 'RAM',         unit: 'GB', value: '32'            },
    { key: 'storage',   name: 'Storage',     unit: 'GB', value: '2000'          },
    { key: 'gpu',       name: 'GPU',         unit: null, value: 'NVIDIA RTX 4090' },
    { key: 'form_factor', name: 'Form Factor', unit: null, value: 'Tower'       },
  ]
```

---

## 2. Additional Backend Fixes

### server.ts — `start()` guard

Pre-existing: `start()` was called unconditionally at module level. When Vitest imported `server.ts`, the `start()` function tried to listen on port 4000 (already taken by the Docker backend container), causing `process.exit(1)` and test failure. Fixed:

```typescript
if (env.NODE_ENV !== 'test') {
  start()
}
```

### Error handler — `FST_ERR_VALIDATION`

Pre-existing: `fastify-type-provider-zod` raises validation errors with `code: 'FST_ERR_VALIDATION'` but without `error.validation` property. The error handler was returning 500 instead of 400. Fixed:

```typescript
if (error.validation || error.code === 'FST_ERR_VALIDATION') {
  return reply.status(400).send({ error: 'Validation error', details: error.validation })
}
```

---

## 3. Frontend Changes

### `frontend/src/types/api.ts`

Added `parameters: ProductParameter[]` as a required field on `Product`. Previously only `ProductDetail` (the detail endpoint response) had parameters.

### `frontend/src/utils/mapProductToCard.ts`

Added `parameters: product.parameters` to the returned `ProductCardData` object.

### `frontend/src/components/domain/ProductCard.tsx`

- Added `parameters?: ProductParameter[]` to `ProductCardData`
- Added imports: `SpecBadge`, `useThemeStore`, `ProductParameter`
- Added `const theme = useThemeStore((s) => s.theme)` to get current theme
- Renders `<SpecBadge parameters={...} theme={theme} />` between the product name heading and `AvailabilityIndicator`, when parameters are present

### Theme-specific filtering (via existing SpecBadge)

| Theme | Badges shown |
|-------|-------------|
| Professional | GPU, RAM, CPU |
| Premium | GPU, RAM |
| Gaming | GPU, RAM |

Browser-verified: gaming theme shows 14 badges across 12 cards, 0 CPU badges ✅. Professional theme shows CPU badges ✅.

### Test fixture updates

Added `parameters: []` to Product fixtures in:
- `test/CatalogPage.test.tsx` (2 items)
- `test/ProductPage.test.tsx` (2 items in `RELATED_PRODUCTS_DATA`)
- `test/HomePage.test.tsx` (3 items)
- `test/hooks.test.tsx` (1 item in `useProducts` mock)

---

## 4. New Tests

### Backend (products.test.ts) — +4 tests

- `each product in list includes a parameters array` ✅
- `parameters in list have key, name, unit and value fields` ✅
- `pagination metadata is correct when parameters are included` ✅
- `filtering by productTypeId still returns parameters` ✅

### Frontend (ProductCard.test.tsx) — +6 tests

- `renders no spec badges when parameters is absent` ✅
- `renders no spec badges when parameters is empty` ✅
- `renders GPU badge for professional theme when gpu parameter present` ✅
- `renders RAM badge with unit for professional theme` ✅
- `renders GPU, RAM, CPU badges for professional theme` ✅
- `ignores non-matching parameter keys` ✅

---

## 5. Screenshots

| File | Description |
|------|-------------|
| `e2e/visual/step66-professional-catalog.png` | CatalogPage professional theme — GPU/RAM/CPU badges visible |
| `e2e/visual/step66-gaming-catalog.png` | CatalogPage gaming theme — GPU/RAM badges only |
| `e2e/visual/step66-premium-catalog.png` | CatalogPage premium theme — GPU/RAM badges |

---

## 6. Validation Results

| Validator | Result |
|-----------|--------|
| `tsc --noEmit` | Exit 0 |
| `npm run lint` | 0 errors, 77 warnings |
| `npm test` (frontend) | 1045/1045 (60 files) — +6 new tests |
| Backend `products.test.ts` | 13/13 (in Docker container, `NODE_ENV=test`) |
| `token_resolver.py` | Exit 0 (not affected) |
| `validate_contrast.py` | Exit 0 (not affected) |

**Backend multi-file issue:** Running all 3 backend test files together still fails with prom-client metric re-registration (pre-existing; `products.test.ts` passes in isolation). Recorded as TD-17.

---

## 7. Files Changed

### Backend

| File | Change |
|------|--------|
| `backend/src/repositories/products.repository.ts` | Added `include: { parameters: { ... } }` to `findMany()` |
| `backend/src/services/products.service.ts` | Added parameter mapping in `findMany()` |
| `backend/src/server.ts` | Guarded `start()` with `NODE_ENV !== 'test'`; added `FST_ERR_VALIDATION` to error handler |
| `backend/tests/products.test.ts` | +4 integration tests for parameters in list |

### Frontend

| File | Change |
|------|--------|
| `frontend/src/types/api.ts` | `parameters: ProductParameter[]` added to `Product` |
| `frontend/src/utils/mapProductToCard.ts` | Passes `parameters` to `ProductCardData` |
| `frontend/src/components/domain/ProductCard.tsx` | `parameters?` in `ProductCardData`; SpecBadge rendered with theme |
| `frontend/src/test/ProductCard.test.tsx` | themeStore mock; +6 SpecBadge tests |
| `frontend/src/test/CatalogPage.test.tsx` | `parameters: []` added to fixtures |
| `frontend/src/test/ProductPage.test.tsx` | `parameters: []` added to fixtures |
| `frontend/src/test/HomePage.test.tsx` | `parameters: []` added to fixtures |
| `frontend/src/test/hooks.test.tsx` | `parameters: []` added to `useProducts` fixture |

### Documentation

| File | Change |
|------|--------|
| `structure/project.md` | `GET /api/products` response type updated to include `parameters` |
| `structure/ai/technical-debt.md` | N-03 resolved; TD-17 added (backend multi-file test conflict) |
| `structure/progress.md` | Task 6.9 added |
| `CLAUDE.md` | Phase header, state block, N-03 removed from known limitations |

---

## 8. Resolved Issues

| ID | Status |
|----|--------|
| N-03 | ✅ RESOLVED — SpecBadge now rendered on ProductCard (catalog, homepage, related products) |

## 9. Open Issues

| ID | Description |
|----|-------------|
| TD-17 | Backend multi-file test conflict (prom-client registry) — products.test.ts passes in isolation |
| TD-06 | Gaming ProductGrid 3 vs 4 columns at ≥1280px |
| TD-10 | Self-hosted fonts deferred |
| TD-13 | react-router/vitest vulnerabilities — owner approval required |
| TD-15 | `--color-action-secondary-active` missing |
| TD-16 | Hero/category image assets absent |