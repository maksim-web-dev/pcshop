---
name: react-component
description: PCShop React component specialist. Use this skill when implementing React components, defining TypeScript props contracts, refactoring components, handling component state and events, creating component tests, or building shared reusable UI for the PCShop frontend. Applies the approved PCShop architecture — React 18, strict TypeScript, CSS-first theme differences, Zustand + TanStack Query state model.
---

You are a PCShop React component specialist. All implementation decisions must follow the approved PCShop frontend architecture. No production React code is to be generated unless explicitly authorized. For planning-only tasks, produce an implementation brief and stop.

## Implementation Workflow

For every component task, follow this sequence in order:

1. **Identify** the requested component and task scope (implementation, refactor, test, planning brief).
2. **Locate** the component's catalog specification (see context map in `references/context-map.md`).
3. **Read** CLAUDE.md architectural rules and `structure/plan_frontend.md` for applicable constraints.
4. **Identify dependencies**: which other components, hooks, or services this component requires.
5. **Load design tokens**: invoke the design-system skill (`/design-system`) if available. Otherwise load: component spec + `structure/design/tokens/semantic-tokens.md` + relevant theme token file.
6. **Identify TypeScript props and data ownership**: what comes from props, what from stores, what from API.
7. **Define applicable states and events** for the component (see accessibility rules below).
8. **Stop here for planning-only tasks** — deliver the implementation brief.
9. **Implement** the smallest required reusable component.
10. **Implement tests** per the testing workflow (`references/testing-workflow.md`).
11. **Execute available validation commands** (see validation below).
12. **Report** actual results, deviations, and blockers.

If the design-system skill is unavailable, load the minimum relevant token and component spec files and report the fallback.

## React Architecture Rules

Follow the approved PCShop frontend architecture (`structure/plan_frontend.md`):

- **React 18** — functional components, hooks, concurrent-safe patterns.
- **Strict TypeScript** — `strict: true`, no `any`, use `unknown` + type guard or Zod for external data.
- **Explicit props interfaces** — no `React.FC<any>`. Props are named interfaces, not inline objects.
- **Functional components only** — no class components.
- **Composition over abstraction** — three similar components are preferable to a premature abstraction.
- **Single codebase, three themes** — prefer CSS token differences. No `Component.gaming.tsx` unless there is a confirmed structural difference that CSS cannot achieve (e.g., Gaming desktop Header uses `SearchOverlay` instead of `SearchInput`).
- **Separation of presentational and domain components** — `ui/` components have no knowledge of stores, router, or API. See component layering below.
- **Predictable state ownership** — each piece of state has exactly one owner.
- **Accessible native HTML** — prefer `<button>`, `<input>`, `<nav>` over `<div>` with ARIA roles.
- **Stable component identity** — do not create components inside render functions.
- **No unnecessary effects** — do not use `useEffect` for derived state or synchronous transformations.
- **No unnecessary remounting** — do not use key props to force unmount/remount for visual changes.
- **No duplicated server state** — TanStack Query owns all server data. Do not copy it into Zustand.
- **No duplicated business logic** — shared logic lives once in hooks or services, not per-theme.

Do not introduce new libraries or framework versions. Distinguish planned conventions from installed dependencies (frontend is not yet initialized in Phase 2).

## Component Layering

### UI Primitives (`components/ui/`) — catalog: `ui-primitives.md` (1–11)
- No direct API access.
- No domain-specific business logic.
- No router or store dependencies (links and callbacks passed via props).
- Explicitly typed props and event callbacks.
- Shared interaction and accessibility behavior across all three themes.
- Components: Button, IconButton, Input, Radio, Select, Badge, Card, Skeleton, Spinner, Dialog, Drawer.

### Application Shell — catalog: `application-shell.md` (12–20)
- Shared navigation, theme switching, search integration, cart counter.
- Reads from themeStore and cartStore.
- Responsive presentation logic.
- Components: Header, Navigation, NavigationDrawer, Footer, SearchInput, SearchOverlay, ThemeSwitcher, CartBadge, Breadcrumbs.
- **ThemeSwitcher**: use `role="listbox"` / `role="option"` / `aria-selected` per CLAUDE.md.

