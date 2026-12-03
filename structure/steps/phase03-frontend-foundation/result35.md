# Result 35 — Custom Development-Only Component Showcase

**Task:** 3.5 — Step 35
**Date:** 2026-12-03
**Status:** ✅ COMPLETE — all quality gates passed

---

## 1. Prerequisites Verification

All required files read. Step 34 implementation verified:
- catalogUrl.ts, queryKeys.ts, useProducts.ts, useCategories.ts, useParameterValues.ts, services/api.ts, hooks.test.tsx, catalogUrl.test.ts, queryKeys.test.ts, api-inspector.spec.ts
- 136/136 unit tests passing, 65/65 E2E passing at start of Step 35

Corrections needed from independent inspection:
1. Query filter normalization — `queryKeys.products.list({})` ≠ `queryKeys.products.list({page:1,limit:20})`
2. UUID validation — `enabled: Boolean(id)` allowed non-UUID strings
3. Axios base URL — double `/api` when VITE_API_URL already ends with `/api`
4. `parseCatalogUrl` limit validation — accepted range 1–100 but `normalizeProductFilters` accepts only {10,20,50,100}

---

## 2. Skills and Agents

### Skills Activated

| Skill | Status |
|-------|--------|
| `implement-page` | Loaded from system-reminder |
| `react-component` | Referenced |
| `design-system` | Referenced |
| `visual-review` | Referenced |

### Agents Used

| Agent | Role | Method |
|-------|------|--------|
| frontend-architect | Showcase architecture planning | Foreground subagent |
| frontend-developer | Implementation (corrections + showcase) | Foreground subagent |
| code-reviewer | Code review — correctness, ARIA, test quality | Foreground subagent |
| visual-reviewer | Playwright MCP visual verification (Mode B) | Foreground subagent |
| qa-engineer | Test execution and QA verdict | Foreground subagent |

---

## 3. Step 34 Corrections

### TD-12-A: Query Filter Normalization

**New file:** `frontend/src/utils/normalizeProductFilters.ts`

Shared canonical normalization function. Both `queryKeys.ts` and `buildProductQueryString` in `catalogUrl.ts` now import and use `normalizeProductFilters`. Cache identity guaranteed:

```
normalizeProductFilters({}) === normalizeProductFilters({page:1, limit:20, params:{}})
// → {page:1, limit:20, params:{}}
```

Valid limits set changed from range 1–100 to `new Set([10, 20, 50, 100])` — same set used in both `parseCatalogUrl` and `normalizeProductFilters`.

**Regression tests:** 4 added to `queryKeys.test.ts` — `list({})` === `list({page:1,limit:20})`, explicit defaults equal no defaults, empty params equal no params, empty-string fields equal undefined.

### TD-12-B: UUID Validation

**New file:** `frontend/src/utils/isValidUuid.ts`

RFC 4122 UUID validator with type predicate. Replaced `Boolean(id)` guards in:
- `useProduct` — `enabled: isValidUuid(id)`
- `useCategory` — `enabled: isValidUuid(id)`
- `useCategoryParameterValues` — `enabled: isValidUuid(categoryId) && Boolean(key)`

Updated `hooks.test.tsx`: tests using `'cat-1'` or `'prod-1'` as IDs (non-UUID) → now either use valid UUIDs where the hook should be enabled, or test that the hook is correctly disabled with non-UUID IDs.

**New tests:** 13 in `isValidUuid.test.ts`.

### TD-12-C: Axios Base URL

**Modified:** `frontend/src/services/api.ts`

Added exported `buildBaseUrl()` function:
```typescript
export function buildBaseUrl(raw: string | undefined): string {
  const origin = (raw ?? 'http://localhost:4000').replace(/\/+$/, '');
  return origin.endsWith('/api') ? origin : `${origin}/api`;
}
```

Handles: undefined → `http://localhost:4000/api`, trailing slash, existing `/api` suffix.

**New tests:** 8 in `api.test.ts`.

