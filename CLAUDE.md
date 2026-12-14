# PCShop — Claude Code Project Context

## Project Overview

PCShop is a computer hardware store (pet project). One React application with three interchangeable visual themes (`premium`, `gaming`, `professional`). All themes share identical business logic, API services, routing, and application state. Theme switching uses the `data-theme` attribute on `<html>`. Theme differences are implemented CSS-first via semantic tokens; structural JSX variants are permitted only when CSS tokens cannot achieve the required result (e.g., Gaming desktop Header renders `SearchOverlay` instead of `SearchInput`).

**Current phase:** Phase 7 — Documentation. **Phase 6 CLOSED 2026-12-14. Step 70a COMPLETE 2026-12-14.**

### Current state (Phase 6 closure baseline)

- **All 4 pages implemented:** HomePage, CatalogPage, ProductPage, NotFoundPage (Phase 5 done 2026-12-11)
- **44/44 components implemented** (Phase 4 complete 2026-12-09; SpecBadge added Step 63)
- **Test suite:** 1048/1048 unit (60 files) + 347/347 E2E — tsc exit 0 — lint 0 errors (77 warnings) — prod build exit 0
- **Backend test suite:** 27/27 (all 3 files simultaneously; TD-17 resolved)
- **Visual regression:** 36/36 baselines in `__baselines__/` (approved 2026-12-14); 36/36 comparison passes; manifest at `e2e/visual/visual-review-manifest.json`; independent visual review complete
- **Python validators:** token_resolver exit 0 (0 issues) — validate_contrast exit 0 (0 mandatory failures) — validate_css_tokens PASS — test_validation 33/33 — test_negative 9/9
- **Step 70a changes:** 10 factual corrections: SQL 2→6 Prisma query events; no Vite proxy (Axios direct via VITE_API_URL); frontend Node 20→24.15.0; OTel Collector not in docker-compose; Grafana provisioning empty; Phase 6 profiles mixed STANDARD+FULL; background subagent untested not unsupported; E2E file inventory fixed; illustrative code disclaimer added.
- **Step 70 changes:** `README.md` rewritten (portfolio + Mermaid). `AI-ENGINEERING.md`, `ARCHITECTURE.md`, `TESTING.md` created. `backend/README-ua.md`, `frontend/README-ua.md` created (Ukrainian). `docs/screenshots/` — 9 PNG from approved baselines. Visual manifest 36 entries updated `candidate`→`approved`. No production source changes.
- **Step 69a changes:** Phase 6 CLOSED. Owner approved 36 candidates as baselines. 36/36 visual comparison passes. TD-06 RESOLVED (Gaming 3-col desktop catalog confirmed canonical). TD-14 VERIFIED CLOSED (Dockerfile openssl was already present). TD-13 and backend vulns deferred with no-public-deployment restriction.
- **Step 69 changes:** Visual spec reproducibility fix: `visual.spec.ts` product `waitForContent` now awaits `waitForLoadState('networkidle')` (related-products race condition). 9 `homepage-*` duplicate candidates removed. 36 canonical candidates recaptured. `visual-review-manifest.json` regenerated. Independent visual review: 3 IMPL_VERIFY overlay N/A CONFIRMED; D-01 false positive; D-02 pre-existing. No new defects. No production source changes.
- **Step 67b changes:** TD-16 RESOLVED — 8 WebP assets integrated (3 hero + 5 category). `HeroBanner` extended with `backgroundImageWidth/Height` props. `CategoryGrid` refactored: `CategoryTile` with error state + `loading="lazy"` + `width/height` for CLS prevention. `HomePage`: `CATEGORY_IMAGES` slug→path map (keyboard/laptop/monitor/mouse/pc); `HERO_CONFIGS` wired with image URL/alt/dimensions. TD-03 FULLY RESOLVED: 4 PASS (Step 68) + 3 N/A (HeroBanner side-by-side layout, no rgba overlay).
- **Step 68 changes:** TD-17 RESOLVED (prom-client `register.clear()` in setup.ts; query event logging added to PrismaClient). Backend test silent returns replaced with deterministic assertions. N+1 guard: 6 SQL queries for all limits (1/12/50). E2E regression fixed: `getByText('CPU')` → `getByRole('rowheader')`. Security audit: frontend 2 prod vulns (react-router, TD-13); backend 55 prod vulns (fastify ≤5.12.4 + others, owner approval required). IMPL_VERIFY: 4/7 PASS in browser; 3/7 → resolved N/A in Step 67b.
- **Step 67 changes:** `ProductCard` no longer uses `useThemeStore`. CPU badge visibility moved to CSS token `--spec-badge-cpu-display` (professional: `inline-flex`, premium/gaming: `none`). `SpecBadge` refactored: no `theme` prop; renders GPU/RAM/CPU always; `.spec-badge-cpu` CSS wrapper hides CPU in premium/gaming. `HeroBanner` `onError` guard added. `public/images/hero/` and `categories/` dirs created.
- **Step 66 changes:** N-03 RESOLVED — `GET /api/products` now returns `parameters[]` (batched IN-clause JOIN, no N+1). `ProductCard` renders `SpecBadge` with theme-aware filtering. `server.ts` guarded (`NODE_ENV !== 'test'`); `FST_ERR_VALIDATION` added to error handler.
- **Step 65 corrections:** HeroBanner + NotFoundContent primary CTA Links now use `font-cta font-cta-weight text-transform-display` (gaming=Rajdhani 700 uppercase, premium=DM Sans 600, professional=Inter 400). Accessibility verified: skip links, landmarks, FilterDrawer focus trap + inert, focus restoration, reduced-motion, 44px primary targets. 4 of 7 IMPL_VERIFY contrast items resolved via browser (card shadows, CTA gradient, focus ring); 3 hero overlay items deferred (TD-16). No overflow at 390/768/1440px.
- **Step 64 corrections:** N-01/N-02 RESOLVED (gaming CTA: Rajdhani 700 uppercase). N-05 RESOLVED (gaming h2: Rajdhani). TOKEN-01/02/03 RESOLVED.
- **New component:** `SpecBadge` (`components/domain/SpecBadge.tsx`) — renders GPU/RAM/CPU parameter badges per theme (Step 63: ProductPage; Step 66: ProductCard)
- **useFocusTrap:** `setTimeout(0)` deferral added — fixes race with `useInert` (`#root inert` during cleanup)

