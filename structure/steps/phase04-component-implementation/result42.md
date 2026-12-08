# Result 42 — SearchInput and SearchOverlay

**Date:** 2026-12-08
**Profile:** STANDARD (developer + reviewer agents, targeted E2E)
**Status:** COMPLETE

---

## Objective

Implement SearchInput (#16) and SearchOverlay (#17). Apply shared modal corrections to Dialog, Drawer, and useFocusTrap before SearchOverlay. Clarify execution profiles in CLAUDE.md. Set Playwright local workers to 2.

---

## Shared Modal Corrections Applied (pre-implementation)

### useFocusTrap (`frontend/src/hooks/useFocusTrap.ts`)
- **Bug fixed:** Focus was not restored when a modal unmounted while still active (parent removed from DOM while `isActive=true`). Second `useEffect` (restore on `isActive→false`) wouldn't run because the flag was still `true` at unmount time.
- **Fix:** Consolidated focus restoration into the first effect's cleanup function. Cleanup now handles both: normal close (`isActive→false`) and unmount-while-active.

### Dialog (`frontend/src/components/ui/Dialog.tsx`)
- Added optional `'data-theme'` prop forwarded to portal outer wrapper — preserves nested theme scope in `ThemeComparison` showcase.
- Changed `SIZE_MAX_WIDTH.md` from hardcoded `'480px'` to `'var(--dialog-max-width)'` (references component token).
- Added `max-h-[85vh]` to panel to prevent unconstrained height on long content.
- Updated Dialog unit tests: two assertions updated from `'480px'` → `'var(--dialog-max-width)'`.

### Drawer (`frontend/src/components/ui/Drawer.tsx`)
- Added optional `'data-theme'` prop forwarded to portal outer wrapper.
- **Slide animation restored:** `pcshop-slide-in-right` / `pcshop-slide-in-left` keyframes added to `index.css`; applied via inline style using `--motion-duration-slow` and `--motion-easing-out` tokens.
- **Mobile full-width fix:** Removed `SIZE_MAX_WIDTH` map (inline style can't be made responsive). Replaced with CSS class approach: `.drawer-panel-sm` / `.drawer-panel-md` with media query in `index.css` — full-width on mobile, constrained at ≥768px.

### CartBadge (`frontend/src/components/app-shell/CartBadge.tsx`)
- Added `pointer-events-none` to badge `<span>` to prevent badge overlay intercepting clicks meant for the button.

### playwright.config.ts
- Changed `workers: process.env.CI ? 1 : undefined` → `workers: process.env.CI ? 1 : 2` to reduce Docker resource contention on local parallel runs.

---

## SearchInput Implementation

**File:** `frontend/src/components/app-shell/SearchInput.tsx`

**Contract:**
```typescript
interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (query: string) => void;
  onClear?: () => void;
  placeholder?: string;
  isLoading?: boolean;
}
```

**Structure:** `<form role="search">` → submit button (SearchIcon, left absolute) → `<input type="search" aria-label="Search products">` → right slot (Spinner sm when `isLoading`, clear button when `value && onClear`)

**Token decisions:**
- Disabled state: `disabled:bg-action-disabled-bg disabled:text-action-disabled-fg` (matches Input/Select/Button pattern; `bg-bg-disabled` does not exist; `text-text-disabled` prohibited for readable content per CLAUDE.md)
- Focus ring: `focus:outline-none focus:border-border-active focus:ring-2 focus:ring-focus-ring focus:ring-offset-0` (matches Input.tsx/Select.tsx pattern)

---

## SearchOverlay Implementation

**File:** `frontend/src/components/app-shell/SearchOverlay.tsx`

**Contract:**
```typescript
interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
  initialQuery?: string;
  onSubmit: (query: string) => void;
}
```

**Structure:** Portal to `document.body` → outer backdrop div (onClick=onClose) → `<div role="dialog" aria-modal="true" aria-label="Search" tabIndex={-1}>` → `<form role="search">` with SearchIcon + `<input aria-label="Search products">` → close button

**Behavior:**
- `useFocusTrap(panelRef, open)` + `useScrollLock(open)`
- Escape key via `useEffect` (removed when `open=false`)
- `tabIndex={-1}` on panel allows `useFocusTrap` to focus the first tabbable child (the input)
- State: `useState(initialQuery)` only — no sync effect (lint: setState synchronously in effect triggers cascading renders). Query persists between opens; parent uses `key` prop to force reset.
- Focus ring: same pattern as SearchInput (`focus:outline-none focus:border-border-active focus:ring-2 focus:ring-focus-ring focus:ring-offset-0`)

---

## New Icons

**File:** `frontend/src/components/ui/icons.tsx`
- Added `SearchIcon` (magnifier SVG, `aria-hidden="true"`, `stroke="currentColor"`)

---

## Showcase Fixtures

- `frontend/src/showcase/fixtures/searchInputFixtures.tsx` — 3 scenarios: Default, With value and clear button, Loading state
- `frontend/src/showcase/fixtures/searchOverlayFixtures.tsx` — 3 scenarios: Interactive, Pre-filled query, Keyboard/Escape demo
- `frontend/src/showcase/registry.ts` — SearchInput (#16) + SearchOverlay (#17) → `status: 'implemented'`

---

## Tests

### Unit tests (`frontend/src/test/`)

**SearchInput.test.tsx** — 12 tests:
- Form role, aria-label on input, submit button accessibility
- onChange callback, onSubmit with trimmed value
- Clear button: visibility conditions, onClear callback
- Loading: input disabled, submit button disabled, spinner rendered, no submit
- Custom placeholder

**SearchOverlay.test.tsx** — 15 tests:
- Null when closed, dialog role + aria-modal + aria-label
- Inner form role, input aria-label
- Escape closes, backdrop click closes, panel click doesn't close
- Close button renders with correct label, close button calls onClose
- initialQuery value, submit calls onSubmit+onClose, no submit when empty
- Typing updates value, removes keydown listener when closed

### Code reviewer corrections applied:
- BLOCKING-1: Replaced `disabled:bg-bg-disabled disabled:text-text-disabled` with `disabled:bg-action-disabled-bg disabled:text-action-disabled-fg`
- BLOCKING-2: Replaced conflicting `focus-visible:ring-2 + box-shadow` pattern with `focus:outline-none focus:border-border-active focus:ring-2 focus:ring-focus-ring focus:ring-offset-0` in both SearchInput and SearchOverlay
- MAJOR-1: Fixed broken test description `'calls onClose button renders'` → `'renders close button with aria-label="Close search"'`
- MAJOR-2: Removed double render; strengthened spinner assertion to `[style*="pcshop-spin"]`

### E2E tests (`frontend/e2e/primitives.spec.ts`)
- Tests 90–95: SearchInput showcase (loads, form/input, clear button, clear action, loading state, Enter submit)
- Tests 96–103: SearchOverlay showcase (loads, dialog aria-modal, close button, Escape, focus on open, submit closes, pre-filled, portal detection)

---

## Validation

| Check | Result |
|-------|--------|
| `npx tsc --noEmit` | exit 0 |
| `npm run lint` | exit 0 (0 errors, 70 pre-existing warnings in showcase fixtures) |
| `npm test` | **490/490 pass** |
| `primitives.spec.ts --grep SearchInput\|SearchOverlay` | **14/14 pass** |
| `primitives.spec.ts` (full) | **111/111 pass** |
| Full E2E suite `--workers=2` | **182/182 pass** |

---

## Visual Screenshots

- `search-input-showcase.png` — Default, with-clear, loading scenarios (professional theme)
- `search-overlay-showcase.png` — Interactive, pre-filled, keyboard scenarios

---

## Registry Status

- 16/43 components implemented: Spinner, Button, IconButton, Input, Radio, Select, Badge, Card, Skeleton, Dialog, Drawer, CartBadge, Breadcrumbs, ThemeSwitcher, **SearchInput**, **SearchOverlay**

---

## Deviations and Notes

- `initialQuery` does not reset on re-open by default (removed sync effect per lint rule). Parent must use `key` prop to force state reset when re-opening with new query. This is documented behavior.
- E2E resource contention (120/168 failure) in prior session was caused by two background tasks running simultaneously against the same Docker dev server — not a regression. Setting `workers: 2` prevents recurrence.
- primitives.spec.ts contains 111 tests (89 numbered + 22 unnumbered/group tests), not 97 as noted in memory — count corrected.