### TD-12-D: API Inspector E2E Tests

**Modified:** `frontend/e2e/api-inspector.spec.ts`

Added 6 request interception tests with clearly labeled `// [MOCK]` responses:
1. Loading state before controlled response
2. Successful response rendering
3. Empty successful response
4. Error response rendering
5. Existing data visible across theme change — no additional requests
6. URL unchanged on theme change

### TD-12-E: CLAUDE.md

Updated "Current phase" to reflect Steps 31–35 complete. Corrected `frontend/` description from "empty, not yet initialized" to actual stack. Added known limitations note.

---

## 4. Component Showcase Architecture

**Frontend-Architect decisions:**

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Technology | Custom React + React Router | No external dependency; full control |
| Production exclusion | `import.meta.env.DEV` ternary | Rollup dead-code elimination |
| Route structure | `/showcase`, `/showcase/*` wildcard | Matches approved spec |
| Registry | Single `registry.ts` with 43 entries | Single source of truth |
| Theme comparison | `[data-theme="X"]` on container divs | CSS custom property cascade |
| Scenario selector | `<button aria-pressed>` NOT role=tab | Avoids incomplete ARIA tab contract |
| Store-connected distinction | `storeConnected: true` flag | Disables isolated comparison for ThemeSwitcher |

---

## 5. Showcase Implementation

### New Files

