# PCShop — Claude Code Project Context

## Project Overview

PCShop is a computer hardware store (pet project). One React application with three interchangeable visual themes (`premium`, `gaming`, `professional`). All themes share identical business logic, API services, routing, and application state. Theme switching uses the `data-theme` attribute on `<html>`. Theme differences are implemented CSS-first via semantic tokens; structural JSX variants are permitted only when CSS tokens cannot achieve the required result (e.g., Gaming desktop Header renders `SearchOverlay` instead of `SearchInput`).

**Current phase:** Phase 5 — Page Development. Phase 4 COMPLETE 2026-12-09. Step 58 complete 2026-12-10. ProductPage implemented; 3/4 pages done.

- **Step 58** (ProductPage — STANDARD): ProductPage stub replaced with full implementation; 4-state render machine (loading/error/not-found/content); UUID guard (`isValidUuid`) prevents API call for invalid IDs; inactive product treated as not found (HTTP 200 but `isActive===false`); cart remaining = `Math.max(0, Math.min(stock,99) - inCartQty)`; `purchaseStatus` derived from remaining capacity; `useRelatedProducts(categoryId)` hook added with `enabled: isValidUuid(categoryId)`; related products hidden when <2; theme-specific headings via `DESCRIPTION_HEADINGS`/`SPECS_HEADINGS`/`RELATED_HEADINGS` lookup tables; add-to-cart feedback 2s timeout; `ctaVariant` premium=secondary others=primary; routing tests updated for invalid UUID; 25 ProductPage tests added; backend verified: product detail, specifications, related products, cart integration; 9 screenshots (3 themes × 3 viewports); unresolved: hero image assets absent, Premium availability dot deviation. **999/999 unit + 282/282 E2E pass**; tsc exit 0; lint 0 errors (77 warnings); prod build exit 0.
- **Step 57** (CatalogPage — STANDARD): CatalogPage stub replaced with full implementation; URL params as single source of truth via `parseCatalogUrl`/`serializeCatalogUrl`/`applyCatalogChange`; product type tabs + category sub-nav; desktop FilterPanel (immediate) + mobile FilterDrawer (staged Apply/Cancel); dynamic filters via `useQueries` per category parameter; `CATALOG_LIMIT=12`, sort defaults `price/desc`; out-of-range pagination correction; `handleAddToCart` guards inactive products; h1 "Catalog" or category name; `ctaVariant` premium=secondary others=primary; Breadcrumbs; shared corrections: Dialog+SearchOverlay `useInert` background isolation, cartStore `safeQty`+`safeCap` input validation, `mapProductToCard` utility extracted from HomePage; 23 CatalogPage + 5 cartStore + 1 normalizeProductFilters tests added; normalizeProductFilters + catalogUrl `VALID_LIMITS` updated to include `12`; E2E routing fix (3 tests now pass with h1 present); backend verified: 13 products, limit=12, dynamic filter params, cart integration; 11 screenshots (9 required + 2 bonus); unresolved: hero image assets absent, facet counts not provided by backend, Premium availability dot deviation. **969/969 unit + 282/282 E2E pass**; tsc exit 0; lint 0 errors (77 warnings); prod build exit 0.
- **Step 56** (HomePage Completion — STANDARD): Category grid: `md:grid-cols-3` removed (tablet=2 columns); FeaturedProducts: `columns` prop added + passed through to ProductGrid; normalizeProductFilters: `6` added to `VALID_LIMITS` (homepage featured count was silently falling back to 20); per-theme featured columns (`FEATURED_COLUMNS`): Premium mobile=1, Gaming/Professional mobile=2, all desktop=3; per-theme CTA variant (`CARD_CTA_VARIANT`): Premium secondary (outline), others primary; dynamic Gaming/Premium hero CTA with real `laptopTypeId` from product types API; EmptyState when `meta.total === 0`; typesError → ErrorState for category section; 9 visual screenshots (3 themes × 3 viewports); backend verified at port 4000; unresolved: hero image assets absent, spec badges require per-card requests (forbidden), Premium availability dot still green (shared component). **941/941 unit + 282/282 E2E pass**; tsc exit 0; lint 0 errors (75 warnings); prod build exit 0.
- **Step 31** (Frontend Initialization): Vite 5.4.21 + React 18.3.1 + TypeScript 5.9.3 + TailwindCSS 3.4.19.
- **Step 32** (Design Tokens): 5 CSS token files; tailwind.config.ts; index.css; Google Fonts; TokenPreview dev page.
- **Step 33** (Theme Management): ThemeName + isThemeName guard; Zustand themeStore; ThemeSwitcher (listbox ARIA, icon+list variants); 32/32 unit + 28/28 E2E pass.
- **Step 34** (Routing & Data): React Router v6 (/, /catalog, /product/:id, /dev/tokens, /dev/api, 404); lazy+Suspense; types/api.ts; services/api.ts+queryClientConfig+queryKeys; productService+categoryService; 6 hooks; ApiInspector dev screen; 118/118 unit + 41/41 E2E pass. Dev chunks excluded from production via import() inside DEV ternary.
- **Step 35** (Component Showcase): Shared `normalizeProductFilters` (queryKeys+serializer); `isValidUuid` guard on hooks; `buildBaseUrl` (no duplicate /api); showcase infrastructure (/showcase, /showcase/:group/:component); 43-component registry (1 implemented: ThemeSwitcher); ThemeSwitcher scenarios; token diagnostic fixture; three-theme comparison; viewport controls; 204/204 unit + 71/71 E2E pass. Backend integration blocked (Docker offline).
- **Step 36** (Validation & Hardening): Sort defaults in normalizeProductFilters; path encoding in services; showcase token refs fixed; CSS validator v3 (checks 3b/12/13/14, 7 negative tests); responsive showcase layout; TD-11 resolved. 204/204 unit + 71/71 E2E pass.
- **Step 36a** (Foundation Corrections): CSS validator v4 (checks 15/16 for primitive+component defaults; check 14 fixture isolation fixed); 2 new negative tests (9/9); UUID validation in normalizeProductFilters; 212/212 unit + 71/71 E2E pass; real backend integration verified (Docker running); security audit corrected (8 total/2 prod vulnerabilities); Phase 4 roadmap corrected per authoritative 43-component catalog.
- **Step 37** (Foundation Primitives — Phase 4 Step 1): D8 approved (USD/en-US, Intl.NumberFormat, 2 decimals); Spinner + Button + IconButton implemented; gaming primary gradient via CSS guardian (`btn-primary` stable marker class); 4 bugs found and corrected (CRITICAL-1 btn-primary absent when disabled; MAJOR-1 Spinner double aria-label; MAJOR-2 inline-block no-op; VISUAL-1 gaming disabled transparent bg); 278/278 unit + 99/99 E2E pass; registry: 4/43 implemented.
- **Step 38** (Form Control Primitives): Input + Radio + Select implemented; Step 37 corrections applied (nested theme isolation via `--btn-primary-gradient` CSS custom property; Spinner div→span; font-body-weight tailwind utility; IconButton active state; Button JSDoc); D9 decision: `--color-status-error-fg` as error border token (no dedicated error-border exists); 339/339 unit + 126/126 E2E pass; registry: 7/43 implemented; 36 visual screenshots; TD-15 added.
- **Step 39** (Display Primitives): Badge + Card + Skeleton implemented; Step 38 corrections applied (Radio `<label>` wrapper full-row click target; Button sr-only Loading text + trailing icon suppressed during loading; Card discriminated union enforcing `aria-label` when onClick present; Skeleton text default height `1em`; Radio `bg-action-disabled-bg` semantic fix); `pcshop-shimmer` keyframe added to index.css; 402/402 unit + 151/151 E2E pass; registry: 10/43 implemented; 11 visual screenshots; showcase.spec.ts updated to CartBadge for planned-component test.
- **Step 40** (Modal Primitives + Workflow Optimization): Execution Profiles (FAST/STANDARD/FULL) added to orchestration.md v1.1; `useFocusTrap` + `useScrollLock` hooks created; Dialog (#10) + Drawer (#11) implemented (ReactDOM portal, focus trap, scroll lock, Escape, backdrop click); shared `CloseIcon` extracted to `icons.tsx`; Step 39 code-review corrections applied (import style, visibility filter, dead animation code removed, duplicate CloseIcon extracted, duplicate test removed); 437/437 unit + 168/168 E2E pass; registry: 12/43 implemented; 10 visual screenshots.
- **Step 41** (Application Shell Foundations — FAST): CartBadge (#19) + Breadcrumbs (#20) implemented; `CartIcon` added to `icons.tsx`; ThemeSwitcher reviewed — no changes required; showcase fixtures + registry updated (14/43 implemented); 461/461 unit pass; E2E individual spec files all pass (pre-existing parallel timeout under Docker load not introduced by Step 41); 2 visual screenshots.
- **Step 42** (Search Components — STANDARD): SearchInput (#16) + SearchOverlay (#17) implemented; `SearchIcon` added to `icons.tsx`; shared modal corrections applied (useFocusTrap unmount bug, Dialog `data-theme` prop + max-h + --dialog-max-width token, Drawer slide animation + responsive width + data-theme, CartBadge pointer-events-none on badge); Playwright local workers set to 2; 490/490 unit + 182/182 E2E pass; registry: 16/43 implemented; 2 visual screenshots.
- **Step 43** (Navigation + NavigationDrawer — STANDARD): Navigation (#13) + NavigationDrawer (#14) implemented; desktop auto-close (matchMedia ≥1024px) prevents scroll lock + focus trap on desktop; targeted corrections: SearchInput 44×44px touch targets (h-11/w-11), SearchOverlay data-theme prop + 44×44px close button, query-string-aware active path matching; regression tests added; 529/529 unit + 193/193 E2E pass; registry: 18/43 implemented; 2 visual screenshots.
- **Step 44** (Header + Footer — STANDARD): Header (#12) + Footer (#15) implemented; `MenuIcon` added to `icons.tsx`; `Drawer` + `NavigationDrawer` updated with optional `id` prop; `cartStore` stub created (count: 0); `App.tsx` updated with `AppShell` layout (Header/Footer excluded from `/dev/*` and `/showcase/*` routes to prevent ARIA landmark duplication); global `window.matchMedia` stub added to `setup.ts`; Header: role="banner", skip link, gaming ⚡ logo variant, hamburger with aria-expanded/aria-controls, conditional SearchInput vs SearchIcon, CartBadge, ThemeSwitcher icon variant; Footer: role="contentinfo", stateless CSS-token-only, D6 scope (Home + Catalog), copyright; 561/561 unit + 203/203 E2E pass; registry: 20/43 implemented; 4 visual screenshots.
- **Step 45** (ProductPrice + AvailabilityIndicator — FAST): `formatPrice` utility (Intl.NumberFormat en-US/USD/2dp, `string | number` input, '—' fallback); ProductPrice (#23): 3 sizes, unavailable state, tabular-nums; AvailabilityIndicator (#24): in_stock/out_of_stock/discontinued, optional count, 2 sizes, dot only on in_stock (aria-hidden), semantic status tokens; shell corrections: Navigation + Footer + Header logo `<a href>` → `<Link to>` (SPA navigation), AppShell `<main>` → `<div>` (pages provide own landmark); Navigation/NavigationDrawer/Footer tests rewritten with MemoryRouter; TD-05 fully resolved; 588/588 unit pass; registry: 22/43 implemented; 4 visual screenshots.
- **Step 50** (ProductGallery + QuantitySelector — STANDARD): `ProductGallery` (#32): main image + thumbnail strip, `--gallery-image-aspect`/`--gallery-thumbnail-size` tokens, desktop thumbnails vertical left / mobile horizontal below, error tracking per index, hover zoom CSS transform, `aria-pressed` on selected thumbnail; `QuantitySelector` (#33): controlled integer, increment/decrement/direct input, `min`/`max` boundary enforcement, blur-clamp, `aria-valuenow/min/max`; Targeted corrections: `ProductCard.price: string | number` (backend Decimal), `ProductPrice.price: string | number`, ProductCard imgError tracks errored URL (not boolean) for automatic reset on imageUrl change; filterPanelFixtures `useRef` during render → `useState` (lint fix); E2E: planned-component placeholder moved to SpecificationTable; lint fix: `useEffect + setState` → setState-during-render pattern across all 3 components; 783/783 unit + 252/252 E2E pass; 0 lint errors; registry: 33/43 implemented; 3 visual screenshots.
- **Step 54** (HomePage — Phase 5 Step 1 — STANDARD): HomePage stub replaced with data-connected implementation; `HeroBanner` + `CategoryGrid` + `FeaturedProducts` + `ErrorState` composed; theme-specific hero/category/featured titles via `HERO_CONFIGS`/`CATEGORY_TITLES`/`FEATURED_TITLES` lookup tables; `Product → ProductCardData` mapping (stockStatus from `isActive`+`stock`, categoryName from productTypes lookup); `cartStore.addItem(productId)` action added (increments count for CartBadge); heading assertions in 5 test files updated (`'PCShop'` → `/build your perfect pc/i`); useMemo deps fixed (moved `?? []` inside callbacks to prevent unstable refs); **924/924 unit + 282/282 E2E pass**; tsc exit 0; lint 0 errors (75 warnings); prod build exit 0; 2 visual screenshots. Phase 5: 1/4 pages done.
- **Step 55** (Corrections + CartStore — STANDARD): Session-memory CartStore (`CartItem[]`, `addItem` with 99-item cap + maxStock, `lastAdded` aria-live feedback via Header); PurchaseSection `price: string|number` + quantity reset on product change + stock clamp; ProductGallery URL-based identity check; FilterDrawer explicit-vs-responsive close distinction + `onClearAll` dead-prop removed; `useScrollLock` + `useInert` reference-counted for overlapping modals; `isNew` badge removed from ProductCard (no backend field); `useId()` replaces hardcoded section IDs in HeroBanner/CategoryGrid/FeaturedProducts; 935/935 unit + 282/282 E2E pass.
- **Step 54** (HomePage — STANDARD): HomePage implemented with HeroBanner + CategoryGrid + FeaturedProducts + ErrorState; `cartStore.addItem` integrated; 924/924 unit + 282/282 E2E pass.
- **Step 53** (HeroBanner + CategoryGrid + FeaturedProducts + PurchaseSection — FULL): `--color-hero-bg`/`--color-hero-bg-end` component tokens (professional `#EFF6FF`, premium `#FAFAF8`, gaming `#0A0A0F→#12101F`); HeroBanner (#37): `<section aria-labelledby>`, `<h1>`, gradient background from tokens, `flex-col→md:flex-row` layout, `btn-primary` Link CTA, optional secondary CTA + background image; CategoryGrid (#38): `<ul>/<li>`, 2/3/4-col responsive grid, Link tiles, image with letter fallback, "Browse →" affordance, loading skeleton; FeaturedProducts (#39): composes ProductGrid, section heading, returns null when empty; PurchaseSection (#40): ProductPrice+AvailabilityIndicator+QuantitySelector+Button composition, internal quantity state, in_stock/out_of_stock/discontinued CTA states, aria-busy loading; routing.spec.ts E2E `/404/i` → `/page not found/i` fix; **43/43 registry complete; Phase 4 closed**; 903/903 unit + 282/282 E2E pass; prod build clean; 3 visual screenshots.
- **Step 52** (EmptyState + ErrorState + NotFoundContent — FAST): `--color-not-found-indicator` component token added (professional `#E5E7EB`, premium `#E5E0DB`, gaming `#8B5CF6`); EmptyState (#41): `aria-live="polite"`, optional icon/message/action, default title "No products found"; ErrorState (#42): `role="alert"`, error icon, optional message+retry, `error` prop accepted but not rendered; NotFoundContent (#43): `aria-hidden` 404 indicator with per-theme color+responsive font size, `<h1>`, primary `<Link autoFocus>` to /catalog with `btn-primary` class, secondary Link to home; NotFoundPage updated to use NotFoundContent; routing.test.tsx + App.smoke.test.tsx heading assertions updated (`/404/i` → `/page not found/i`); 852/852 unit pass; tsc exit 0; lint 0 errors (75 warnings pre-existing); registry: 39/43 implemented; 3 visual screenshots.
- **Step 51** (SpecificationTable + ProductDescription + RelatedProducts — FULL): SortSelect corrected: `createdAt_asc` ("Oldest first") added as first SORT_OPTIONS entry (6 total, matches API default `createdAt/asc`); SpecificationTable (#34): `<table>/<caption>/<th scope="row">`, alternating rows via `index % 2 === 1`, loading → `<div aria-busy="true">` with 5 skeleton rows, empty → null; ProductDescription (#35): plain text renderer, `\n\n+` splits paragraphs, `\n` → `<br>`, null/whitespace → null; RelatedProducts (#36): composes ProductGrid, MAX_RELATED=3, hides when empty, loading shows section+heading+aria-busy grid; showcase fixtures + registry updated (36/43 implemented); 820/820 unit + 267/267 E2E pass; prod build clean; all 5 Python validators pass; TD-07/08/09 confirmed RESOLVED; 4 visual screenshots.
- **Step 49** (FilterPanel + FilterDrawer — STANDARD): `useInert` hook (applies `inert=""` to `#root` while Drawer open); `FilterOption`/`FilterConfig`/`ActiveFilters` types added to `types/catalog.ts`; Drawer `footer?: React.ReactNode` slot + `useInert` call; FilterSection corrected: `useId()` for unique radio `name` and panel `id` (prevents radio group collision), 44px collapsible toggle, Clear button per section, non-collapsible header fix; FilterChip corrected: `min-h-[44px] min-w-[44px]` on remove button; FilterPanel (#25): `<aside aria-label="Product filters">`, `var(--filter-panel-width)`, immediate mode, active chips + "Clear all", loading skeleton, empty state; FilterDrawer (#26): staged draft initialized on closed→open transition, Apply/Cancel footer, composes Drawer; showcase fixtures (4 FilterPanel + 3 FilterDrawer scenarios; `with-active` uses static controlled display); E2E: planned-component placeholder moved to ProductGallery; FilterSection collapsible selectors updated from hardcoded ID to role/name; TD-09 resolved (280px wins per Priority 2); 747/747 unit + 242/242 E2E pass; registry: 31/43 implemented; 4 visual screenshots.
- **Step 48** (FilterChip + FilterSection — STANDARD): `ChevronDownIcon` added to `icons.tsx`; TD-07 resolved (FilterSection `selected: string | null` — backend single-value constraint; `type` prop omitted); TD-08 resolved (`--color-bg-secondary` per component spec, no new token); FilterChip (#28): inline span, `aria-label="Remove filter: {label}"`, `onRemove(filterKey, value)` callback; FilterSection (#27): collapsible (`aria-expanded`/`aria-controls`, `hidden` attr on panel), `<fieldset>/<legend>` radio group, loading/empty/disabled states, `ChevronDownIcon` rotates 180° when expanded; E2E regression: `defaultExpanded` prop has no effect on scenario re-renders (component not remounted) — collapsible unit tests cover it, E2E tests toggle within same scenario; 705/705 unit + 73/73 E2E pass; registry: 29/43 implemented; 2 visual screenshots.
- **Step 47** (Catalog Controls — FAST): `ChevronLeftIcon` + `ChevronRightIcon` added to `icons.tsx`; SortSelect (#29): wraps Select, `SORT_OPTIONS` exported constant (5 options, `sortBy_sortDir` combined key), `aria-label="Sort products"`, optional `options`/`id` props; ResultsCount (#30): `aria-live="polite"`, "Showing N of M" / "N results for query" / "No products found" / loading skeleton; Pagination (#31): `getPageRange()` algorithm (sibling set + ellipsis), `aria-disabled` prev/next at bounds, `aria-current="page"`, 44×44px touch targets; E2E updated (FilterDrawer as planned-component placeholder); 671/671 unit + 65/65 E2E pass; registry: 27/43 implemented; 3 visual screenshots.
- **Step 46** (ProductCard + ProductGrid — STANDARD): targeted corrections: `formatPrice` strict `Number()` (parseFloat → Number, empty string pre-check), Breadcrumbs `<a href>` → `<Link to>`; ProductCard (#21): discriminated union props (loading/data modes), stretched link pattern (after:absolute after:inset-0 + z-raised CTA), image fallback (useState imgError + ImagePlaceholder SVG), isNew Badge overlay, ctaVariant prop (caller-controlled), compact variant; ProductGrid (#22): semantic `<ul>/<li>`, aria-busy loading state, explicit column class lookup tables (Tailwind purge-safe), gap-grid-gap; showcase fixtures (no MemoryRouter — app-level BrowserRouter); CRITICAL bug: nested Router crash in fixtures fixed; Breadcrumbs.test.tsx rewritten with MemoryRouter; E2E updated (FilterPanel as planned-component placeholder); 629/629 unit + 53/53 E2E pass; registry: 24/43 implemented; 4 visual screenshots.

**Known limitations (see `structure/ai/technical-debt.md`):**
- TD-10: Fonts on CDN (self-hosting deferred)
- TD-13: Dependency vulnerabilities: react-router high (ReDoS + open redirect, prod) + vitest/vite/tinypool (dev-only); major upgrade approval required
- TD-15: `--color-action-secondary-active` token missing; IconButton ghost active uses surface token (`--color-bg-secondary`) as fallback
- Backend Dockerfile: `RUN apk add --no-cache openssl` required for Prisma v5 on node:20-alpine (uncommitted — apply before next Docker build)

**Stack:**
- Backend: Node.js, Fastify 4, TypeScript, Prisma 5, PostgreSQL 16
- Frontend: React 18.3.1, TypeScript 5.9.3 strict, Vite 5.4.21, TailwindCSS 3.4.19, Zustand, TanStack Query v5, Axios
- Testing: Backend — Vitest integration tests; Frontend — Vitest 2.1.9 + RTL, Playwright 1.65.2
- Infra: Docker Compose, Prometheus, Grafana, OpenTelemetry, Pino

---

## Repository Navigation

```
backend/          Fastify API — implemented and tested
  src/            controllers, services, repositories, routes, plugins, utils
  tests/          integration tests (products, categories, productTypes)
  prisma/         schema.prisma, seed.ts, migrations
frontend/         React app — initialized (Vite+React+TS+Tailwind)
  src/            App.tsx, main.tsx, components/, hooks/, pages/, services/, store/, types/, utils/, showcase/
  e2e/            Playwright E2E tests (71 passing)
  dist/           Production build output (excluded from git)
shared/           Common TypeScript types (frontend ↔ backend)
docker/           Docker build context files
observability/    Prometheus + Grafana configuration
structure/        Project documentation (not shipped)
  plan.md         Roadmap and phase status
  plan_backend.md Backend implementation details
  plan_frontend.md Frontend architecture decisions
  plan_design.md  Design process steps 1–12
  plan_ai_workflow.md AI agents, skills, Phase 2 execution sequence
  plan_frontend_testing.md Testing strategy (Vitest, Playwright, visual regression)
  design/         Approved design artifacts
    design-system.md       Shared Design System specification
    design-baseline.md     Authoritative artifact index
    tokens/                Primitive, semantic, and theme token specs
    components/            43-component catalog
    pages/                 Page specifications (home, catalog, product, not-found)
    stitch/{page}/{theme}/ Approved design guidance per page per theme
    responsive-design.md   Responsive breakpoints and component behavior
  ai/             AI tooling environment docs (created Phase 2)
  steps/          Prompt and result files, organized by phase
    phase01-specification-ai-design/
    phase02-ai_development_environment/
    phase03-frontend-foundation/
    phase04-component-implementation/
.mcp.json         Playwright MCP server (@playwright/mcp@0.0.86, --browser firefox, --headless)
.claude/          Claude Code settings, project skills (.claude/skills/), subagent definitions (.claude/agents/)
Makefile          make dev, test, migrate, seed, install
docker-compose.yaml postgres, backend, frontend, prometheus, grafana
```

---

## Source-of-Truth Rules

| Priority | Source | Governs |
|----------|--------|---------|
| 1 | `structure/project.md` CONTRACT section | API endpoints, field names, pagination, filters |
| 2 | Human-approved decisions (D1–D9, visual baseline, Phase 1 approval) | All visual and UX behavior |
| 3 | `structure/design/design-system.md` | Token architecture, component contracts, AI rules |
| 4 | `structure/design/stitch/{page}/{theme}/approved-design-guidance.md` | Per-page per-theme visual and token values |
| 5 | `structure/design/pages/{page}.md` | Page structure and behavioral requirements |
| 6 | Stitch screenshots / HTML | Visual reference only — not production code |

**Conflict rule:** Report conflicts explicitly. Never silently invent a resolution.

Do not copy Stitch HTML into React components. Do not modify original Stitch exports.

---

## Core Architectural Rules

- One codebase, three themes. No `ProductCard.gaming.tsx` without a confirmed structural need.
- Prefer CSS custom property tokens for theme differences. Structural JSX variants are allowed only when layout or presentation cannot be achieved with CSS tokens alone (e.g., Gaming desktop Header renders `SearchOverlay` instead of `SearchInput`). Shared business logic, state, and component contracts must never be duplicated across themes.
- Theme switching must not reset cart, clear filters, trigger re-fetches, or navigate away.
- Backend data is authoritative at runtime. Never invent API fields not in `structure/project.md`.
- Use only endpoints that exist in the implemented backend. Do not invent new routes.
- Sale prices, discounts, and strikethrough pricing are out of scope.
- `--color-border-interactive` is the token for input default state (not `--color-border-default`).
- `--color-text-disabled` (#9E9E9E in Premium) is decoration-only. Never use it for readable content.
- Gaming desktop Header: render `SearchOverlay`, not `SearchInput`.
- ThemeSwitcher: use `role="listbox"` / `role="option"` / `aria-selected`.

---

## Development Rules

**TypeScript:** `strict: true`. No `any`. Use `unknown` + type guard or Zod parsing for external data.

**React components:** Props are explicitly typed interfaces. No `React.FC<any>`. `ui/` components have no knowledge of stores, router, or API.

**Styling:** Semantic CSS custom property tokens only. No hardcoded hex, no raw Tailwind colors (e.g., `text-gray-500`). Use `var(--color-*)` token classes as mapped in `tokens/tailwind-mapping.md`.

**State:** Zustand for client state (cart, theme, UI). TanStack Query for all server state. No `useState + useEffect` for data fetching.

**API:** Axios base instance in `services/api.ts`. All queries via TanStack Query with explicit `queryKey` arrays. Loading, error, and empty states handled in every component.

**Error handling:** Only at system boundaries (user input, API responses). `isActive === false` from backend is not an HTTP error — handle explicitly in component.

**Accessibility:** Semantic HTML. Visible focus rings. `aria-busy` during loading. `prefers-reduced-motion` respected.
- Use native `disabled` attribute for interactive controls (inputs, selects) where the element should not receive focus.
- Use `aria-disabled="true"` only where retaining keyboard focus is intentional (e.g., CTA buttons in loading state). `aria-disabled` alone does NOT prevent click or keyboard activation — also suppress pointer events and keyboard handlers when using it.
- Prevent duplicate form submission during loading regardless of disabled mechanism.
- Preserve accessible names (button label text) and provide meaningful `aria-label` or `aria-live` announcements for loading state.

**Testing:** Backend — Vitest integration tests (see `backend/tests/`). Frontend unit — Vitest + RTL. Frontend E2E / visual — Playwright. Never claim tests passed without running them.

**Execution profiles:** Choose FAST / STANDARD / FULL based on task complexity. See `structure/ai/workflows/orchestration.md` §"Execution Profiles". FAST = simple stateless component, inline, unit only. STANDARD = behavioral component, developer + reviewer agents, targeted E2E. FULL = phase/group closure, complete regression suite.

**Commits:** Conventional format. Create commits only when explicitly requested by the project owner.

---

## Context-Loading Rules

Load only what the task requires. See `structure/ai/context-engineering.md` for full matrix.

| Task | Load |
|------|------|
| Backend task | `plan_backend.md`, relevant `backend/src/` files and tests |
| React component | Component spec from catalog + `semantic-tokens.md` + relevant theme token file |
| Page implementation | Page spec + `approved-design-guidance` (page × theme) + `design-system.md` + relevant theme tokens |
| Token change | `semantic-tokens.md` + affected theme file(s) only |
| Responsive | `responsive-design.md` + component spec + page spec |
| Visual review | `approved-design-guidance` (page × theme) + screenshot |
| AI workflow | `plan_ai_workflow.md` + relevant `structure/ai/` docs |

**Anti-pattern:** Loading all 9 approved-design-guidance files, all 5 catalog files, and all token files for a single-component task.

---

## Validation Rules

- Run available validation commands and report actual output.
- Backend tests: `cd backend && npm test` (Vitest integration tests against real DB via docker-compose).
- Frontend typecheck: `cd frontend && npx tsc --noEmit` — strict TypeScript, exit 0 required.
- Frontend lint: `cd frontend && npm run lint` — ESLint 10 flat config, exit 0 required.
- Frontend unit tests: `cd frontend && npm test` — Vitest 2.1.9, exit 0, all tests pass.
- Frontend build: `cd frontend && npm run build` — Vite production build, exit 0 required.
- Frontend E2E: `cd frontend && npm run test:e2e` — Playwright 1.65.2, requires running dev server.
- Token resolver: `cd structure/design/tokens/validation && python3 token_resolver.py` — exits 0 means no fatal errors.
- Contrast validator: `cd structure/design/tokens/validation && python3 validate_contrast.py` — no mandatory FAIL is the target. Advisory failures (non-mandatory pairs) are documented restrictions, not blockers.
- Never claim tests passed without execution.
- Do not claim full WCAG compliance. 7 IMPL_VERIFY pairs require browser-stage Playwright verification (Phase 3–6).

---

## AI Execution Records

- Prompts are numbered globally (prompt01, prompt02, ...).
- Results are saved as `result{NN}.md` in the same directory as the prompt.
- Phase directories: `structure/steps/phase01-specification-ai-design/`, `structure/steps/phase02-ai_development_environment/`
- Manual steps use `prompt{NN}_manualy.md` and may have a corresponding `result{NN}.md` if AI execution follows the manual action.
- Human approvals are recorded in `prompt{NN}_human_approval.md`.
- `structure/progress.md` is the master tracker — update it at the end of every task.
- Always report blockers, assumptions, and actual test results. Never fabricate them.
- Preserve all historical execution records. Do not rewrite `result*.md` files.

---

## Scope and Approval Boundaries

- Do not modify files outside the task scope.
- Do not introduce business functionality not approved in `structure/project.md`.
- Do not install dependencies unless explicitly requested in the task.
- Do not overwrite original Stitch HTML exports or screenshots.
- Do not rewrite historical prompt or result files.
- Do not fabricate human approval or test results.
- Do not begin later phases automatically. Wait for explicit instruction.
- Phase 2 Steps 24–30 require explicit instruction for each step.