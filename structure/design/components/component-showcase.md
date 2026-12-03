# PCShop — Component Showcase Specification

**Version:** 2.0 (2026-12-03)
**Status:** Implemented — custom internal showcase operational (Step 35)

The component showcase is a development-only tool for rendering all 43 PCShop components in isolation, across all themes, viewport sizes, and states. It is not part of the production build.

---

## Technology Decision (resolved 2026-12-03)

**Decision:** Custom internal showcase implemented in React + React Router. No external showcase framework (Storybook, Histoire, Ladle) installed.

**Rationale:** Provides isolated component rendering, theme switching, mock data fixtures, and visual regression targets without additional configuration overhead. Excludes from production bundle via Vite/Rollup dead-code elimination.

**Previous status:** "Implementation technology decision deferred" — this is now resolved.

---

## Purpose

| Goal | Description |
|------|-------------|
| Component verification | Confirm each component renders correctly before integration |
| Theme validation | Verify all three themes against each component |
| State coverage | Exercise all interaction states (default, hover, focus, error, loading, etc.) |
| Responsive testing | Validate mobile, tablet, and desktop layouts |
| Accessibility spot-check | Manual review of ARIA attributes and keyboard navigation |
| Visual regression baseline | Establish reference screenshots for CI comparison |

---

## Isolation Requirements

- Showcase routes are **isolated from production navigation**. No `Header` or `Footer` from the production shell.
- Showcase is accessible only in development builds (`import.meta.env.DEV === true`).
- Showcase does not appear in production bundles (Rollup dead-code elimination on `import.meta.env.DEV` ternary).
- Showcase does not use production API endpoints — all data from mock fixtures.

**Production exclusion mechanism:**
```tsx
// App.tsx
const DevShowcaseIndex = import.meta.env.DEV
  ? React.lazy(() => import('./showcase/index').then((m) => ({ default: m.ShowcaseIndex })))
  : null;
```
Vite production build: `import.meta.env.DEV` resolves to `false` → Rollup eliminates the `import()` → no showcase chunks in `dist/`.

---

## Route Structure (implemented)

```
/showcase                           → ShowcaseIndex: summary cards + token diagnostic
/showcase/:group/:componentId       → ComponentDetail: scenarios + controls
```

**URL groups:**
- `primitives` — ui/ atoms (Button, Input, Badge, etc.)
- `shell` — layout/navigation components (Header, Footer, ThemeSwitcher, etc.)
- `product` — product display components (ProductCard, ProductGrid, etc.)
- `sections` — page-level sections (HeroBanner, FeaturedCategories, etc.)

Unknown group → "Unknown component group" error message.
Unknown componentId within valid group → "not found" error message.

---

## Registry

**Location:** `frontend/src/showcase/registry.ts`

The registry is the single source of truth for all 43 components. Each entry follows the `ComponentEntry` type:

```typescript
interface ComponentEntry {
  id: string;             // kebab-case, matches URL segment
  name: string;           // display name
  group: ComponentGroup;  // 'primitives' | 'shell' | 'product' | 'sections'
  catalogNumber: number;  // matches design catalog numbering
  specRef: string;        // path to spec file (e.g., 'design/components/shell-components.md#18')
  status: ComponentStatus; // 'planned' | 'implemented' | 'partially-verified' | 'verified'
  storeConnected?: boolean; // true when component reads from Zustand store
  scenarios?: ScenarioDef[]; // defined only when status !== 'planned'
}
```