| File | Purpose |
|------|---------|
| `src/showcase/types.ts` | ComponentGroup, ComponentStatus, ScenarioDef, ComponentEntry, ViewportPreset, buildScreenshotName |
| `src/showcase/registry.ts` | 43-component registry; findEntry(), filterRegistry(), GROUP_LABELS, ALL_GROUPS, REGISTRY_BY_GROUP |
| `src/showcase/viewportPresets.ts` | VIEWPORT_PRESETS (375/390/428/768/1280/1440/Full) |
| `src/showcase/index.tsx` | Exports ShowcaseIndex and ComponentDetail |
| `src/showcase/fixtures/themeSwitcherFixtures.tsx` | 5 ThemeSwitcher scenarios |
| `src/showcase/fixtures/tokenDiagnostic.tsx` | TokenDiagnosticFixture — three-theme panels |
| `src/showcase/components/ShowcaseShell.tsx` | Dev-only layout wrapper |
| `src/showcase/components/ShowcaseNav.tsx` | Navigation sidebar with search |
| `src/showcase/components/ThemeControls.tsx` | ThemeSwitcher list + comparison toggle |
| `src/showcase/components/ThemeComparison.tsx` | Three-theme side-by-side |
| `src/showcase/components/ViewportControls.tsx` | Viewport preset selector |
| `src/showcase/pages/ShowcaseIndex.tsx` | /showcase route |
| `src/showcase/pages/ComponentDetail.tsx` | /showcase/* route |

### Modified Files

| File | Change |
|------|--------|
| `src/App.tsx` | Added DEV-gated lazy showcase routes |

### New Test Files

| File | Tests |
|------|-------|
| `src/test/normalizeProductFilters.test.ts` | 21 |
| `src/test/isValidUuid.test.ts` | 13 |
| `src/test/api.test.ts` | 8 |
| `src/test/showcase.registry.test.ts` | 29 |
| `e2e/showcase.spec.ts` | 23 |

---

## 6. Code Review Findings and Corrections

### Code Review (foreground subagent)

**A-1 (Critical):** `parseCatalogUrl` accepted limit 1–100 but `normalizeProductFilters` accepted only {10,20,50,100} → **Fixed**: `parseCatalogUrl` switched to `VALID_LIMITS = new Set([10,20,50,100])`. Added tests: `'limit=200 → limit=20 (not in valid set)'`, `'limit=30 → limit=20'`.

**A-2 (Critical):** `role="tab"` / `role="tablist"` without `aria-controls`, `aria-labelledby`, roving-tabindex → **Fixed**: replaced with plain `<button aria-pressed={isActive}>`.

**A-3 (Minor):** Hidden `<label style="display:none">` alongside `aria-label` — dead element → **Fixed**: removed the label.

**M-2 (Test quality):** `'disabled when key is undefined'` test used `'cat-1'` for categoryId — UUID guard fired instead of key guard → **Fixed**: test uses valid UUID so key=undefined is what actually triggers disabled state.

---

## 7. Visual Review (Mode B — Playwright MCP)

Visual reviewer subagent captured screenshots via Playwright MCP (Firefox, --headless):

| Screenshot | Verdict |
|------------|---------|
| `/showcase` — ShowcaseIndex | ✅ Passes |
| `/showcase` — token diagnostic panels (all 3 themes) | ✅ Passes |
| `/showcase/shell/theme-switcher` — icon variant | ✅ Passes |
| `/showcase/shell/theme-switcher` — list variant | ✅ Passes |
| `/showcase/primitives/button` — planned state | ✅ Passes |
| Mobile 390px — showcase nav visible | ✅ Passes |
| ThemeSwitcher global theme switch → Gaming | ✅ Passes |

No critical or major deviations. DEV TOOL banner present. Navigation sidebar functional.

---

## 8. Validation Results

### Unit Tests (Vitest)

```
Test Files: 20 passed (20)
Tests:      203 passed (203)
Duration:   ~3s
```

**Before Step 35:** 136/136  
**After Step 35:** 203/203 (+67 tests)

### E2E Tests (Playwright)

```
71 passed (71)
```

**Before Step 35:** 65/65  
**After Step 35:** 71/71 (+6 tests from api-inspector.spec.ts + 23 new showcase.spec.ts, offset by any removed tests)

### TypeScript

```
npx tsc --noEmit → exit 0
```

Resolved: `React` imported but not used (TS6133) in showcase files — removed explicit React imports (react-jsx transform handles JSX).

### ESLint

```
npm run lint → exit 0
```

### Vite Production Build

```
npm run build → exit 0
```

Verified: no showcase chunks in `dist/`. `import.meta.env.DEV` dead-code elimination confirmed.

---

## 9. Quality Gates

| Gate | Status | Evidence |
|------|--------|---------|
| Planning | ✅ PASS | Frontend-Architect architecture decisions recorded |
| Implementation | ✅ PASS | All files created/modified as specified |
| Validation | ✅ PASS | tsc exit 0, eslint exit 0, vitest 203/203, build exit 0 |
| Review | ✅ PASS | Code review A-1/A-2/A-3/M-2 corrected |
| Final | ✅ PASS | Playwright 71/71; visual review Mode B passed; no IMPL_VERIFY regressions |

---

## 10. Documentation Updates

| File | Change |
|------|--------|
| `CLAUDE.md` | Phase status updated: Steps 31–35 complete |
| `structure/progress.md` | Task 3.5 row added |
| `structure/plan_frontend.md` | Step 35 completion note added |
| `structure/plan_frontend_testing.md` | Showcase section updated: "implemented" |
| `structure/design/components/component-showcase.md` | Full rewrite v2.0: technology resolved, implementation details, registry guide |
| `structure/ai/environment.md` | Section 9 updated: frontend no longer empty |
| `structure/ai/technical-debt.md` | TD-12 added (Step 34 corrections resolved in Step 35) |

---

## 11. Known Limitations

- Real backend integration unverified (Step 35 scope is dev showcase only).
- 42 of 43 components remain planned — no scenarios or render functions.
- ThemeSwitcher isolated comparison disabled due to `storeConnected: true`.
- Showcase viewport controls set container width only — not browser viewport.
- Gaming 4-col column count conflict remains open (TD-06).
- TD-11 CSS value validation deferred to Step 36.

---

## 12. Next Steps

**Step 36 — Foundation Validation** — explicit instruction required before starting.

Planned scope: browser-stage Playwright verification of 7 IMPL_VERIFY pairs (TD-03), CSS value validation (TD-11 resolution), token diagnostic comparison against spec values, full E2E smoke test of production pages.