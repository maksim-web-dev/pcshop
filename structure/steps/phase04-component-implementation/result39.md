# Result 39 — Display Primitives: Badge, Card, Skeleton

**Date:** 2026-12-08  
**Step:** Phase 4 Step 3 (prompt39)  
**Status: COMPLETE**

---

## Summary

Step 39 implemented three display primitive components (Badge, Card, Skeleton), applied Step 38 code-review corrections, extended the E2E test suite, and conducted visual review across all three themes.

**Final test counts: 402/402 unit · 151/151 E2E**  
**Registry: 10/43 implemented**

---

## 1. Step 38 Corrections Applied

Four corrections carried forward from the Step 38 code review:

### 4.1 — Radio: Outer wrapper changed from `<div>` to `<label>`

`frontend/src/components/ui/Radio.tsx`

The outer container was changed from `<div>` to `<label>` making the entire 44px row (including label text) a click target. Implicit label association (label wraps the input). `htmlFor` is NOT set on the outer label since wrapping provides the association; the `id` is kept on the input for external `aria-describedby` compatibility.

### 4.2 — Button: `sr-only "Loading"` text added

`frontend/src/components/ui/Button.tsx`

Added `<span className="sr-only">Loading</span>` after the Spinner block when `loading={true}`. The Spinner retains `aria-hidden={true}`. This ensures screen readers announce the loading state without duplicate announcements.

### 4.3 — Button: Trailing icon suppressed during loading

`frontend/src/components/ui/Button.tsx`

Changed `trailingIcon && (` to `trailingIcon && !loading && (` — the trailing icon slot is hidden when the button is in loading state (consistent with existing leadingIcon behavior).

### 4.4 — Card: Discriminated union enforces `aria-label` when `onClick` present

`frontend/src/components/ui/Card.tsx`

`CardProps` converted from interface to discriminated union. When `onClick` is provided, `'aria-label': string` is **required** at TypeScript compile time. When `onClick` is absent, `'aria-label'?: string` is optional.

---

## 2. Components Implemented

### 2.1 Badge (`frontend/src/components/ui/Badge.tsx`)

Non-interactive phrasing content. Renders as `<span>`.

```typescript
interface BadgeProps {
  label: string;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info';
  size?: 'sm' | 'md';
}
```

- 5 variants × 2 sizes
- Token usage: `bg-status-{variant}-bg` / `text-status-{variant}-fg`; `default` uses `bg-bg-secondary` / `text-text-secondary`
- Radius: `rounded-badge`
- Always `aria-hidden` free — label text IS the accessible content

### 2.2 Card (`frontend/src/components/ui/Card.tsx`)

Polymorphic container. Discriminated union enforces `aria-label` when interactive.

```typescript
type CardProps =
  | { children; as?; className?; onClick?: undefined; 'aria-label'?: string }
  | { children; as?; className?; onClick: () => void; 'aria-label': string };
```

- `as` prop: `'article' | 'section' | 'div' | 'li'` (default `'div'`)
- Static: no role, no tabIndex, no keyboard handlers
- Interactive: `role="button"`, `tabIndex={0}`, Enter/Space activation with `e.preventDefault()` on Space
- Hover shadow only on interactive cards

### 2.3 Skeleton (`frontend/src/components/ui/Skeleton.tsx`)

Decorative loading placeholder. Always `aria-hidden="true"`.

```typescript
interface SkeletonProps {
  variant: 'text' | 'rectangular' | 'circular';
  width?: string | number;
  height?: string | number;
  lines?: number;
  animate?: boolean;
}
```

- Shimmer via inline `backgroundImage` gradient + `pcshop-shimmer` keyframe (added to `index.css` in Step 39)
- `animate={false}`: uses `backgroundColor` only
- Default dimensions: circular=`2.5rem×2.5rem`; rectangular=`height: 1rem`; text=`height: 1em`
- Multi-line text: last line is 75% width
- `prefers-reduced-motion` handled globally in `index.css`

---

## 3. Code Review Corrections (Step 39)

Code reviewer found 2 MAJOR + 3 MINOR findings. Applied:

### M-1 — Skeleton text variant: zero default height

**Problem:** `variant="text"` with no `height` prop rendered a zero-height element.  
**Fix:** Added `else if (variant === 'text' && !dimensionStyle.height) { dimensionStyle.height = '1em'; }` in Skeleton.tsx.

### M-2 — Radio: `bg-action-disabled-fg` semantic misuse

**Problem:** Line 51 used `bg-action-disabled-fg` as a background fill. `action-disabled-fg` is a text-role token.  
**Fix:** Changed to `bg-action-disabled-bg` — the correct surface token for disabled states.