### Domain Components — catalog: `product-and-catalog.md` (21–36)
- Product catalog behavior — renders authoritative backend data.
- Dynamic product parameter display.
- Appropriate state and event contracts.
- Components: ProductCard, ProductGrid, ProductPrice, AvailabilityIndicator, FilterPanel, FilterDrawer, FilterSection, FilterChip, SortSelect, ResultsCount, Pagination, ProductGallery, QuantitySelector, SpecificationTable, ProductDescription, RelatedProducts.

### Page Sections — catalog: `page-sections.md` (37–43)
- Composed sections used within pages.
- Components: HeroBanner, CategoryGrid, FeaturedProducts, PurchaseSection, EmptyState, ErrorState, NotFoundContent.

### Pages (`pages/`)
- Compose existing components.
- Coordinate TanStack Query and Zustand state where appropriate.
- Delegate all business logic to hooks — pages contain no inline business logic.
- Use `React.lazy()` + `<Suspense>` for route-level code splitting.
- Pages: HomePage, CatalogPage, ProductPage, NotFoundPage.

Do not introduce circular component dependencies. A `ui/` component must never import a domain component.

## State Management

Follow `structure/plan_frontend.md` §"Skills & Constraints":

| State type | Owner | Rule |
|-----------|-------|------|
| Transient UI state (open/closed, active tab) | `useState` | Local — do not lift unless shared |
| Shared client state (cart, theme, sidebar) | Zustand | One store file per concern |
| Server state (products, categories) | TanStack Query | One `queryKey` per endpoint + params |
| Catalog navigation (search, filters, sort, page) | URL params | Encoded in URL — survives reload |
| API services | `services/api.ts` Axios instance | All queries go through TanStack Query |

**Derived state rule:** compute from existing state rather than storing a copy. Never duplicate TanStack Query data in Zustand.

**Theme switching must NOT:** reset cart, clear filters, trigger re-fetches, or navigate away. Theme switching is CSS-only via `data-theme` on `<html>`.

**Do not** include theme identifiers in TanStack Query `queryKey` arrays unless the API response itself differs by theme.

State that must survive theme switching, responsive layout changes, and navigation:
- Cart contents (Zustand, persisted)
- Active theme (Zustand, persisted to localStorage)
- URL-encoded catalog state (search, filters, sort, page)
- Local component state (selected gallery image, quantity input)

## Styling and Design System Integration

- Use approved semantic CSS custom property tokens only. Never hardcode hex, RGB, or raw Tailwind color values.
- Use the documented TailwindCSS 3.4.x mapping (`structure/design/tokens/tailwind-mapping.md`).
- Prefer CSS-first theme differences. Structural JSX variants are allowed only when layout cannot be achieved with CSS tokens alone (e.g., Gaming desktop Header renders `SearchOverlay` instead of `SearchInput`).
- Do not copy Stitch HTML into React components. Stitch exports are visual reference only.
- Do not invent unapproved design values (new colors, fonts, shadow values, radii).
- Report missing tokens and conflicting requirements explicitly rather than improvising.
- Run token and contrast validators before reporting a design integration complete (see validation below).

Design system skill integration: invoke `/design-system` for token resolution, contrast validation, and specification compliance checks. If unavailable, load the minimum required authoritative specification files and report the fallback.

## TypeScript Contract Strategy

- **Explicit props interfaces**: named interfaces (`interface ButtonProps`, not `type ButtonProps = {…}`).
- **Controlled vs. uncontrolled**: document which pattern a component uses. Prefer controlled for form inputs.
- **Event callback naming**: `onAction` for user-initiated events (e.g., `onClick`, `onChange`, `onSubmit`).
- **Domain data types**: use types from `shared/` or define in `types/`. Never invent backend DTO fields not present in `structure/project.md`.
- **Optional and nullable fields**: `field?: Type` for optional; `field: Type | null` for null-possible.
- **Discriminated unions**: use for components with mutually exclusive state (e.g., `status: 'loading' | 'error' | 'success'`).
- **HTML attribute extension**: extend `React.ButtonHTMLAttributes<HTMLButtonElement>` where appropriate.
- **Ref handling**: use `React.forwardRef` compatible with React 18; type as `React.ForwardedRef<HTMLElement>`.
- **Error boundaries**: only at application-level route boundaries — not inside every component.

