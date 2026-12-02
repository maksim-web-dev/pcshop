# PCShop — Component Showcase Specification

**Version:** 1.0 (2026-12-02)
**Status:** Specification — implementation technology decision deferred

The component showcase is a development-only tool for rendering all 43 PCShop components in isolation, across all themes, viewport sizes, and states. It is not part of the production build.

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
- Showcase is accessible only in development builds (NODE_ENV=development or a dedicated `showcase` build flag).
- Showcase does not appear in production bundles.
- Showcase does not use production API endpoints — all data from mock fixtures.

---

## Theme Switching

| Requirement | Implementation note |
|-------------|-------------------|
| Switch between Premium, Gaming, Professional without page reload | Same `themeStore` as production; `data-theme` on wrapper element |
| Each component view shows all three themes simultaneously | Side-by-side comparison layout |
| Theme-specific showcase backgrounds | Use `--color-bg-page` token from active theme |

---

## Viewport Validation

| Viewport preset | Width | Use |
|----------------|-------|-----|
| Mobile S | 375px | Minimum supported mobile |
| Mobile L | 428px | Large modern phone |
| Tablet | 768px | iPad/tablet breakpoint |
| Desktop | 1280px | Standard desktop |
| Wide desktop | 1440px | Gaming 4-col verification |

Showcase includes a viewport resizer — allows dragging or preset selection. Actual device testing is separate.

---

## Component Variants Coverage

For each component, the showcase renders:

1. All `variant` prop values (primary, secondary, ghost; in-stock, out-of-stock; etc.)
2. All `size` prop values
3. All interaction states (requires CSS pseudo-class overrides for hover/focus in static display)
4. Loading states with Skeleton and Spinner
5. Error states with error messages
6. Business domain states (out-of-stock, missing image, etc.)
7. Edge cases: empty strings, very long text, missing optional props

---

## Mock Data

All showcase instances use mock data fixtures, not live API calls.

| Data type | Mock source |
|-----------|------------|
| Products | `src/mocks/products.ts` (or equivalent) — 10–20 representative products |
| Categories | `src/mocks/categories.ts` — all major categories |
| Filters | `src/mocks/filters.ts` — representative filter options |
| Long text | Mock descriptions with 50+ words to test truncation |
| Missing fields | Mock products with missing `imageUrl`, short names, etc. |

Currency format in mock data: `$1,799` format per design decision D8 (unresolved — confirm at implementation).

---

## Accessibility Examples

Showcase includes dedicated accessibility validation views:

| View | Purpose |
|------|---------|
| Focus order visualization | Highlights tab order across a full component |
| Screen reader simulation | Shows what a screen reader would announce (approximate) |
| Keyboard navigation guide | Demonstrates keyboard interaction for each interactive component |
| Color contrast checker | Shows token combinations with computed contrast ratios |

---

## Visual Regression Testing Targets

The showcase doubles as the target for visual regression screenshots:

| Strategy | Detail |
|----------|--------|
| Screenshot on each showcase route | Captured by Playwright in CI |
| Three themes per component | 3 screenshots per component minimum |
| Three viewport sizes per component | Mobile, tablet, desktop |
| State variants | Default + hover + focus + error per component |
| Total target screenshots | ~600–900 (43 components × 3 themes × 3 viewports × 2–3 states) |

Playwright visual regression is specified in `structure/plan_frontend_testing.md`.

---

## Showcase Route Structure (Proposed)

```
/showcase/                          → Index of all components
/showcase/primitives/button         → Button component showcase
/showcase/primitives/input          → Input component showcase
...
/showcase/shell/header              → Header component showcase
...
/showcase/product/product-card      → ProductCard showcase
...
/showcase/sections/hero-banner      → HeroBanner showcase
...
```

---

## Implementation Technology

**Decision deferred.** Options under consideration:

| Option | Pros | Cons |
|--------|------|------|
| Custom internal showcase (hand-built routes) | No dependencies; full control | Manual maintenance; more setup |
| Storybook | Industry standard; addons ecosystem | External dependency; larger setup |
| Histoire (Vue) | Lightweight | Not React-native |
| Ladle | Minimal Storybook alternative | Less ecosystem support |

**Constraint (prompt21):** Do not install Storybook or another showcase library until the technology decision is approved. Record as a pending architectural decision.

The showcase specification is finalized independently of the technology choice. The spec can be implemented in any framework that supports isolated component rendering and theme switching.

---

## Development Workflow Integration

Once implemented, the showcase is used:

1. During component development — verify before integration.
2. During design review — present components to stakeholders in all themes.
3. During CI — run visual regression comparisons against stored baselines.
4. During accessibility review — manual testing of ARIA and keyboard behavior.

---

## Open Decision

| Item | Status | Notes |
|------|--------|-------|
| Showcase implementation technology | Pending | Custom vs Storybook vs alternative |
| CI screenshot storage | Pending | Git LFS vs external storage |
| Screenshot comparison threshold | Pending | Pixel diff tolerance for CI |