### Key implementation details

**CartStore** (`store/cartStore.ts`): `CartItem[]`, `addItem` returns `number` (added quantity), 99-item cap. Validation: quantity must be a positive integer (`Number.isInteger(q) && q > 0`); maxStock, when provided, must also be a positive integer (`Number.isInteger(maxStock) && maxStock > 0`). `lastAdded` for aria-live Header feedback.

**PurchaseSection** (`components/domain/PurchaseSection.tsx`): `PurchaseProductData` has `stockCount` (remaining purchase capacity, bounds `QuantitySelector.max`) AND `totalStock` (backend stock, passed to `cartStore.addItem` as `maxStock` AND shown in `AvailabilityIndicator`). `stockStatus: 'in_stock' | 'out_of_stock' | 'discontinued' | 'cart_limit'`; `ctaVariant?: 'primary' | 'secondary'`; `cart_limit` → AvailabilityIndicator receives `in_stock` with `totalStock` count (product is available; user is at cart capacity).

**ProductPage** (`pages/ProductPage.tsx`): 4-state machine (loading/error/not-found/content); UUID guard; `remaining = Math.max(0, Math.min(stock,99) - inCartQty)`; passes `stockCount: remaining` AND `totalStock: product.stock` to PurchaseSection; `purchaseStatus` distinguishes `cart_limit` from `out_of_stock`; feedback only when `addItem` returns >0; `useRelatedProducts` with limit=4, no `keepPreviousData`; themed headings.

**CatalogPage** (`pages/CatalogPage.tsx`): URL params as single source of truth; `parseCatalogUrl(searchParams, CATALOG_LIMIT=12)` for consistent default; user-specified limits (e.g. `?limit=50`) preserved on sort/page/filter navigation (`navigate` no longer forces `limit: CATALOG_LIMIT`). Responsive drawer: `isDesktop` from `matchMedia('(min-width: 1024px)')`; `drawerOpen = drawerIntentOpen && !isDesktop` (derived) — drawer closes automatically on desktop transition (preserves FilterDrawer draft), reopens on mobile (intent preserved); pagination correction guarded by `!productsLoading && !isPlaceholderData`.

**FilterDrawer** (`components/domain/FilterDrawer.tsx`): `lastDismissalRef: useRef<'explicit'|null>` + `hasOpenedOnceRef`. First open AND explicit dismissal (Cancel/Apply/backdrop/Escape) → reinit draft from `activeFilters`. External/resize close → preserve draft.

**NotFoundPage** (`pages/NotFoundPage.tsx`): `useEffect` sets document title to `"404 — Page Not Found | PCShop"`.

**normalizeProductFilters** (`utils/normalizeProductFilters.ts`): `VALID_LIMITS = {4, 6, 10, 12, 20, 50, 100}` (4=related, 6=homepage, 12=catalog).

**SpecBadge** (`components/domain/SpecBadge.tsx`): No `theme` prop. Renders GPU/RAM/CPU badges for any matching parameters. CPU badge wrapped in `span.spec-badge-cpu` — CSS token `--spec-badge-cpu-display` controls visibility (professional: `inline-flex`, premium/gaming: `none`). Returns null when no matching parameters (gpu/ram/cpu). Used on ProductPage (Step 63) and ProductCard (Step 66); `ProductCard` no longer uses `useThemeStore` (Step 67).

**AvailabilityIndicator** (`components/domain/AvailabilityIndicator.tsx`): Token-driven display — `.availability-dot { display: var(--availability-dot-display, inline-block) }`. Premium: `--availability-dot-display: none` (dot hidden); both instock/outofstock text → `--color-availability-*-text` → `var(--color-text-secondary)` (#5C5C5C). Gaming: `--color-availability-outofstock-text` → `var(--primitive-cyan-400)` (#22D3EE); text has `text-transform-display` class (uppercase in gaming). Semantic tokens (`--color-status-*-fg`) hold spec-mandated hex values; component tokens reference them for display.

### Known limitations

- Facet counts not provided by backend
- TD-10: Fonts on CDN (self-hosting deferred to production preparation)
- TD-13: react-router high vuln (ReDoS + open redirect, prod) + vitest/vite/tinypool (dev-only); **no public deployment** until resolved
- TD-15: `--color-action-secondary-active` token missing; IconButton ghost active uses surface token fallback

Detailed step history: `structure/progress.md` and `structure/steps/phase05-page-development/`.

**Known limitations (see `structure/ai/technical-debt.md`):**
- TD-10: Fonts on CDN (self-hosting deferred to production preparation)
- TD-13: Dependency vulnerabilities: react-router high (prod) + vitest/vite/tinypool (dev-only); **no public deployment** until resolved; backend 55 prod vulns (fastify ≤5.12.4); major upgrades require owner approval
- TD-15: `--color-action-secondary-active` token missing; IconButton ghost active uses surface token (`--color-bg-secondary`) as fallback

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
  e2e/            Playwright E2E tests (347 passing)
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
    components/            44-component catalog (SpecBadge added Step 63)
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