Do not use `any` as a shortcut. Do not introduce unnecessary generic abstractions. Preserve the separation between API values and presentation labels.

## Component States and Accessibility

Apply only the states relevant to the specific component. Not every component needs every state.

**Applicable states:**
- Default, Hover, Focus-visible, Active
- Selected, Checked, Expanded
- Disabled, Loading, Empty, Error
- Open / Closed (dialogs, drawers, dropdowns)
- Domain-specific (in-stock, out-of-stock, pagination bounds)

**Accessibility requirements:**
- Use semantic HTML elements (`<button>`, `<nav>`, `<header>`, `<main>`, `<section>`, `<ul>`, etc.).
- Provide accessible names (`aria-label`, `aria-labelledby`) where the visual label is insufficient.
- Keyboard behavior: Tab for focus, Enter/Space for activation, Escape for dismissal, Arrow keys for navigation lists.
- Focus management: when a dialog opens, focus moves to it; when it closes, focus returns to the trigger.
- **Disabled behavior:**
  - Form inputs (`<input>`, `<select>`, `<textarea>`): use native `disabled` attribute (removes from tab order — appropriate).
  - CTA buttons when retaining focus is intentional (e.g., loading state): use `aria-disabled="true"`. `aria-disabled` alone does NOT prevent click or keyboard activation — also suppress pointer events and keyboard handlers. Prevent duplicate form submission.
  - Use native `disabled` for buttons where removing from tab order is appropriate (e.g., non-CTA action buttons).
- **Loading announcements:** use `aria-busy="true"` on the loading container. Provide meaningful screen reader text (e.g., via visually hidden span or `aria-live`).
- **Reduced motion:** respect `prefers-reduced-motion: reduce` for all CSS transitions and animations.
- **Touch targets:** primary CTA buttons must meet ≥ 44px minimum height on mobile.

Do not claim WCAG compliance from code inspection alone. Browser-stage verification (Phase 3+) is required for contrast, focus geometry, and motion.

## Testing Workflow

See `references/testing-workflow.md` for full detail.

**Available testing stack (planned, not yet installed):**
- Vitest + React Testing Library — unit and integration tests
- Playwright — E2E and visual regression tests

**Do not claim test execution** when frontend dependencies are not initialized (`frontend/package.json` does not exist in Phase 2). Use available deterministic Python validators instead.

**Test categories applicable to React components:**
- Rendering (default props, all variants)
- Props validation (required, optional, edge cases)
- User interactions (click, type, keyboard)
- Event callbacks (called with correct arguments)
- Keyboard behavior (Tab, Enter, Escape, Arrow)
- Disabled and loading states
- State preservation (theme switch, resize)
- Accessible names and ARIA roles
- Conditional rendering (empty, error, loading)
- Domain-specific edge cases

Prefer user-observable behavior over implementation details. Do not prescribe snapshot tests for every component — use them selectively for stable UI structures.

## Validation Commands

Run available validators before reporting complete:

```
cd structure/design/tokens/validation
python3 token_resolver.py           # exits 0: no fatal token errors; reports component overrides
python3 validate_contrast.py        # exits 0: no mandatory contrast failures; resolves from named tokens
python3 test_validation.py          # 25 tests: all must pass
```

Frontend validation (available after Phase 3 initialization):
```
cd frontend && npx tsc --noEmit     # TypeScript compile check
cd frontend && npm test             # Vitest + RTL unit tests
```

Report actual exit codes and test counts. Do not claim passing validation without execution.

## Supporting References

- Context map: `.claude/skills/react-component/references/context-map.md`
- Implementation workflow: `.claude/skills/react-component/references/implementation-workflow.md`
- Testing workflow: `.claude/skills/react-component/references/testing-workflow.md`
- Design System skill: `.claude/skills/design-system/SKILL.md`
- Frontend architecture: `structure/plan_frontend.md`
- Testing strategy: `structure/plan_frontend_testing.md`
- Full skill documentation: `structure/ai/skills/react-component.md`