**Current registry state (Step 35):**
- 1 implemented component: ThemeSwitcher (#18, shell group, `storeConnected: true`)
- 42 planned components: all others (no scenarios, no render functions)
- Total: 43 entries

**Registering a new component:**
1. Add a `ComponentEntry` to the appropriate group array in `registry.ts`
2. Set `status: 'implemented'`
3. Add `scenarios: [...]` with at least one `ScenarioDef`
4. Create a fixture file in `src/showcase/fixtures/` if needed
5. Import and reference the fixture in the registry entry

---

## Scenario Definitions

```typescript
interface ScenarioDef {
  id: string;             // kebab-case, used in URL hash and screenshot naming
  label: string;          // display label for scenario selector button
  description?: string;   // optional short description
  instructions?: string;  // interaction instructions shown above preview
  render: () => React.ReactNode;
}
```

Scenario selector uses plain `<button aria-pressed={isActive}>` elements — NOT `role="tab"`. This avoids the incomplete ARIA tab contract (requires `aria-controls`, `aria-labelledby`, roving-tabindex). See code review A-2 (Step 35).

---

## Theme Switching

| Requirement | Implementation |
|-------------|----------------|
| Switch between three themes without page reload | Same `themeStore` as production; `data-theme` on `<html>` |
| Three-theme simultaneous comparison | `ThemeComparison` component: three `<div data-theme="X">` containers — CSS custom properties cascade independently |
| Theme-specific showcase backgrounds | `--color-bg-page` token from active theme (global mode) |

**Store-connected components** (e.g., ThemeSwitcher): isolated per-theme comparison is not possible because the component reads from `themeStore`. Comparison mode is disabled when `entry.storeConnected === true`. Use global theme switching via `ThemeControls` panel instead.

**Three-theme token diagnostic** on ShowcaseIndex: renders `<div data-theme="professional|premium|gaming" data-testid="theme-panel-X">` simultaneously. These panels do not interact with `themeStore` — purely presentational.

---

## Viewport Controls

**Location:** `frontend/src/showcase/viewportPresets.ts`

| Preset | Width | Note |
|--------|-------|------|
| Mobile S | 375px | Minimum supported |
| Mobile L (390) | 390px | iPhone 14 reference |
| Mobile L (428) | 428px | Large modern phone |
| Tablet | 768px | iPad/tablet breakpoint |
| Desktop | 1280px | Standard desktop |
| Wide desktop | 1440px | Wide layout verification |
| Full | 0 (special) | No container width constraint |

**Important:** Viewport controls set the **preview container width only** — they do NOT resize the browser viewport. Use Playwright `page.setViewportSize()` for actual viewport simulation in E2E tests.

The 1440px wide-desktop preset is for Gaming 4-col verification; however, the Gaming CatalogPage column count conflict (3 col in catalog spec vs 4 col in responsive spec) is an open conflict — see TD-06.

---

## Mock Fixtures

**Location:** `frontend/src/showcase/fixtures/`

Fixture files export scenario render functions using real production components. They receive mock data props matching the component's TypeScript interface.

| File | Purpose |
|------|---------|
| `themeSwitcherFixtures.tsx` | 5 scenarios for ThemeSwitcher: icon-variant, list-variant, icon-open-state, keyboard-navigation, mobile-presentation |
| `tokenDiagnostic.tsx` | Three-theme token diagnostic panel (ShowcaseIndex) |

**Currency in mock data:** Price remains a string (`"1799.00"`) — do not convert to float. D8 unresolved (TD-05).

---

## Component Implementation

### File Structure

```
src/showcase/
├── types.ts                # ComponentGroup, ComponentStatus, ScenarioDef, ComponentEntry, ViewportPreset, buildScreenshotName
├── registry.ts             # 43-component registry + lookup utilities
├── viewportPresets.ts      # VIEWPORT_PRESETS array + DEFAULT_VIEWPORT_WIDTH
├── index.tsx               # Exports ShowcaseIndex and ComponentDetail
├── fixtures/
│   ├── themeSwitcherFixtures.tsx
│   └── tokenDiagnostic.tsx
├── components/
│   ├── ShowcaseShell.tsx   # Dev-only layout wrapper (banner + nav + content)
│   ├── ShowcaseNav.tsx     # Component navigation sidebar with search
│   ├── ThemeControls.tsx   # ThemeSwitcher list + comparison toggle
│   ├── ThemeComparison.tsx # Three-theme side-by-side container
│   └── ViewportControls.tsx # Viewport preset selector
└── pages/
    ├── ShowcaseIndex.tsx   # /showcase — summary + token diagnostic
    └── ComponentDetail.tsx # /showcase/:group/:id — scenarios + controls
```

### App.tsx Integration

```tsx
const DevShowcaseIndex = import.meta.env.DEV
  ? React.lazy(() => import('./showcase/index').then((m) => ({ default: m.ShowcaseIndex })))
  : null;
const DevComponentDetail = import.meta.env.DEV
  ? React.lazy(() => import('./showcase/index').then((m) => ({ default: m.ComponentDetail })))
  : null;

// Routes (inside <Routes>):
// {import.meta.env.DEV && DevShowcaseIndex && (
//   <Route path="/showcase" element={<DevShowcaseIndex />} />
//   <Route path="/showcase/*" element={<DevComponentDetail />} />
// )}
```

---

## Screenshot Naming Convention

```typescript
function buildScreenshotName(
  componentId: string,
  scenarioId: string,
  theme: string,
  viewportWidth: number,
  interactionState?: string,
): string
```

Format: `{componentId}__{scenarioId}__{theme}__{width}px[__{interactionState}]`

Example: `theme-switcher__list-variant__gaming__390px`, `theme-switcher__icon-open-state__premium__1280px__open`

---

## Visual Regression Testing Targets

| Strategy | Detail |
|----------|--------|
| Screenshot on each showcase route | Captured by Playwright in CI |
| Three themes per component | 3 screenshots per component minimum |
| Three viewport sizes per component | Mobile (390px), tablet (768px), desktop (1440px) |
| State variants | Default + hover + focus + error per component |
| Total target screenshots | ~600–900 (43 components × 3 themes × 3 viewports × 2–3 states) |

Playwright E2E tests for the showcase: `frontend/e2e/showcase.spec.ts` (23 tests).

---

## Accessibility Examples

Showcase includes dedicated accessibility validation views per component:

| Scenario type | Purpose |
|--------------|---------|
| Keyboard navigation | Demonstrates keyboard interaction for each interactive component |
| Interaction states | Focus, hover, active states visible in preview |
| ARIA attributes | Visible in browser DevTools accessibility tree during manual review |

---

## Development Workflow Integration

1. During component development — verify before integration to production pages.
2. During design review — present components in all three themes.
3. During CI — run visual regression comparisons against stored baselines.
4. During accessibility review — manual testing of ARIA and keyboard behavior.

Showcase E2E tests run with: `cd frontend && npm run test:e2e` (requires running dev server).

---

## Open Decisions

| Item | Status | Notes |
|------|--------|-------|
| CI screenshot storage | Pending | Git LFS vs external storage — decided when first baseline captured |
| Screenshot comparison threshold | Pending | Pixel diff tolerance for CI — decided when first baseline captured |
| Gaming CatalogPage 4-col layout | Conflict (TD-06) | 3 col in catalog spec vs 4 col in responsive spec — unresolved |