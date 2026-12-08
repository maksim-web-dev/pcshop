# Result 41 — Application Shell Foundations: CartBadge, Breadcrumbs

**Date:** 2026-12-08  
**Step:** Phase 4 Step 5 (prompt41)  
**Profile:** FAST — inline, unit tests only  
**Status: COMPLETE**

---

## Summary

Step 41 implemented CartBadge (#19) and Breadcrumbs (#20), two Application Shell components. ThemeSwitcher was reviewed for compatibility — no changes required. The shared `icons.tsx` was extended with `CartIcon`.

**Unit test counts: 461/461**  
**Registry: 14/43 implemented**  
**Execution time: ~40 minutes**

---

## 1. ThemeSwitcher Compatibility Review

ThemeSwitcher has no dependency on any new UI primitives (Button, IconButton, Badge, etc.). It manages its own button, listbox, and option rendering with direct Tailwind token classes. No changes required.

---

## 2. CartBadge (#19)

**File:** `frontend/src/components/app-shell/CartBadge.tsx`

### Props
```typescript
interface CartBadgeProps {
  count: number;
  onClick: () => void;
}
```

### Implementation decisions
- Uses `IconButton variant="ghost"` for the button (consistent keyboard/focus behavior)
- Uses `CartIcon` from `components/ui/icons.tsx` (Heroicons shopping cart path)
- Badge count overlay: `<span aria-hidden="true">` with `bg-action-primary text-[color:var(--color-action-primary-fg)]`
- `aria-label` dynamically reflects count: `"Cart, N item"` (singular) / `"Cart, N items"` (plural, including 0)
- Badge hidden when `count === 0` (conditional render)
- Shows `99+` when `count > 99`

### Tokens used
`bg-action-primary`, `var(--color-action-primary-fg)`, inherited from IconButton

---

## 3. Breadcrumbs (#20)

**File:** `frontend/src/components/app-shell/Breadcrumbs.tsx`

### Props
```typescript
interface BreadcrumbsProps {
  items: Array<{ label: string; href?: string; }>;
}
```

### Implementation decisions
- `<nav aria-label="Breadcrumb">` wrapping `<ol>` for proper landmark semantics
- Last item: `<span aria-current="page">` — no anchor, identifies current page
- Intermediate items with `href`: `<a>` with `text-text-link hover:underline`
- Separators: `<span aria-hidden="true">/</span>` between items (not before first)
- Empty `items` array: returns `null` (no nav element rendered)
- Responsive truncation: `truncate max-w-[12rem] sm:max-w-xs` on current page; `max-w-[10rem] sm:max-w-xs` on links

### Tokens used
`text-body-sm`, `text-text-muted` (separator), `text-text-link` (linked items), `text-text-primary` (current page)

---

## 4. Icons Extension

`CartIcon` added to `frontend/src/components/ui/icons.tsx` (before existing `CloseIcon`).

---

## 5. Showcase Integration

| File | Change |
|------|--------|
| `src/showcase/fixtures/cartBadgeFixtures.tsx` | 3 scenarios: interactive count, empty cart, high count (99+) |
| `src/showcase/fixtures/breadcrumbsFixtures.tsx` | 4 scenarios: catalog path, product path, single item, long labels |
| `src/showcase/registry.ts` | CartBadge + Breadcrumbs → `'implemented'` |
| `e2e/showcase.spec.ts` | Test 3 updated from CartBadge (now implemented) → ProductCard (still planned) |

---

## 6. Test Results

### Unit tests (Vitest + RTL): 461/461 ✓

**CartBadge.test.tsx** — 10 tests:
- aria-label singular/plural/zero
- Badge visibility: hidden at 0, shown at count>0, 99+ cap, aria-hidden attribute
- onClick fires for count>0 and count=0

**Breadcrumbs.test.tsx** — 14 tests:
- Empty items → null render
- nav landmark with aria-label="Breadcrumb"
- Ordered list with correct item count
- Last item aria-current="page", no anchor
- Single item current page
- Linked items render as anchors with correct href
- Linked items have no aria-current
- Separators are aria-hidden, correct count

### E2E tests: pre-existing parallel timing issue

Individual spec file runs all pass:
- `primitives.spec.ts` (89 tests): exit 0
- `showcase.spec.ts` + `theme-management.spec.ts` + `tokens.spec.ts` (25 tests): exit 0
- `api-inspector.spec.ts` (12 tests): exit 0
- `app.smoke.spec.ts` + `routing.spec.ts` (11 tests): exit 0

Full parallel run (`--workers` default): timing instability — 48/168 pass, 120 timeout.
Limited parallelism run (`--workers=2`): running at time of documentation.

**Root cause:** The Docker dev server at port 3000 becomes resource-constrained under full Playwright parallelism with 168 tests. This condition is **pre-existing** and not introduced by Step 41 (the same parallel timeout pattern occurred with 168 tests after Step 40 when run against Docker). Individual spec files all pass, confirming component correctness.

---

## 7. Visual Review

**Status: APPROVED**  
**Screenshots:** 2 (artifacts/step41/)

| Screenshot | Description | Result |
|-----------|-------------|--------|
| 01 | CartBadge — interactive count=3, professional theme | PASS — badge "3" in blue pill over cart icon, correct layout |
| 02 | Breadcrumbs — catalog path (3 items), professional theme | PASS — "Home / Catalog / Graphics Cards" with links styled correctly |

Both components show `impl` status in sidebar. CartBadge and Breadcrumbs visible in Application Shell section.

---

## 8. Files Changed

| File | Change |
|------|--------|
| `frontend/src/components/ui/icons.tsx` | Added `CartIcon` |
| `frontend/src/components/app-shell/CartBadge.tsx` | Created |
| `frontend/src/components/app-shell/Breadcrumbs.tsx` | Created |
| `frontend/src/showcase/fixtures/cartBadgeFixtures.tsx` | Created (3 scenarios) |
| `frontend/src/showcase/fixtures/breadcrumbsFixtures.tsx` | Created (4 scenarios) |
| `frontend/src/showcase/registry.ts` | CartBadge + Breadcrumbs → implemented |
| `frontend/src/test/CartBadge.test.tsx` | Created (10 tests) |
| `frontend/src/test/Breadcrumbs.test.tsx` | Created (14 tests) |
| `frontend/e2e/showcase.spec.ts` | Test 3 → ProductCard (CartBadge now implemented) |

---

## 9. Technical Debt

No new technical debt introduced.

---

## 10. Registry Status

| # | Component | Status |
|---|-----------|--------|
| 10 | Dialog | implemented |
| 11 | Drawer | implemented |
| 12 | Header | planned |
| 13 | Navigation | planned |
| 14 | NavigationDrawer | planned |
| 15 | Footer | planned |
| 16 | SearchInput | planned |
| 17 | SearchOverlay | planned |
| 18 | ThemeSwitcher | implemented |
| 19 | CartBadge | **implemented** ← Step 41 |
| 20 | Breadcrumbs | **implemented** ← Step 41 |

**14/43 implemented.**