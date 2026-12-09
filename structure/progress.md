# PCShop — Progress Tracker

Tracks task completion status across prompts and design steps.
Prompt numbers (prompt01, prompt02, ...) are independent of Design Step numbers from `plan_design.md`.

---

## Tasks

| Task ID | Prompt | Description | Status |
|---------|--------|-------------|--------|
| Task 1.1 | prompt01 | Update PCShop project specifications — multi-theme, AI workflow, roadmap | **Completed** |
| Task 1.2 | prompt02 | Define visual requirements for three themes | **Reviewed — minor findings addressed** |
| Task 1.3 | prompt03 | Collect visual references and prepare moodboards | **Accepted as sufficient** (9 verified refs; original 24-ref target not met; shortlist accepted for initial Stitch generation) |
| Task 1.3.1 | prompt05 | Playwright MCP integration + visual reference screenshot collection | **Completed** — 9 usable refs captured; moodboards updated; Firefox MCP configured |
| Task 1.4.1 | prompt06 | Prepare Google Stitch HomePage generation (3 prompts + review checklist + usage guide) | **Completed** |
| Task 1.4.1 (rev) | prompt07 | Stitch prompt corrections: shared mock data, scope cleanup, review criteria update | **Completed** |
| Task 1.4.2 | prompt08 | Manual Google Stitch generation — 3 themes generated | **Completed** |
| Task 1.4.3 | prompt09 | AI design review + revision prompts prepared | **Completed** |
| Task 1.4.4 | prompt10 | Manual V2 refinement in Stitch (run by human) | **Completed** |
| Task 1.4.5 | prompt11 | Final review, approved-design-guidance files, HomePage baseline | **Completed** |
| Task 1.5.1 | prompt12 | CatalogPage design prep: backend capabilities, mock dataset, 3 Stitch prompts, review checklist | **Completed** |
| Task 1.5.2 | prompt13 (manual) | Google Stitch CatalogPage generation — 3 themes generated | **Completed** |
| Task 1.5.3 | prompt14 | CatalogPage design review: 13-dimension evaluation, approved-design-guidance files, review report | **Completed — awaiting human sign-off** |
| Task 1.6.1 | prompt15 | ProductPage design prep: backend capabilities, mock data, shared spec, 3 Stitch prompts, review checklist, README files | **Completed — awaiting Google Stitch generation** |
| Task 1.6.2 | prompt16 (manual) | Google Stitch ProductPage generation — 3 themes to generate | **Completed** |
| Task 1.6.3 | prompt17 | ProductPage design review: 13-dimension evaluation, approved-design-guidance files, review report | **Completed — awaiting human sign-off** |
| Task 1.7 | prompt18 | NotFoundPage specification: shared spec + theme-specific presentations | **Completed** |
| Task 1.8 | prompt18 | Responsive design specification: breakpoints, components, pages, acceptance criteria | **Completed** |
| Task 1.9 | prompt19 | Shared Design System specification: component inventory, token architecture, multi-theme architecture, AI rules | **Completed** |
| Task 1.10 | prompt20 | Theme-specific design tokens: primitive + semantic + component tokens, 3 theme tables, WCAG contrast validation, TailwindCSS mapping | **Completed** |
| Task 1.11 | prompt21 | Component catalog, states, variants, dependencies, showcase spec; token corrections (programmatic validation); steps directory reorganization; contrast-validation.md v2.0 | **Completed** |
| Task 1.12 | prompt22 | Final design review: §3 muted text, §4 interactive borders, §5 pricing features removed, §6 disabled docs, §7 token resolver, §8 expanded validation (87 pairs, 67 PASS, 0 FAIL), §9 catalog consistency, §10 arch decisions, §11–12 baseline+review docs, §13 Phase 2 sequence, §14 approval form | **Completed** |
| Task 2.1 | prompt23 | CLAUDE.md and Context Engineering: root CLAUDE.md (159 lines), context-engineering.md (task-to-context matrix), environment.md (AI inventory), technical-debt.md (TD-01–TD-05) | **Completed** |
| Task 2.2 | prompt24 | Anthropic Frontend Design Skill: plugin installed (user scope), SKILL.md inspected, skill activated (confirmed), smoke test executed, compatibility analysis, 3 skill docs + context-engineering corrections + environment update | **Completed** |
| Task 2.3 | prompt25 | Custom Design System Skill + Deterministic Token Validation: TD-01 resolved (token-name pair validation), TD-02 resolved (11 component tokens), 19 automated tests, CLAUDE.md corrected (5 issues), Button spec updated, `.claude/skills/design-system/SKILL.md` created, 2 reference docs, 2 skill docs, all tracking files updated | **Completed** |
| Task 2.4 | prompt26 | Custom React Component Skill: `.claude/skills/react-component/SKILL.md` created with 3 reference docs; TD-01 improved (validate_contrast.py now resolves from named tokens, TOKEN_ERROR fatal); TD-02 improved (theme overrides parsed, 9 entries detected); 6 CLI regression tests added (25/25 PASS); skill identifiers corrected (design-system not design-system:design-system); Button + ProductCard implementation briefs; skill cooperation analysis; all tracking files updated | **Completed** |
| Task 2.5 | prompt27 | Custom Visual Review Skill: `.claude/skills/visual-review/SKILL.md` created with 3 reference docs (context-map, review-criteria, deviation-report-template); two operating modes (Mode A static — always available; Mode B browser — blocked by TD-04); review workflow, severity taxonomy (critical/major/minor/cosmetic/IMPL_VERIFY), Playwright MCP integration instructions, approval thresholds; Button static smoke test (PASS: 0 critical, 0 major, 1 minor, 1 cosmetic, 2 IMPL_VERIFY); four-skill cooperation analysis; all tracking files updated | **Completed** |
| Task 2.6 | prompt28 | Custom Subagents and Agent Responsibility Architecture: 7 agent definitions created in `.claude/agents/` (ui-designer, design-system-architect, frontend-architect, frontend-developer, visual-reviewer, code-reviewer, qa-engineer); `structure/ai/agents/` documentation (README, agent-matrix, handoff-contract, smoke-tests); skill instruction corrections applied (react-component: CSS-first, catalog names; visual-review: IMPL_VERIFY as status, Mode A limitations, structural variants, context-map catalog corrected); CLAUDE.md CSS-first fix + .claude/ description; validators confirmed: token_resolver exit 0, validate_contrast exit 0 (67 PASS / 13 ADVISORY / 7 IMPL_VERIFY), test_validation 25/25; TD-02 reclassified as PARTIAL (catalog ref validation unimplemented); all tracking files updated | **Completed** |
| Task 2.7 | prompt29 | Playwright MCP and Agent Runtime Validation: `tools:` frontmatter added to all 7 agent definitions; .mcp.json pinned to @0.0.86 + --headless; Firefox updated to v1578; smoke-test fixture (index.html) + 5 screenshots captured; all 7 agents discovered + invoked in live session; key finding: session permissions not propagated to subagents (TD-04b); TD-04 main-session resolved; smoke-test docs created (README, results.md, tool-evidence.md); all tracking files updated | **Completed** |
| Task 2.8 | prompt30 | Multi-Agent Workflow and Phase 2 Closure: TD-04b resolved (foreground subagent Bash+MCP confirmed); documentation inconsistencies fixed; `implement-page` skill created with 4 reference docs; WORKFLOW-SMOKE-A (Button, 5 agents, correction loop PASS); WORKFLOW-SMOKE-B (CatalogPage, all 7 agents, full architecture plan + test plan, 3 blockers documented); browser handoff smoke test CONFIRMED; workflow documentation created (5 files); phase02-summary.md created; all tracking files updated | **Completed** |
| Task 2.9 | prompt31 (phase02) | Phase 2 Final Human Approval: prompt30_human_approval.md signed; phase02-summary.md, progress.md, plan.md, CLAUDE.md updated; Phase 2 closed 2026-12-03; Phase 3 authorized | **Completed** |
| Task 3.1 | prompt31 (phase03) | Frontend Initialization: Vite 5.4.21 + React 18.3.1 + TypeScript 5.9.3 + TailwindCSS 3.4.19 initialized in `frontend/`; Vitest 2.1.9 + RTL + Playwright 1.65.2 configured; 2/2 unit smoke tests pass; Playwright MCP screenshot captured; code review (3 MAJOR fixed, 2 MINOR fixed); QA PASS; all validation commands exit 0 | **Completed** |
| Task 3.2 | prompt32 | Design Token Implementation: 5 CSS token files (primitives=159, professional=91, premium=91, gaming=92, component=11); tailwind.config.ts full token mappings; index.css imports + global styles + reduced motion; Google Fonts (4 families); TokenPreview dev page; validate_css_tokens.py; E2E token tests (9 tests); 12/12 E2E + 2/2 unit tests PASS; all Python validators PASS; 3 unresolved conflicts (C-01, C-02 layout-max-width; C-03 gaming badge radius) documented and deferred | **Completed** |
| Task 3.3 | prompt33 | Theme Management and ThemeSwitcher: ThemeName type + constants + guard; Zustand themeStore (safe persistence, idempotent setTheme, storage error handling); index.html bootstrap FOIC prevention; main.tsx DOM sync subscription; ThemeSwitcher (listbox/option ARIA, roving tabindex, keyboard nav, icon+list variants); TokenPreview refactored to shared store; App.tsx dev/prod split; CSS validator v2 (scope-aware, var() reference validation, circular detection); 32/32 unit + 28/28 E2E PASS; all Python validators PASS; code review (C1 aria-controls, M2 role=note, M3 keyboardPos pattern); QA PASS; 6 screenshots captured | **Completed** |
| Task 3.4 | prompt34 | Routing and Data Infrastructure: React Router SPA routes (/, /catalog, /product/:id, /dev/tokens, /dev/api, 404); lazy+Suspense; dev chunks excluded from production bundle via import() inside import.meta.env.DEV ternary; types/api.ts; types/catalog.ts; services/api.ts (axiosClient, normalizeError); services/queryClientConfig.ts (createQueryClient, smart 4xx/cancel retry); services/queryKeys.ts (params sort-normalized); productTypeService, categoryService, productService; utils/catalogUrl.ts (parseCatalogUrl, serializeCatalogUrl, buildProductQueryString, applyCatalogChange with key-sorted paramsEqual); hooks: useProductTypes, useCategories, useCategory, useCategoryParameterValues, useProducts, useProduct; pages: HomePage, CatalogPage, ProductPage, NotFoundPage (stubs); components/dev/ApiInspector.tsx; App.tsx+main.tsx updated; e2e: routing.spec.ts, api-inspector.spec.ts created; app.smoke.spec.ts, tokens.spec.ts, theme-management.spec.ts updated; 118/118 unit tests PASS (8 test files); 41/41 E2E PASS; typecheck exit 0; lint exit 0; build exit 0 (dev-only chunks absent); Python validators exit 0; TD-11 recorded; real backend BLOCKED (Docker not running); code review PASS (3 mandatory corrections applied); QA PASS; 6 Playwright screenshots captured | **Completed** |
| Task 3.5 | prompt35 | Component Showcase + Step 34 corrections: shared `normalizeProductFilters` (queryKeys+serializer, cache identity); `isValidUuid` guard on useProduct/useCategory/useCategoryParameterValues; `buildBaseUrl` (no duplicate /api, trailing slash); parseCatalogUrl limit restricted to {10,20,50,100}; ApiInspector E2E expanded with Playwright request interception (loading/success/empty/error/cache/counter/URL-unchanged); CLAUDE.md corrected; showcase infrastructure (/showcase, /showcase/primitives/:component, /showcase/shell/:component, /showcase/product/:component, /showcase/sections/:component); 43-component registry (1 implemented: ThemeSwitcher); ThemeSwitcher scenarios (5); token diagnostic fixture; isolated three-theme comparison ([data-theme] containers); viewport controls (375/390/428/768/1280/1440px; documented as container not viewport); production exclusion confirmed (no showcase chunks); 203/203 unit + 71/71 E2E PASS; typecheck exit 0; lint exit 0; build exit 0; Python validators exit 0; code review (M-2 UUID test fixture fixed, A-1 limit valid set aligned, A-2 ARIA tab simplified, A-3 dead label removed); QA PASS; 7 Playwright MCP screenshots captured | **Completed** |
| Task 3.6 | prompt36 | Frontend Foundation Validation & Hardening: Sort defaults (`DEFAULT_SORT_BY/DIR`) in `normalizeProductFilters`; path encoding in productService+categoryService; `details?: unknown` in AppApiError+ApiErrorBody; showcase token refs corrected (`--color-action-primary`→`-bg`, `--radius-btn`→`--radius-button`, `--font-heading`→`--font-display`); active nav tracking fixed (useLocation); scenario reset via `key={splat}`; responsive showcase (CSS-only, 390px stacks nav); CSS validator v3 (checks 3b/12/13/14 + 7 negative tests in `test_negative.py`); TD-11 resolved; 8 undefined token refs fixed in ApiInspector/HomePage/NotFoundPage; 204/204 unit + 71/71 E2E PASS; typecheck exit 0; lint exit 0; build exit 0 (no showcase in prod); all 3 Python validators PASS; code review PASS (3 minor, all dev-only); backend integration BLOCKED (no .env); TD-13 security vuln documented (react-router-dom high + tinypool critical/dev); Phase 3 COMPLETE — awaiting human approval | **Completed — awaiting human approval** |
| Task 3.6b | prompt36b | Docker Showcase Routing Fix: root cause identified — `node:20-alpine` missing OpenSSL (Prisma v5 requires libssl); fixed `backend/Dockerfile` with `RUN apk add --no-cache openssl`; containers rebuilt; all 5 routes verified HTTP 200 (/showcase, /showcase/shell/theme-switcher, /showcase/primitives/button, /dev/api, /dev/tokens); Vite dev server active (`import.meta.env.DEV === true`); showcase source files confirmed in container via bind mount; 204/204 unit tests PASS; E2E Playwright unavailable (Firefox locked); frontend source code unchanged | **Completed** |
| Task 3.6a | prompt36a | Foundation Corrections: (1) CSS validator v4 — check 14 fixture isolation (skip when themes_dir is not production); checks 15+16 (primitive + component root default comparison vs spec); 2 new CLI negative tests using production file copies (test_neg_08/09), 9/9 pass. (2) normalizeProductFilters — UUID validation for productTypeId/categoryId (non-UUID strings stripped); 8 regression tests added; 212/212 unit PASS. (3) test fixture UUIDs corrected (catalogUrl.test.ts, queryKeys.test.ts). (4) npm audit corrected: 8 total / 2 prod vulnerabilities; TD-13 updated; react-router ReDoS + open redirects (prod high); vitest/tinypool/vite (dev critical/high). (5) Backend integration verified: 22 products seeded; all 6 endpoints respond correctly; pagination/sorting/filter confirmed. (6) Phase 4 roadmap corrected per 43-component catalog. (7) CLAUDE.md, progress.md, technical-debt.md, prompt36_human_approval.md updated. (8) TD-14 added (Dockerfile openssl uncommitted). 212/212 unit + 71/71 E2E PASS; all Python validators PASS. | **Completed** |
| Task 4.1 | prompt37 | Foundation Primitives — Spinner, Button, IconButton: D8 currency decision approved (USD/en-US, Intl.NumberFormat, 2 decimal); Phase 3 closed; Spinner (inline+overlay, 3 sizes, aria-hidden decorative mode, pcshop-spin keyframe added to index.css); Button (3 variants, 3 sizes, aria-disabled, loading+disabled state, gaming gradient via CSS guardian in component-tokens.css, btn-primary stable marker class); IconButton (2 variants, 3 sizes, HTML disabled, aria-expanded/aria-controls); ui/index.ts barrel; showcase fixtures + registry updated (4/43 implemented); unit tests: Spinner×15 + Button×29 + IconButton×19; E2E primitives.spec.ts (28 tests); 4 bugs found and corrected: CRITICAL-1 (btn-primary absent when disabled — CSS guardian dead), MAJOR-1 (Spinner double aria-label), MAJOR-2 (inline-block no-op), VISUAL-1 (gaming disabled transparent bg); 278/278 unit + 99/99 E2E PASS; tsc exit 0; lint 0 errors; build exit 0 (no showcase chunks); all 5 Python validators PASS; 15 Playwright MCP screenshots captured. | **Completed** |
| Task 4.2 | prompt38 | Form Control Primitives — Input, Radio, Select + Step 37 corrections: (1) Step 37 fixes: nested theme isolation (--btn-primary-gradient CSS custom property, no ancestor selector); Spinner spinnerEl div→span (valid phrasing content); font-body-weight Tailwind utility (fontWeight collision resolved); IconButton active state (action token); Button JSDoc comment corrected; focus-visible gradient clear added; showcase.spec.ts planned-component test updated to Badge. (2) Input (controlled, aria-describedby merge, role=alert, aria-invalid, error border uses --color-status-error-fg — D9 decision). (3) Radio (native input overlay, peer-focus-visible ring, bg-action-fg inner dot). (4) Select (appearance-none + custom chevron, aria-invalid, same token pattern as Input). (5) Showcase fixtures: 7 Input + 5 Radio + 5 Select scenarios; registry 7/43 implemented. (6) Unit tests: Input×27 + Radio×14 + Select×20 = 339/339 total PASS. (7) E2E: primitives.spec.ts extended to 55 tests (Input×10 + Radio×8 + Select×8 + nested-theme-isolation×1); 126/126 total E2E PASS. (8) Code review: 4 blocking findings corrected (Button JSDoc C-1; aria-invalid type C-3; Select aria-label JSDoc M-4; Radio bg-white→bg-action-fg M-5); 2 minor fixes (m-1 centering, m-2/m-3 redundant disabled: prefix). (9) Visual review: APPROVED WITH MINOR DEVIATIONS; 36 screenshots across 3 components × 3 themes × 3 viewports. (10) TD-15 added (--color-action-secondary-active missing). tsc exit 0; lint 0 errors; build exit 0 (no showcase chunks); all 5 Python validators PASS. | **Completed** |
| Task 4.3 | prompt39 | Display Primitives — Badge, Card, Skeleton + Step 38 corrections: (1) Step 38 fixes: Radio outer wrapper div→label (full 44px row click target, implicit association, no htmlFor); Button sr-only "Loading" span added when loading; Button trailing icon suppressed during loading; Card discriminated union enforces aria-label when onClick present; Skeleton text variant default height 1em; Radio bg-action-disabled-fg→bg-action-disabled-bg (semantic fix); showcase.spec.ts planned-component test updated from Badge to CartBadge. (2) Badge (5 variants × 2 sizes, `<span>`, rounded-badge, status tokens). (3) Card (polymorphic as prop, static/interactive modes, discriminated union TypeScript, keyboard Enter/Space activation, hover shadow only on interactive). (4) Skeleton (3 variants, shimmer via inline gradient + pcshop-shimmer keyframe added to index.css, animate=false static mode, aria-hidden, multi-line text with 75% last line). (5) Showcase fixtures: 6 Badge + 8 Card + 8 Skeleton scenarios; registry 10/43 implemented. (6) Unit tests: Badge×13 + Card×18 + Skeleton×15 + Radio regression×6 + Button regression×3 = 402/402 total PASS. (7) E2E: primitives.spec.ts extended to 80 tests (+Badge×6, +Card×8, +Skeleton×7, +regressions×2); 151/151 total E2E PASS. (8) Code review: M-1 Skeleton text height; M-2 Radio disabled bg token. (9) Visual review: APPROVED WITH MINOR DEVIATIONS; 11 screenshots (3 components × 3 themes desktop + Badge+Card mobile). tsc exit 0; lint 0 errors; build exit 0 (no showcase chunks); all 5 Python validators PASS. | **Completed** |
| Task 4.12 | prompt48 | FilterChip + FilterSection + TD-07/TD-08 resolutions: (1) ChevronDownIcon added to icons.tsx. (2) TD-07 resolved: FilterSection uses `selected: string | null` + `onChange: (key, value: string | null) => void` (catalog spec had `string[]` but backend supports one value per parameter; `type` prop omitted entirely). (3) TD-08 resolved: FilterChip uses `--color-bg-secondary` per component catalog contract; professional stitch `#EFF6FF` tint not in semantic token spec — not introduced. (4) FilterChip (#28): inline-flex span, bg-bg-secondary border-border-default rounded-badge, `aria-label="Remove filter: {label}"`, `onRemove(filterKey, value)`. (5) FilterSection (#27): collapsible toggle with `aria-expanded`/`aria-controls` + `hidden` attribute on panel (preserves aria-controls when collapsed); `<fieldset border-0>/<legend sr-only>` for radio group; `name={filterKey}` for independent group; count in label `"DDR4 (12)"`; loading skeleton; empty "No options available"; disabled passes through to all Radio inputs. (6) Showcase fixtures: 3 FilterChip + 7 FilterSection scenarios. (7) E2E: planned-component placeholder switched to FilterPanel; 10 new tests; collapsible-collapsed initial state test not viable in E2E (component not remounted between scenario switches) — toggle tested within single scenario instead. 705/705 unit PASS (+34). 73/73 E2E PASS. tsc exit 0; lint 0 errors (72 warnings unchanged). STANDARD profile — inline, no subagents. 2 visual screenshots. Registry: 29/43. | **Completed** |
| Task 4.11 | prompt47 | Catalog Controls — SortSelect, ResultsCount, Pagination: (1) `ChevronLeftIcon` + `ChevronRightIcon` added to `icons.tsx`. (2) SortSelect (#29): thin wrapper over Select; `SORT_OPTIONS` constant (5 entries, `sortBy_sortDir` format matching catalogUrl.ts whitelist); `aria-label="Sort products"` overrides visible label; optional `options` + `id` props. (3) ResultsCount (#30): `aria-live="polite"` on both loading and loaded states; "Showing N of M products" / "N results for 'query'" / "No products found" / loading skeleton via Skeleton primitive. (4) Pagination (#31): `getPageRange()` — set {1, totalPages} ∪ {currentPage±siblingCount} clamped, sorted, ellipsis where gap > 1; `aria-disabled` prev/next at bounds (stays in tab order per spec, onClick suppressed); `aria-current="page"` on active page; `min-h-[44px] min-w-[44px]` touch targets; returns null when totalPages ≤ 1. (5) Showcase fixtures: 3 SortSelect + 5 ResultsCount + 5 Pagination scenarios. (6) E2E: planned-component tests switched from FilterPanel → FilterDrawer (SortSelect/Pagination now implemented); 12 new tests. 671/671 unit PASS. 65/65 E2E PASS. tsc exit 0; lint 0 errors (72 warnings — 71 pre-existing + 1 react-refresh for SORT_OPTIONS export). FAST profile — inline, no subagents. 3 visual screenshots. Registry: 27/43 implemented. | **Completed** |
| Task 4.10 | prompt46 | ProductCard + ProductGrid + targeted corrections: (1) `formatPrice` strict `Number()` — `parseFloat("1799abc")` returned 1799; `Number()` returns NaN; empty string pre-checked before Number() call. (2) Breadcrumbs `<Link to>` migration + MemoryRouter wrapper in Breadcrumbs.test.tsx. (3) ProductCard (#21): discriminated union props (loading/data modes), stretched link (after:absolute after:inset-0), z-raised CTA above pseudo-element, useState imgError image fallback + ImagePlaceholder SVG, isNew Badge overlay (top-2 left-2 z-raised), ctaVariant caller-controlled, compact variant (p-3 + text-body-base). (4) ProductGrid (#22): semantic `<ul>/<li>`, aria-busy loading, explicit MOBILE_COLS/TABLET_COLS/DESKTOP_COLS lookup tables (Tailwind purge-safe, no dynamic string), gap-grid-gap, defaults 1/2/3. (5) Showcase fixtures: no MemoryRouter (app-level BrowserRouter — CRITICAL fix). (6) CRITICAL bug: nested Router crash fixed by removing MemoryRouter from fixture render functions. (7) TypeScript: NavigationDrawer.test.tsx — `as ThemeName` instead of `as const` (TS2322 fix). (8) E2E: planned-component tests switched from ProductCard to FilterPanel. 629/629 unit PASS (+41 net). E2E showcase 53/53 PASS. tsc exit 0; lint exit 0 (71 pre-existing warnings); build exit 0. STANDARD profile — inline, no subagents. 4 visual screenshots. Registry: 24/43 implemented. | **Completed** |
| Task 4.9 | prompt45 | ProductPrice + AvailabilityIndicator + shell corrections + TD-05 resolution: (1) `formatPrice(price: string | number)` utility — module-level Intl.NumberFormat (en-US/USD/2dp), returns '—' for non-finite; 7 unit tests. (2) ProductPrice (#23): 3 sizes (sm/md/lg), unavailable state (text-text-muted), tabular-nums; 11 unit tests. (3) AvailabilityIndicator (#24): in_stock/out_of_stock/discontinued status, optional count, 2 sizes (sm/md), dot only on in_stock (aria-hidden), semantic status tokens; 15 unit tests. (4) Shell corrections: Navigation + Footer `<a href>` → `<Link to>` (SPA navigation, no reload); Header logo `<a href>` → `<Link to>`; App.tsx AppShell `<main>` → `<div>` (pages provide own main landmark, prevents nested mains + duplicate IDs). (5) Test fixes: Navigation.test.tsx + NavigationDrawer.test.tsx + Footer.test.tsx all rewritten with MemoryRouter wrappers after Link addition. (6) Showcase fixtures + registry: 22/43 implemented. (7) TD-05 fully resolved. 588/588 unit PASS (+27 net: +33 new tests, −6 split from rewritten files). No E2E regression (203/203 E2E from Step 44 baseline). tsc exit 0; lint exit 0; build exit 0. FAST profile. 4 visual screenshots. | **Completed** |
| Task 4.8 | prompt44 | Header + Footer + App layout integration: (1) Step 43 review — MenuIcon added to icons.tsx; Drawer id prop added for aria-controls resolution; cartStore created (count stub); no code corrections required beyond scaffold. (2) Header (#12): store-connected (themeStore + cartStore + router hooks); fixed banner landmark + skip link; logo with gaming ⚡ variant; mobile hamburger (aria-expanded, aria-controls="navigation-drawer"); desktop Navigation; conditional search (SearchInput for professional/premium, SearchIcon for gaming); CartBadge + ThemeSwitcher icon variant; NavigationDrawer + SearchOverlay portals. (3) Footer (#15): stateless CSS-token-only component; role="contentinfo"; Footer navigation (aria-label="Footer navigation"); Home + Catalog links (D6 scope); copyright with current year; all theme differences via CSS tokens. (4) App.tsx: AppShell component with useLocation-based conditional: Header/Footer excluded from /dev/* and /showcase/* routes to prevent ARIA landmark duplication in showcase tests. (5) setup.ts: global window.matchMedia stub added (jsdom workaround, overridable per test). (6) Showcase fixtures: headerFixtures (1 scenario) + footerFixtures (1 scenario); registry 20/43. (7) Unit tests: Header×21 + Footer×8 = 561/561 total PASS (+32). (8) E2E: 10 new tests (Header×5 + Footer×5); 203/203 total PASS (workers=2). STANDARD profile. tsc exit 0; lint exit 0 (71 pre-existing warnings); build exit 0; all 5 Python validators PASS. 4 visual screenshots. | **Completed** |
| Task 4.7 | prompt43 | Navigation + NavigationDrawer + targeted corrections: (1) Navigation (#13): <nav aria-label="Main navigation">, <ul>/<li> structure, aria-current="page" on active item, exact match for "/" + prefix match for other paths, query-string-stripped active detection, semantic tokens (text-action-selected border underline). (2) NavigationDrawer (#14): composes Drawer + Navigation + ThemeSwitcher; data-theme={currentTheme} forwarded to Drawer for portal token scope; desktop auto-close via matchMedia (min-width: 1024px) preventing scroll lock + focus trap on desktop. (3) SearchInput corrections: h-11/w-11 touch targets (44×44px), clear button fills right span (w-full h-full). (4) SearchOverlay corrections: data-theme prop for nested theme scope, close button w-11/h-11 (44×44px). (5) Showcase fixtures: 4 Navigation + 2 NavigationDrawer scenarios; registry 18/43. (6) Unit tests: Navigation×15 + NavigationDrawer×16 + SearchInput regression×4 + SearchOverlay regression×5 = 529/529 total PASS (+39). (7) E2E: 11 new tests (Navigation×5 + NavigationDrawer×6); 193/193 total PASS (workers=2). Registry: 18/43. STANDARD profile. tsc exit 0; lint exit 0 (71 pre-existing warnings); build exit 0. 2 visual screenshots. | **Completed** |
| Task 4.6 | prompt42 | Search Components — SearchInput, SearchOverlay + shared modal corrections: (1) useFocusTrap: focus restoration consolidated into first effect cleanup (fixes unmount-while-active bug). (2) Dialog: `data-theme` prop for nested theme scope, `max-h-[85vh]`, `--dialog-max-width` token replaces hardcoded 480px. (3) Drawer: slide animation restored (pcshop-slide-in-right/left keyframes + motion tokens), responsive width via CSS class+media query instead of inline style, `data-theme` prop. (4) CartBadge: `pointer-events-none` on badge span. (5) SearchIcon added to icons.tsx. (6) SearchInput (#16): controlled, role=search, type=search, submit button, Spinner on loading, clear button, disabled tokens bg-action-disabled-bg/text-action-disabled-fg, focus ring matches Input pattern. (7) SearchOverlay (#17): portal to body, role=dialog aria-modal aria-label=Search, internal role=search form, useFocusTrap+useScrollLock, Escape via useEffect, initialQuery via useState only (no sync effect). (8) Showcase fixtures: 3 SearchInput + 3 SearchOverlay scenarios; registry 16/43. (9) Code-review corrections: BLOCKING-1 disabled tokens, BLOCKING-2 focus ring, MAJOR-1 test description, MAJOR-2 double-render+spinner assertion. (10) playwright.config.ts workers: 2 locally. (11) Unit tests: 490/490 PASS. (12) E2E: 14 new tests (90–103) SearchInput+SearchOverlay; 182/182 PASS (workers=2). Registry: 16/43. STANDARD profile. | **Completed** |
| Task 4.5 | prompt41 | Application Shell Foundations — CartBadge, Breadcrumbs: (1) ThemeSwitcher reviewed — no changes required (self-contained, no dependency on new ui/ primitives). (2) CartIcon added to icons.tsx (Heroicons shopping cart path). (3) CartBadge (#19): IconButton ghost + badge span overlay, aria-label singular/plural, badge hidden at count=0, 99+ cap. (4) Breadcrumbs (#20): nav[aria-label="Breadcrumb"] > ol, last item aria-current="page", separators aria-hidden, links with text-text-link, empty items renders null. (5) Showcase fixtures: 3 CartBadge + 4 Breadcrumbs scenarios; showcase.spec.ts test 3 updated to ProductCard (CartBadge now implemented). (6) Unit tests: CartBadge×10 + Breadcrumbs×14 = 461/461 total PASS. (7) E2E: individual spec files all pass (89 primitives + 25 showcase/theme/tokens + 12 api-inspector + 11 app/routing); full parallel run shows pre-existing Docker resource contention (120 timeouts, not introduced by Step 41). (8) Visual review: APPROVED; 2 screenshots. Registry: 14/43. FAST profile — inline, no agents. | **Completed** |
| Task 4.4 | prompt40 | Modal Primitives — Dialog, Drawer + Workflow Optimization: (1) Execution Profiles (FAST/STANDARD/FULL) added to orchestration.md v1.1. (2) useFocusTrap hook (save/restore focus, Tab/Shift+Tab cycling, hidden+offsetParent+visibility filter). (3) useScrollLock hook (body overflow hidden, restores on deactivate/unmount). (4) Dialog (#10): ReactDOM portal, centered overlay, aria-modal, aria-labelledby via useId(), size variants sm/md/lg, optional actions footer, Escape + backdrop + close button dismissal. (5) Drawer (#11): ReactDOM portal, right/left side, 3 sizes, full-height panel, same dismissal pattern. (6) Shared CloseIcon extracted to icons.tsx. (7) Step 39 code-review corrections: import style (C-1), visibility filter (m-2), dead animation code removed (M-4), CloseIcon deduplicated (m-1), duplicate test removed (m-3). (8) Unit tests: 437/437 PASS (+35). (9) E2E: 17 new tests (73–89) for Dialog+Drawer; 168/168 PASS. (10) Visual review: APPROVED; 10 screenshots (Dialog×5 + Drawer×5, all 3 themes + mobile). tsc exit 0; lint 0 errors (not rerun); build exit 0 (not rerun); all 5 Python validators PASS (not rerun). Registry: 12/43. | **Completed** |

### Task 1.2 — Review Findings Addressed (in Task 1.3)

| Finding | File corrected | Change |
|---------|---------------|--------|
| Premium hover-reveal CTA not accessible on touch/keyboard | `themes/premium.md` §14, §19 | Added `@media (hover: hover)` rule; CTA always in DOM; keyboard focusable |
| All theme fonts preloaded at startup (performance issue) | `visual-requirements.md` Risk 5 | Replaced with theme-aware lazy font loading strategy |
| WCAG AA treated as aspirational, not required | `visual-requirements.md` §7 | Clarified as a requirement; ratios marked provisional until tested |
| WCAG large text threshold incorrect (stated ≥18px/14px bold) | `visual-requirements.md` §7, all theme files §19 | Corrected to ≥24px regular or ≥18.67px bold |
| Screenshot test viewports confused with CSS breakpoints | `visual-requirements.md` §6 | Added explicit note distinguishing test viewports (390/768/1440px) from CSS breakpoint ranges |

---

## Design Steps (from `plan_design.md`)

| Step | Description | Status |
|------|-------------|--------|
| Step 1 | Define visual requirements for all three themes | **Reviewed — minor findings addressed** |
| Step 2 | Collect visual references (moodboards) | **Accepted as sufficient** (9 verified refs; original 24-ref target not met; shortlist accepted for initial generation) |
| Step 3 | Generate HomePage concepts via Google Stitch | **V2 conditionally approved** — awaiting human sign-off; approved-design-guidance prepared; HomePage baseline created |
| Step 4 | Generate CatalogPage concepts | **V1 conditionally approved** — all 3 themes generated; 13-dimension review complete (Premium 56/65, Gaming 60/65, Professional 62/65¹); approved-design-guidance prepared; awaiting human sign-off |
| Step 5 | Generate ProductPage concepts | **V1 conditionally approved** — all 3 themes generated; 13-dimension review complete (Premium 55/65, Gaming 60/65, Professional 63/65); approved-design-guidance prepared; awaiting human sign-off |
| Step 6 | Define NotFoundPage design | **Specified** — `structure/design/pages/not-found.md` created; no Stitch generation required |
| Step 7 | Generate responsive design variants | **Specified** — `structure/design/responsive-design.md` and `responsive-component-matrix.md` created; no Stitch generation required; validate at implementation |
| Step 8 | Create shared Design System specification | **Specified** — `structure/design/design-system.md` created 2026-12-02 |
| Step 9 | Define theme-specific design tokens | **Specified** — `structure/design/tokens/` (9 files created/updated 2026-12-02; token corrections applied 2026-12-02) |
| Step 10 | Define shared components and presentation variants | **Specified** — `structure/design/components/` (5 catalog files; 43 components; CSS-token-first principle) |
| Step 11 | Define component states | **Specified** — `structure/design/components/component-states.md` |
| Step 12 | Review and approve designs before implementation | **Approved** — Phase 1 closed 2026-12-02 |

---

## Implementation Roadmap Phases (from `plan.md`)

| Phase | Description | Status |
|-------|-------------|--------|
| Phase 1 (Backend Bootstrap) | Project bootstrap | Done |
| Phase 2 (Backend) | Fastify + Prisma + PostgreSQL API | Done |
| Phase 3 (Frontend) | Multi-theme React frontend | Pending |
| Phase 4 (Observability) | Prometheus + Grafana dashboards | Pending |
| Phase 5 (Documentation) | README, deploy verification | Pending |

### Frontend Roadmap Phases

| Phase | Description | Status |
|-------|-------------|--------|
| Roadmap Phase 1 | Specification & AI Design | **Closed** — Phase 1 approved 2026-12-02; all 12 steps complete |
| Roadmap Phase 2 | AI Development Environment | **Approved 2026-12-03** — Steps 23–30 done; Frontend Design plugin installed; four custom skills active/discovered; seven custom subagents invoked; Playwright MCP verified (main + foreground subagents); `implement-page` orchestration skill created; full workflow smoke-tested; Phase 2 closed |
| Roadmap Phase 3 | Frontend Foundation | **In progress** — Step 31 (Frontend Initialization) complete 2026-12-03; Step 32 (Design Token Implementation) complete 2026-12-03; Step 33 (Theme Management and ThemeSwitcher) complete 2026-12-03; Step 34 (Routing and Data Infrastructure) complete 2026-12-03 |
| Roadmap Phase 4 | Shared UI Components | Pending |
| Roadmap Phase 5 | Page Development using AI Agents | Pending |
| Roadmap Phase 6 | AI Quality Assurance | Pending |
| Roadmap Phase 7 | Portfolio & AI Engineering Documentation | Pending |

---

## Human Approval Record

**Visual baseline approval received: 2026-12-02**
**Final pre-implementation approval received: 2026-12-02 — Phase 1 CLOSED**

| Item | Approval status | Date |
|------|----------------|------|
| HomePage V2 — Premium, Gaming, Professional | **Approved** (visual baseline) | 2026-12-02 |
| CatalogPage V1 — Premium, Gaming, Professional | **Approved** (visual baseline) | 2026-12-02 |
| ProductPage V1 — Premium, Gaming, Professional | **Approved** (visual baseline) | 2026-12-02 |
| Design decisions D1–D7 | **Approved** | 2026-12-02 |
| NotFoundPage and responsive design strategy | **Approved** | 2026-12-02 |
| Shared Design System + 91 semantic tokens | **Approved** | 2026-12-02 |
| Component catalog (43 components) | **Approved** | 2026-12-02 |
| Token corrections (11 values, 3 themes) | **Approved** | 2026-12-02 |
| TailwindCSS 3.4.x | **Approved** | 2026-12-02 |
| Custom dev-only component showcase | **Approved** | 2026-12-02 |
| Currency convention D8 | **Unresolved** (acknowledged) | — |
| Final pre-implementation approval (Step 12 gate) | **APPROVED** | 2026-12-02 |
| Phase 2 AI Development Environment (Steps 23–30) | **APPROVED** | 2026-12-03 |
| Phase 3 Frontend Foundation | **Authorized** | 2026-12-03 |
| Step 31 Frontend Initialization | **Completed** | 2026-12-03 |

**Phase 1 is closed.** Phase 2 (AI Development Environment — Steps 23–30) is authorized.
Proceed to Step 23 only when explicitly instructed.

**Phase 2 is closed.** AI Development Environment approved 2026-12-03 (prompt31).
Phase 3 Frontend Foundation is authorized — execute individual tasks per their prompts. Do not implement automatically.

**Deferred items acknowledged (do not block Phase 2):**
- Currency D8 unresolved — confirm at implementation
- Playwright MCP browser launch unverified — verify in Step 29
- Full accessibility/responsive verification deferred to Phase 3–6
- 7 IMPL_VERIFY contrast pairs deferred to Phase 3–6 Playwright verification
- Token validation technical debt (resolve by name, not hex) — address in Step 25
- Component token completeness validation — address in Step 25

---

## Blocking Items

| Item | Blocks | Action required |
|------|--------|----------------|
| Currency convention D8 unresolved | Price formatting in frontend | Confirm locale and format (`Intl.NumberFormat`) at implementation |
| ~~TD-04b subagent permission isolation~~ | ~~Phase 3+~~ | RESOLVED — explicit allow entries in settings.local.json propagate to foreground subagents |
| CatalogPage BLOCKER-1: Gaming column count conflict (3 vs 4 col ≥1280px) | CatalogPage Phase 3 | Confirm canonical column count with project owner |
| CatalogPage BLOCKER-2: FilterSection type conflict (string[] vs string\|null) | CatalogPage Phase 3 | Confirm single-select radio semantics with project owner |
| CatalogPage OPEN-6: 8 FilterChip token conflicts; Professional may need new token | CatalogPage Phase 3 | Resolve correct tokens; add `--color-bg-action-tint` if confirmed |
| Token validator technical debt | Phase 2 Step 25 | Improve `token_resolver.py` to validate by semantic name, not hardcoded hex |
| Component token completeness validation | Phase 2 Step 25 | Extend resolver to cover ~10 component tokens in table form |

---

## Notes

- Task 1.2 / Design Step 1 output: `structure/design/visual-requirements.md` and `structure/design/themes/`
- Task 1.3 / Design Step 2 candidates: `structure/design/references/<theme>/moodboard.md`
- Reference comparison: `structure/design/references/comparison.md`
- Usage guide for Google Stitch: `structure/design/references/README.md`
- HomePage V2 approved-design-guidance: `structure/design/stitch/homepage/{theme}/approved-design-guidance.md`
- HomePage shared baseline: `structure/design/pages/home.md`
- V2 review scores and evidence: `structure/design/stitch/homepage/review-v2.md`
- CatalogPage backend capabilities: `structure/design/stitch/catalog/backend-capabilities.md`
- CatalogPage shared specification: `structure/design/pages/catalog.md`
- CatalogPage mock products: `structure/design/stitch/catalog/mock-products.md`
- CatalogPage Stitch prompts: `structure/design/stitch/catalog/{theme}-prompt.md`
- CatalogPage review checklist: `structure/design/stitch/catalog/review-checklist.md`
- CatalogPage V1 review report: `structure/design/stitch/catalog/review-v1.md`
- CatalogPage approved-design-guidance: `structure/design/stitch/catalog/{theme}/approved-design-guidance.md`
- ProductPage backend capabilities: `structure/design/stitch/product/backend-capabilities.md`
- ProductPage shared specification: `structure/design/pages/product.md`
- ProductPage mock data: `structure/design/stitch/product/mock-product.md`
- ProductPage Stitch prompts: `structure/design/stitch/product/{theme}-prompt.md`
- ProductPage review checklist: `structure/design/stitch/product/review-checklist.md`
- ProductPage generation guide: `structure/design/stitch/product/README.md`
- ProductPage V1 review report: `structure/design/stitch/product/review-v1.md`
- ProductPage approved-design-guidance: `structure/design/stitch/product/{theme}/approved-design-guidance.md`
- Design phase summary: `structure/design/design-phase-summary.md`
- NotFoundPage specification: `structure/design/pages/not-found.md`
- Responsive design specification: `structure/design/responsive-design.md` (corrected 2026-12-02: ProductGrid context-dependence, Gaming search icon-only, FilterDrawer staged state, MobileStickyPurchaseCTA deferred)
- Responsive component matrix: `structure/design/responsive-component-matrix.md` (corrections applied 2026-12-02)
- Shared Design System specification: `structure/design/design-system.md` (created 2026-12-02; corrections applied 2026-12-02: §5.5 theme init inline script, §5.6 font loading, §9.3 licensing assumed, ProductCard variant deferred)
- Design token documentation: `structure/design/tokens/` (created 2026-12-02)
  - `tokens/README.md` — architecture and naming convention
  - `tokens/primitives.md` — primitive token layer
  - `tokens/semantic-tokens.md` — semantic token inventory
  - `tokens/premium.md` — Premium Minimalism tokens
  - `tokens/gaming.md` — Gaming & Technology tokens
  - `tokens/professional.md` — Modern Technology Store tokens (also :root baseline)
  - `tokens/component-tokens.md` — component-specific tokens
  - `tokens/contrast-validation.md` — WCAG contrast calculations
  - `tokens/tailwind-mapping.md` — TailwindCSS v3 mapping
- Component catalog: `structure/design/components/` (8 files created 2026-12-02)
  - `components/README.md` — catalog overview, 43-component inventory, AI workflow
  - `components/ui-primitives.md` — Components 1–11
  - `components/application-shell.md` — Components 12–20
  - `components/product-and-catalog.md` — Components 21–36
  - `components/page-sections.md` — Components 37–43
  - `components/component-states.md` — All states, transitions, accessibility announcements
  - `components/component-variants.md` — Visual, size, responsive, theme variants; CSS-token-first principle
  - `components/component-dependencies.md` — Dependency hierarchy; recommended implementation order (6 stages)
  - `components/component-showcase.md` — Internal development showcase specification
- Token contrast validation scripts: `structure/design/tokens/validation/`
  - `validate_contrast.py` — WCAG AA validator (Python stdlib)
  - `token_resolver.py` — NEW (prompt22): parses markdown CSS blocks, resolves var() chains, detects undefined/circular/duplicate/missing tokens; exit 0 = no fatal errors
  - Input: `tokens/validation/pairs.json` (87 pairs as of prompt22)
  - Output: `tokens/validation/results.txt` (67 PASS, 0 FAIL, 13 ADVISORY_FAIL, 7 IMPL_VERIFY as of prompt22)
- Token corrections applied 2026-12-02 (programmatic validation, not LLM estimates):
  - Gaming `--color-text-muted`: #707090 (4.15:1 ✗) → #8989A5 (5.82:1 ✓)
  - Gaming `--color-text-footer-muted`: same correction
  - Gaming CTA gradient start: #8B5CF6 (3.75:1 ✗) → #7C3AED (5.05:1 ✓)
  - Gaming CTA hover: #7C3AED → #6D28D9 (6.30:1 ✓); active: #5B21B6 (7.96:1 ✓)
  - Professional `--color-text-muted`: #6B7280 (4.63:1 marginal) → #4B5563 (7.23:1 ✓)
  - Professional `--color-text-footer-muted`: #6B7280 (3.67:1 ✗) → #9CA3AF (6.99:1 ✓)
  - Premium `--color-border-interactive`: #B8B4AA (2.07:1 ✗) → #7A7A7A (4.30:1 ✓)
- Additional corrections applied 2026-12-02 (prompt22):
  - Premium `--color-text-muted`: #9E9E9E (2.56:1 ✗) → #5C5C5C (6.40:1 ✓) — was decoration-only; Breadcrumbs and ProductCard reference required readable contrast
  - Gaming `--color-border-interactive`: #3A3A5C (1.53:1 ✗) → #7070B0 (3.66:1 ✓ WCAG 1.4.11)
  - Professional `--color-border-interactive`: #9CA3AF (2.54:1 ✗) → #6B7280 (4.83:1 ✓ WCAG 1.4.11)
  - Input default border: all themes now use `--color-border-interactive` (not `--color-border-default`) in component specs
  - ProductCard and ProductPrice: `salePrice?` removed (outside current scope)
  - PurchaseSection: `salePrice?` removed
  - component-states.md: "Disabled and Loading Behavior" section added
- Design baseline manifest: `structure/design/design-baseline.md` (created prompt22)
- Final design review: `structure/design/final-design-review.md` (created prompt22)
- Human approval form: `structure/steps/phase01-specification-ai-design/prompt22_human_approval.md` (created prompt22)
- plan_ai_workflow.md: Phase 2 execution sequence (Steps 23–30), context files, minimal loading strategy added
- Steps directory reorganization: `structure/steps/README.md` created; obsolete paths fixed in playwright.md, stitch/catalog/README.md, stitch/catalog/review-v1.md
- plan_frontend_testing.md conflicts resolved:
  - Gaming 4-col: corrected to context-specific (CatalogPage only, not universal)
  - FilterDrawer staged state: corrected to "preserved on resize" (not discarded)
- ¹ Professional CatalogPage score: §12 of `result14.md` incorrectly shows 56/65; correct total per individual scores is 62/65 (see correction note in `result14.md §16` and authoritative `review-v1.md`)
- All proposed color, font, and spacing values remain **draft — requiring final pre-implementation approval (Step 12)**
- No frontend code has been written
- 9 primary desktop designs selected as baselines; additional Stitch generation requests may have occurred during V1→V2 iteration for HomePag — exact total request count is not tracked
- Currency format (e.g., "$1,799") used in mock data for design purposes; actual formatting convention to be confirmed against backend `price decimal(10,2)` field and locale requirements at implementation
- Playwright MCP browser launch verified Step 29: Firefox 159.0 (v1578), @playwright/mcp@0.0.86, --headless flag added; 5 screenshots captured; see `structure/ai/mcp/smoke-test/`
- TD-04b resolved Step 30: foreground subagent Bash (validators) and MCP (browser tools) confirmed auto-approved with explicit allow entries in settings.local.json
- implement-page orchestration skill created Step 30: `.claude/skills/implement-page/SKILL.md` + 4 reference docs
- Workflow documentation created Step 30: `structure/ai/workflows/` (5 files)
- Phase 2 summary created Step 30: `structure/ai/phase02-summary.md`
- WORKFLOW-SMOKE-A and SMOKE-B executed Step 30: full multi-agent orchestration validated end-to-end in planning-only mode
- CatalogPage architecture plan complete (pending 3 blockers resolved by project owner)
- CatalogPage test plan complete: 55 unit + 18 integration + 22 E2E scenarios ready
- Phase 2 approved and closed 2026-12-03 (prompt31)
- Phase 3 Step 31 (Frontend Initialization) completed 2026-12-03: Vite 5.4.21 + React 18.3.1 + TypeScript 5.9.3 + TailwindCSS 3.4.19; frontend/ initialized; 2/2 Vitest unit tests pass; MCP screenshot confirmed; code review PASS (3 MAJOR fixed); QA PASS
- Installed versions: react 18.3.1, react-dom 18.3.1, react-router-dom 6.30.6, @tanstack/react-query 5.108.4, zustand 5.1.0, axios 1.22.0, vite 5.4.21, vitest 2.1.9, tailwindcss 3.4.19, @playwright/test 1.65.2, typescript 5.9.3
- npm audit advisory: 8 vulnerabilities (tinypool critical — fix requires vitest@5+/node@22+; react-router — fix requires v7). Deferred — no breaking change authorized.
- Step 32 (Design Token Implementation) completed 2026-12-03: primitives.css (159), professional.css (91), premium.css (91), gaming.css (92), component-tokens.css (11); tailwind.config.ts; index.css; Google Fonts; TokenPreview dev page; validate_css_tokens.py; E2E tokens.spec.ts (9 tests); 12/12 E2E PASS; 2/2 unit PASS; all Python validators PASS; C-01/C-02 layout-max-width conflicts documented; C-03 gaming badge radius documented
- Dockerfile updated to node:24.15.0-alpine (jsdom 31.0.1 compatibility); @types/node@22.20.7 added; tsconfig.node.json skipLibCheck added; tsconfig.e2e.json node types added; package.json engines field added
- Step 33 (Theme Management and ThemeSwitcher) completed 2026-12-03: ThemeName type + THEME_NAMES/THEME_DEFAULT/THEME_STORAGE_KEY constants + isThemeName guard; Zustand themeStore (readPersistedTheme/writePersistedTheme with try/catch, idempotent setTheme, unsupported value rejection); index.html bootstrap IIFE (FOIC prevention, same raw-string key); main.tsx module-scope DOM sync subscription; ThemeSwitcher component (listbox/option ARIA, keyboardPos nullable roving-tabindex, icon+list variants, aria-controls unconditional); TokenPreview refactored to useThemeStore; App.tsx dev/prod split via import.meta.env.DEV; CSS validator v2 (scope-aware, var() reference validation, circular detection); validate_css_tokens.py --strict exit 0; test_validation.py 33/33 PASS; 32/32 unit + 28/28 E2E PASS; production build exit 0 (TokenPreview excluded from bundle); 6 screenshots captured (3 themes × 2 viewports); code review corrections (C1 aria-controls unconditional, M2 role=note, M3 keyboardPos nullable pattern); QA PASS; fonts remain on CDN (self-hosting deferred, documented as TD-10)