### Minor fixes
- `font-body-weight` consistency verified
- Implicit label association: `htmlFor` removed from Radio outer label (wrapping is sufficient; test 172 in Radio.test.tsx verifies this)

---

## 4. Files Changed

### New components
- `frontend/src/components/ui/Badge.tsx`
- `frontend/src/components/ui/Card.tsx`
- `frontend/src/components/ui/Skeleton.tsx`

### Modified components
- `frontend/src/components/ui/Button.tsx` — sr-only Loading, trailing icon suppressed during loading
- `frontend/src/components/ui/Radio.tsx` — `<label>` wrapper (not `<div>`), `htmlFor` removed, `bg-action-disabled-bg` fix

### Showcase
- `frontend/src/showcase/fixtures/badgeFixtures.tsx` — 6 scenarios
- `frontend/src/showcase/fixtures/cardFixtures.tsx` — 8 scenarios
- `frontend/src/showcase/fixtures/skeletonFixtures.tsx` — 8 scenarios
- `frontend/src/showcase/registry.ts` — badge/card/skeleton → `'implemented'`

### Barrel
- `frontend/src/components/ui/index.ts` — Badge, Card, Skeleton exports added

### Tests (unit)
- `frontend/src/test/Badge.test.tsx` — 13 tests
- `frontend/src/test/Card.test.tsx` — 18 tests (7 updated to add `aria-label` for discriminated union)
- `frontend/src/test/Skeleton.test.tsx` — 15 tests
- `frontend/src/test/Radio.test.tsx` — 6 new tests (label wrapper + disabled bg token)
- `frontend/src/test/Button.test.tsx` — 3 new tests (sr-only loading, trailing icon)

### Tests (E2E)
- `frontend/e2e/primitives.spec.ts` — +25 tests (Badge×6, Card×8, Skeleton×7, regressions×2, theme isolation×2)
- `frontend/e2e/showcase.spec.ts` — planned component test updated from Badge to CartBadge

### CSS / config
- `frontend/src/index.css` — `@keyframes pcshop-shimmer` added

---

## 5. Validation Results

| Check | Result |
|-------|--------|
| `npx tsc --noEmit` | ✅ Exit 0 |
| `npm run lint` | ✅ 0 errors (51 warnings — dev-only fast-refresh) |
| `npm test` (unit) | ✅ **402/402 pass** |
| `npm run test:e2e` (E2E) | ✅ **151/151 pass** |
| `npm run build` | ✅ Exit 0 — no showcase chunks in prod |
| `python3 token_resolver.py` | ✅ Exit 0, 0 fatal errors |
| `python3 validate_contrast.py` | ✅ Exit 0, 67 PASS / 0 FAIL |
| `python3 test_validation.py` | ✅ 33/33 pass |

---

## 6. Visual Review

**Result: APPROVED WITH MINOR DEVIATIONS**  
11 screenshots captured (3 components × 3 themes at desktop; Badge + Card at mobile 390×844).

Findings:
- **COSMETIC**: Badge `default` variant has low separation from Gaming dark background — expected behavior for neutral variant
- **COSMETIC**: Card `shadow-card` nearly invisible in Gaming dark theme — border provides separation instead; spec-correct

Full report: `structure/steps/phase04-component-implementation/artifacts/step39/visual-review.md`

---

## 7. Registry Status

| # | Component | Status |
|---|-----------|--------|
| 1 | ThemeSwitcher | ✅ Implemented (Step 33) |
| 2 | Spinner | ✅ Implemented (Step 37) |
| 3 | Button | ✅ Implemented (Step 37) |
| 4 | IconButton | ✅ Implemented (Step 37) |
| 5 | Input | ✅ Implemented (Step 38) |
| 6 | Radio | ✅ Implemented (Step 38) |
| 7 | Select | ✅ Implemented (Step 38) |
| 8 | Badge | ✅ Implemented (Step 39) |
| 9 | Card | ✅ Implemented (Step 39) |
| 10 | Skeleton | ✅ Implemented (Step 39) |
| 11–43 | Remaining | 🔲 Planned |

**10/43 components implemented.**

---

## 8. Open Technical Debt

No new technical debt added in Step 39. Existing open items:
- TD-05: ProductPrice implementation deferred
- TD-10: Google Fonts on CDN
- TD-13: Dependency vulnerabilities (react-router high, vitest critical)
- TD-14: backend/Dockerfile openssl uncommitted
- TD-15: `--color-action-secondary-active` token missing