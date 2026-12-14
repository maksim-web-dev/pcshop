# PCShop — Testing

---

## Test Suites

| Suite | Tool | Count | Command |
|---|---|---|---|
| Backend integration | Vitest 2 | 27/27 | `cd backend && npm test` |
| Frontend unit | Vitest 2.1.9 + RTL | 1048/1048 (60 files) | `cd frontend && npm test` |
| Frontend E2E (functional) | Playwright 1.65.2 | 347/347 | `cd frontend && npm run test:e2e` |
| Visual regression comparison | Playwright 1.65.2 | 36/36 | `cd frontend && npm run test:visual:compare` |
| Token resolver | Python 3 | exit 0 | `python3 structure/design/tokens/validation/token_resolver.py` |
| Contrast validator | Python 3 | 67 PASS, 0 FAIL | `python3 structure/design/tokens/validation/validate_contrast.py` |
| CSS token validator | Python 3 | PASS | `python3 structure/design/tokens/validation/validate_css_tokens.py` |

---

## Backend Integration Tests

**Location:** `backend/tests/`  
**Files:** `products.test.ts`, `categories.test.ts`, `productTypes.test.ts`  
**Runner:** Vitest 2 with `singleFork: true`

Tests build a real Fastify instance and use `app.inject()` against a test database. No mocks — all tests hit real Prisma/PostgreSQL.

**Key coverage:**
- Paginated product list with all query parameters
- Category detail with `parameters[]` array
- Product detail with `parameters[]` array
- N+1 guard: 6 Prisma query events for any page size (1, 12, 50)
- Error cases: invalid UUIDs, missing resources

**Setup:** `tests/helpers/setup.ts` calls `register.clear()` before each `buildServer()` to prevent `fastify-metrics` registry conflicts across test files.

```bash
cd backend && npm test
# 27 tests pass across 3 files simultaneously
```

---

## Frontend Unit Tests

**Location:** `frontend/src/test/`  
**Runner:** Vitest 2.1.9 + React Testing Library + jsdom

60 test files covering:
- All 44 UI and domain components
- All 4 pages
- Utility functions (formatPrice, isValidUuid, normalizeProductFilters, mapProductToCard, catalogUrl)
- Zustand stores (cartStore, themeStore)
- TanStack Query hooks

**Key patterns:**
- Components tested with `render()` + `screen.*` assertions
- Stores tested in isolation (reset before each test)
- Hooks tested with `renderHook()` + `QueryClientWrapper`
- Accessibility tested via `getByRole()` throughout

```bash
cd frontend && npm test
# 1048 tests pass in 60 files
```

---

## Frontend E2E Tests

**Location:** `frontend/e2e/`  
**Runner:** Playwright 1.65.2 (Firefox, headless)  
**Files:**

| File | Coverage |
|---|---|
| `app.smoke.spec.ts` | App renders, theme attribute, default theme fallback |
| `api-inspector.spec.ts` | Live API contract verification |
| `catalog.spec.ts` | Filter, sort, pagination, FilterDrawer, URL state, theme switch |
| `primitives.spec.ts` | CSS primitive token values in browser |
| `product.spec.ts` | Product detail, related products, cart add/limit |
| `routing.spec.ts` | Route transitions, 404 handling |
| `showcase.spec.ts` | Component showcase page coverage |
| `theme-management.spec.ts` | Theme switch without reload, storage fallback, keyboard navigation |
| `tokens.spec.ts` | Semantic token CSS values, component tokens, reduced-motion |

Total: 347 tests across 9 spec files. No `cart.spec.ts` file — cart E2E behavior is covered within `product.spec.ts`.

**E2E helpers** (`e2e/helpers.ts`):
- `initTheme(theme)` — sets localStorage + reloads (precondition setup)
- `switchTheme(theme)` — uses Header ThemeSwitcher (SPA behaviour)
- `waitForProducts()` — waits for product cards to render
- `countRequestsDuring(fn)` — rAF-flushed request counter for no-refetch assertions

```bash
# Requires running dev server
cd frontend && npm run dev &
cd frontend && npm run test:e2e
# 347 tests pass
```

---

## Visual Regression

### Infrastructure

Three Playwright configurations:

| Config | Purpose | Snapshot dir |
|---|---|---|
| `playwright.visual.capture.config.ts` | Capture new candidates | `e2e/visual/__candidates__/` |
| `playwright.visual.config.ts` | Compare against baselines | `e2e/visual/__baselines__/` |
| `playwright.config.ts` | Functional E2E (excludes visual) | — |

### Test Matrix

36 tests = 3 themes × 4 pages × 3 viewports.

| Dimension | Values |
|---|---|
| Themes | professional, premium, gaming |
| Pages | home (`/`), catalog (`/catalog?productTypeId=…`), product (`/product/:id`), not-found (`/non-existent-page`) |
| Viewports | 1440×900, 768×1024, 390×844 |

### How Screenshots Are Taken

Each test (`e2e/visual/visual.spec.ts`):
1. Intercepts `placehold.co` images → deterministic SVG placeholders (removes network variance)
2. Sets viewport and theme via `localStorage` before navigation (prevents FOIC)
3. Disables CSS transitions and animations (`prefers-reduced-motion` polyfill)
4. Waits for `document.fonts.ready`
5. Waits for page-specific content (buttons, headings, `networkidle` for product page)
6. Scrolls to top
7. Takes full-page screenshot

### Reproducibility

Two capture runs confirmed `36/36 IDENTICAL` (0 pixel diff) using `compare_runs.py` PIL comparison.

**Known non-determinism sources:**
- Google Fonts CDN (TD-10) — screenshots may vary if CDN rendering changes
- placehold.co — mitigated by SVG interception

### Baseline Approval Workflow

1. `npm run test:visual:capture` — generates candidates in `__candidates__/`
2. `npm run test:visual:reproducibility` — runs two capture passes and compares pixel-by-pixel
3. Human reviews candidates visually
4. Human approves: copies `__candidates__/` → `__baselines__/`
5. `npm run test:visual:compare` — passes against approved baselines (fails on any diff > 100 pixels)

**Approved baselines:** 36 PNG files in `frontend/e2e/visual/__baselines__/` (approved 2026-12-14).  
**Manifest:** `frontend/e2e/visual/visual-review-manifest.json` — machine-readable index of all 36 entries.

```bash
cd frontend && npm run test:visual:compare
# 36 passed (51.2s)
```

### Visual Review Findings (Phase 6)

| Finding | Decision |
|---|---|
| D-01: Catalog shows "No filters available" | Correct behavior — capture URL has no `categoryId`; filters require it |
| D-02: Catalog 2-column mobile (professional/gaming) | Pre-existing, compliant with responsive-design.md §4 |
| 3 IMPL_VERIFY overlay pairs | N/A — HeroBanner uses side-by-side layout, no text-over-image |

---

## Token Validators

**Location:** `structure/design/tokens/validation/`

### token_resolver.py

Resolves the full token chain (primitive → semantic → component) across all three themes. Validates that mandatory contrast pairs reference tokens that exist and match the stored hex values.

```
Result: PASS — no fatal token errors detected.
Total issues: 0 | Fatal: 0 | Warnings: 0
```

### validate_contrast.py

Checks WCAG contrast ratios for 87 colour pairs across all themes. Mandatory pairs are evaluated from resolved token values (not stored hex).

```
PASS: 67 | FAIL: 0 | TOKEN_ERROR: 0 | ADVISORY_FAIL: 13 | IMPL_VERIFY: 7
EXIT 0: No mandatory solid-color failures.
```

`ADVISORY_FAIL` pairs are documented non-mandatory restrictions. `IMPL_VERIFY` pairs require browser rendering — all 7 were resolved (4 PASS by browser evidence, 3 N/A).

### validate_css_tokens.py

Parses the 5 CSS token files and verifies structural consistency: primitive count, semantic count per theme, component token count.

```
Result: PASS — no fatal errors
component-tokens: 62 tokens
```

---

## Accessibility

Verified via Playwright browser in Phase 6:

- Skip link (`#main-content`) present on all pages
- Semantic landmarks: `<header>`, `<main>`, `<nav>`, `<footer>`
- FilterDrawer: `aria-modal`, `#root inert`, focus trap (3-element cycle), Escape dismiss, focus restore to trigger button
- `prefers-reduced-motion` — transitions suppressed to `0.01ms !important`
- Primary CTA touch targets ≥ 44px on all pages
- Product type filter pills ≥ 24px (WCAG 2.5.8 minimum met; 44px advisory only)
- No horizontal overflow at 390px, 768px, or 1440px