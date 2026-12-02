# PCShop — React Component Skill Smoke Tests

**Version:** 1.0 (2026-12-02)
**Phase:** 2 — AI Development Environment (Step 26)
**Status:** Smoke test briefs prepared; skill activation pending session reload

---

## Activation Status

| Verification level | Status |
|-------------------|--------|
| Skill file created | ✅ `.claude/skills/react-component/SKILL.md` |
| Session-local discovery | Pending — requires session reload after creation |
| Explicit invocation (`/react-component`) | Pending — requires fresh session |
| Automatic activation | Never — custom skills are explicitly invoked only |
| Instructions manually read | ✅ This document records the design-time analysis |

**Manual verification instructions:**
1. Start a new Claude Code session from `/home/max/IdeaProjects/pcshop`
2. Check session system-reminder for: `Skill: react-component` with `Path: projectSettings:react-component`
3. Invoke: `/react-component Prepare an implementation brief for the Button component`
4. Confirm: skill instructions are applied; design-system skill is invoked for token resolution; brief covers all required areas; no React source code is generated

---

## Smoke Test A — Button Implementation Brief

**Input:** "Prepare an implementation brief for the PCShop Button component. Cover all three themes, all variants, all interaction states, and planned unit tests. Do not generate React source code."

**Specification source:** `structure/design/components/ui-primitives.md` §1 (Button)

---

### Component Identity

| Property | Value |
|---------|-------|
| Component name | `Button` |
| Layer | UI primitive (`components/ui/Button/`) |
| Catalog | `structure/design/components/ui-primitives.md` §1 |
| Responsibility | Primary interactive text control — labels, optional icons, loading state |
| Shared across | All three themes (CSS tokens only — no structural variants) |

---

### TypeScript Props Contract

```typescript
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';           // default: 'md'
  type?: 'button' | 'submit' | 'reset'; // default: 'button'
  isLoading?: boolean;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  children: React.ReactNode;
  'aria-label'?: string;               // required when no visible text
}
```

**Notes:**
- Extends `React.ButtonHTMLAttributes<HTMLButtonElement>` to inherit `onClick`, `disabled`, `form`, etc.
- `isLoading` is the controlled loading prop. The component suppresses all activation while loading.
- `disabled` follows HTML semantics but Button uses `aria-disabled="true"` to retain focusability (CTA pattern).
- When `isLoading=true`: set `aria-disabled="true"` + `aria-busy="true"`; suppress click and keyboard handlers; show Spinner.
- `variant` is required (no default ambiguity for a core CTA).

---

### Visual Variants and Token Mapping

#### Primary Variant

| Token | Purpose |
|-------|---------|
| `--color-action-primary-bg` | Background fill |
| `--color-action-primary-fg` | Label color |
| `--color-action-primary-hover` | Hover background |
| `--color-action-primary-active` | Active (pressed) background |
| `--radius-button` | Border radius |

**Theme-specific primary backgrounds:**

| Theme | Resolved value | Visual |
|-------|---------------|--------|
| Professional | `#2563EB` (blue) | Solid fill |
| Premium | `#1A1A1A` (graphite) | Solid fill |
| Gaming | `linear-gradient(#7C3AED → #3B0764)` | CSS gradient via `background-image` |

Gaming gradient is set via `background-image` on the `<button>` element. The gradient applies to `primary` variant only.

#### Secondary Variant

| Token | Purpose |
|-------|---------|
| `--color-action-secondary-fg` | Label and icon color |
| `--color-action-secondary-border` | 1px border |
| `--color-action-secondary-hover` | Hover background tint |
| transparent | Background |

#### Ghost Variant

| Token | Purpose |
|-------|---------|
| `--color-text-primary` | Label color |
| transparent | Background |
| none | Border |

#### Shared Tokens (all variants)

| Token | Purpose |
|-------|---------|
| `--color-action-disabled-bg` | Disabled background |
| `--color-action-disabled-fg` | Disabled label |
| `--color-focus-ring` | Focus ring color |
| `--focus-ring-width` | Focus ring width (2px) |
| `--focus-ring-offset` | Focus ring offset (2px) |
| `--font-body` | Font family |
| `--weight-body` | Font weight |
| `--size-body-base` | Font size (md) |

---

### Interaction States

| State | Behavior | CSS approach |
|-------|---------|--------------|
| default | Base variant styles | CSS custom properties |
| hover | Background color change | `:hover` pseudo-class |
| focus-visible | 2px focus ring, 2px offset | `:focus-visible` + `--color-focus-ring` |
| active | Darker background (primary) | `:active` pseudo-class |
| disabled | `--color-action-disabled-*`; cursor not-allowed | `aria-disabled="true"` + pointer/keyboard suppression |
| loading | Spinner + disabled behavior | `aria-disabled="true"` + `aria-busy="true"` + handler suppression |

---

### Disabled and Loading Behavior

**CTA button pattern** (intentional focusability):

| Mechanism | Implementation |
|----------|----------------|
| HTML attribute | Do NOT use native `disabled` (removes from tab order) |
| ARIA | `aria-disabled="true"` retains focusability |
| Activation suppression | Suppress `onClick` in component handler (not via native disabled) |
| Loading state | `aria-disabled="true"` + `aria-busy="true"` both set |
| Screen reader loading | Visually hidden span with "Loading…" or `aria-label` update |
| Duplicate submission | Activation suppressed while `isLoading=true` |

---

### Accessibility Requirements

| Requirement | Implementation |
|-------------|---------------|
| Semantic element | `<button>` (implicit `role="button"`) |
| Accessible name | `children` text; `aria-label` when icon-only |
| Keyboard activation | `Space` and `Enter` — both blocked when disabled/loading |
| Focus ring | `:focus-visible`, `--color-focus-ring`, 2px width, 2px offset |
| Touch target | `min-height: 44px`; `min-width: 44px` via padding |
| Loading announcement | `aria-live` region or `aria-label` update |
| Reduced motion | Spinner animation respects `prefers-reduced-motion: reduce` |

**IMPL_VERIFY (browser-stage):**
- Gaming gradient CTA: #F0F0FF text on #7C3AED gradient start = 5.05:1 target — requires browser Playwright verification (TD-03)
- Focus ring pixel geometry (2px ring, 2px offset) — WCAG 2.4.11 requires browser rendering

---

### Responsive Behavior

No structural layout change between mobile, tablet, and desktop. Minimum 44×44px touch target is achieved via CSS padding on all viewports. No variant file needed.

---

### Shared Implementation Across Themes

One `Button.tsx` component serves all three themes. Theme differences are expressed via CSS custom property tokens that the browser resolves at render time via `data-theme` attribute on `<html>`. The only token with significantly different behavior is `primary` background in Gaming (gradient vs. solid). This is handled via CSS — no structural JSX difference.

---

### Component Dependencies

| Dependency | Reason |
|------------|--------|
| `Spinner` (ui/) | Used in loading state |

---

### Planned Unit Tests (12 cases)

| # | Scenario | Type |
|---|---------|------|
| 1 | Primary variant renders with `--color-action-primary-bg` applied | Rendering |
| 2 | Secondary variant renders with border and transparent background | Rendering |
| 3 | Ghost variant renders with text color only | Rendering |
| 4 | `disabled` prop: `onClick` not called on click | Interaction |
| 5 | `disabled` prop: element remains focusable (not native disabled) | Accessibility |
| 6 | `isLoading=true`: `onClick` not called; `aria-busy="true"` present | Disabled/loading |
| 7 | `isLoading=true`: loading announcement text visible to screen readers | Accessibility |
| 8 | `size="lg"`: larger rendered height than `size="sm"` | Props |
| 9 | Focus ring visible on keyboard focus (`:focus-visible` class) | Keyboard |
| 10 | `aria-disabled="true"` present when `disabled=true` | Accessibility |
| 11 | `aria-label` passed through to button element | Props |
| 12 | Duplicate submission prevented: rapid double-click while loading | Disabled/loading |

---

## Smoke Test B — ProductCard Implementation Brief

**Input:** "Prepare an implementation brief for the PCShop ProductCard component. Cover product data, all interaction states, theme-specific treatment, responsive layout, and planned tests. Do not introduce discounts, ratings, reviews, or unsupported features. Do not invent API fields."

**Specification source:** `structure/design/components/product-and-catalog.md` §21 (ProductCard)
**API contract:** `structure/project.md` CONTRACT section (product fields)

---

### Component Identity

| Property | Value |
|---------|-------|
| Component name | `ProductCard` |
| Layer | Domain component (`components/ProductCard/`) |
| Catalog | `structure/design/components/product-and-catalog.md` §21 |
| Responsibility | Product tile — image, name, price, availability, optional add-to-cart CTA |
| Usage locations | ProductGrid (CatalogPage, FeaturedProducts, RelatedProducts) |
| Shared across | All three themes (CSS tokens — no structural variants confirmed needed) |

---

### TypeScript Props Contract

```typescript
interface ProductCardProps {
  product: {
    id: string;
    name: string;
    slug: string;
    price: number;        // Decimal from API — number in frontend; format via ProductPrice
    imageUrl?: string;    // Optional — show fallback if absent
    imageAlt?: string;    // Optional — fallback to product.name
    categoryName: string;
    stockStatus: 'in_stock' | 'out_of_stock' | 'discontinued';
    stockCount?: number;
    isNew?: boolean;
  };
  variant?: 'default' | 'compact';  // layout density only
  onAddToCart?: (productId: string) => void;
  loading?: boolean;                 // skeleton mode
}
```

**Data ownership:** Data from parent (ProductGrid/FeaturedProducts), which sources from TanStack Query. ProductCard does not fetch data directly.

**Fields not supported:** discounts, sale prices, ratings, reviews, wishlist. These are not in `structure/project.md` and must not be invented.

**Currency:** `price` is `Decimal(10,2)` from the backend — a `number` in the frontend. Formatting via `ProductPrice` component (`Intl.NumberFormat`). D8 (currency convention) is unresolved (TD-05) — do not hardcode format until resolved.

---

### Authoritative Product Data (from `structure/project.md`)

The backend returns product objects with these fields:
- `id` (string), `name`, `slug`, `description`
- `price` (Decimal → number), `stockStatus` (`in_stock` | `out_of_stock` | `discontinued`)
- `stockCount` (optional number), `isActive` (boolean)
- `imageUrl` (optional), `imageAlt` (optional)
- `categoryId`, `categoryName`, `productTypeId`
- Dynamic parameters via `ProductParameter[]` (key/value pairs)

ProductCard renders: name, price, imageUrl, stockStatus. Dynamic parameters are shown as Badges (via `SpecificationBadge`). Do not invent additional fields.

---

### Visual Variants and Token Mapping

**Single component for all themes** — no `ProductCard.gaming.tsx` confirmed needed. All theme differences are CSS token values:

| Token | Purpose |
|-------|---------|
| `--color-bg-card` | Card surface background |
| `--shadow-card` | Card resting shadow |
| `--shadow-card-hover` | Card hover shadow (Gaming: purple glow) |
| `--radius-card` | Card border radius |
| `--color-text-primary` | Product name |
| `--color-text-secondary` | Category name |
| `--product-card-image-aspect` | Image aspect ratio (4/3) |

**Theme-specific visual treatment (via tokens, not JSX variants):**

| Theme | Card surface | CTA | Hover shadow |
|-------|-------------|-----|-------------|
| Premium | White card on warm-white bg | Secondary outline Button | Subtle shadow lift |
| Gaming | `#16161E` on `#0A0A0F` bg | Primary gradient Button | Purple glow (`--shadow-card-hover`) |
| Professional | White card on light-grey bg | Primary blue Button | Standard shadow lift |

---

### Interaction States

| State | Implementation |
|-------|----------------|
| default | Base card shadow; link to ProductPage |
| hover | `--shadow-card-hover`; card lifts visually |
| focus | Focus ring on the card `<a>` element |
| loading | Skeleton placeholders (via Skeleton component) for image, name, price |
| missing image | Placeholder image or themed fallback icon |
| out of stock | `AvailabilityIndicator` shows out-of-stock; CTA disabled or hidden |
| discontinued | Not shown in listing (backend `isActive=false` filter handles this) |

---

### Add to Cart Behavior

- CTA button renders only if `onAddToCart` is provided.
- `onAddToCart(product.id)` is called on button click.
- Button uses the `Button` component (variant: primary for Professional/Gaming; appropriate for Premium).
- Out-of-stock: CTA is disabled (or hidden) — governed by `stockStatus`.
- Loading state: set `isLoading=true` on CTA while cart mutation is in progress.
- `aria-label="Add {product.name} to cart"` on the CTA button.

---

### Image Handling

- Image rendered as `<img>` with `src={product.imageUrl}` and `alt={product.imageAlt ?? product.name}`.
- If `imageUrl` is absent: render themed fallback (placeholder image — no broken img tag).
- Aspect ratio via CSS: `aspect-ratio: var(--product-card-image-aspect)` (4/3).
- `loading="lazy"` for below-fold cards.

---

### Component Dependencies

| Dependency | Reason |
|------------|--------|
| `Button` (ui/) | Add to Cart CTA |
| `ProductPrice` (domain) | Price formatting and display |
| `AvailabilityIndicator` (domain) | Stock status display |
| `Badge` (ui/) | Product parameter badges |
| `Skeleton` (ui/) | Loading skeleton mode |

---

### Accessibility Requirements

| Requirement | Implementation |
|-------------|---------------|
| Semantic container | `<article>` with accessible name from product name |
| Product name | `<h2>` or `<h3>` depending on page heading hierarchy |
| Image | `alt={product.imageAlt ?? product.name}` |
| CTA accessible name | `aria-label="Add {name} to cart"` |
| Card link | `<a href={/products/${product.slug}}>` — keyboard navigable |
| Price | Screen reader text via `ProductPrice` |
| Loading | Skeleton placeholders; `aria-busy` on card |
| Focus ring | From `Button` and `<a>` elements |

---

### Responsive Layout

No structural JSX change between viewports. Layout is controlled via CSS grid in `ProductGrid`. The card itself maintains the same structure at all viewports. The `--product-card-image-aspect` (4/3) is consistent across themes and viewports.

Touch target for the add-to-cart CTA: ≥ 44px via Button's padding.

---

### Planned Tests

#### Unit Tests (Vitest + RTL) — 10 cases

| # | Scenario | Type |
|---|---------|------|
| 1 | Renders product name, category, and price | Rendering |
| 2 | Renders image with correct alt text | Rendering |
| 3 | Renders fallback when imageUrl is absent | Conditional rendering |
| 4 | In-stock: CTA renders and fires onAddToCart | Interaction / Callback |
| 5 | Out-of-stock: CTA is disabled or absent | Disabled state |
| 6 | Loading=true: skeleton renders; no product data shown | Loading |
| 7 | Card link navigates to correct product slug | Props |
| 8 | Discontinued product: component handles gracefully | Edge case |
| 9 | CTA aria-label includes product name | Accessibility |
| 10 | No discount/rating props accepted (TypeScript prevents) | TypeScript contract |

#### Planned Browser Tests (Playwright — Phase 5)

| Scenario | Description |
|---------|-------------|
| Gaming hover shadow | Playwright screenshot verifies purple glow on hover |
| Theme CTA colors | CTA renders correct theme token values per theme |
| Responsive grid | ProductCard fits correctly in 2-col and 3-col grid layouts |
| Keyboard navigation | Card link navigable via Tab; Enter opens ProductPage |

---

## Skill Activation — Manual Equivalent Test

Since the react-component skill was created in this session (not available at session start), the following represents a manual equivalent test based on reading the SKILL.md directly.

**Test input:** Button implementation brief request (above, Smoke Test A)

**Expected skill behavior when active:**
1. Identify component: `Button` in `ui/` layer
2. Load `structure/design/components/ui-primitives.md` §1
3. Invoke design-system skill for token resolution (if available)
4. Report resolved token values per theme
5. Report contrast validation results
6. Produce brief covering: props, variants, states, tokens, accessibility, responsive, tests
7. Stop — do not generate React source code

**Manual observation:** The brief above was produced from SKILL.md instructions without an active skill invocation. It covers all required areas and applies the correct architectural constraints.

**Classification:** This is a manual equivalent test, NOT a confirmed skill invocation. A confirmed invocation requires a fresh session where the skill appears in the system-reminder.

---

## Skill Comparison (§19 — Cooperation Between Skills)

### Three-Skill Overview

| Skill | Identifier | Responsibility | Unique knowledge |
|-------|-----------|----------------|-----------------|
| Frontend Design | `frontend-design:frontend-design` | Creative direction, aesthetic ideation, production HTML/CSS | External design principles; broad frontend patterns |
| Design System | `design-system` | Token resolution, contrast validation, spec compliance | PCShop token values, component specifications, approved visual constraints |
| React Component | `react-component` | React implementation, TypeScript contracts, component tests | PCShop frontend architecture, Zustand/TanStack Query model, accessibility patterns |

### Shared Knowledge

- Component visual states (all three skills know about hover, focus, disabled, loading)
- Semantic HTML accessibility patterns
- CSS custom property usage

### Unique Responsibilities

- **Frontend Design only:** Creative design exploration; layout ideation; typography selection; aesthetic decisions outside approved constraints.
- **Design System only:** Token resolution from actual `.md` files; WCAG contrast ratio calculation; pairs.json validation; specification compliance auditing.
- **React Component only:** TypeScript interface design; React hook patterns; Zustand/TanStack Query integration; Vitest + RTL test strategy; component file structure.

### Potential Overlaps

| Overlap area | Resolution |
|-------------|-----------|
| Disabled button semantics | React Component skill governs (`aria-disabled` for CTA, native `disabled` for inputs). Design System confirms token values for the disabled state. |
| Component visual states | Design System skill loads the catalog spec and reports which states are defined. React Component skill implements them. |
| CSS token usage | Design System skill resolves token values. React Component skill enforces "no hardcoded hex" rule. |
| Responsive behavior | React Component skill handles responsive props/state. Design System skill reports responsive token overrides. |

### Instruction Conflicts Identified

- **Frontend Design skill** would create new fonts, colors, and shadows if prompted freely. PCShop project constraints override this. The design-system and react-component skills prevent unsupported visual choices.
- **Frontend Design skill** may suggest `any`-typed props or class components. The react-component skill enforces strict TypeScript.

### Context Duplication Avoidance

- The react-component skill does not duplicate the design-system skill's token resolution instructions. It delegates token decisions to the design-system skill.
- The design-system skill does not duplicate React implementation patterns. It stops before React code.
- Neither custom skill duplicates the full project documentation (CLAUDE.md points to specs; skills point to CLAUDE.md).

### Cooperation Pattern

```
Task: "Implement Button component"
  │
  ├── /react-component activates
  │     → identifies component, loads catalog spec
  │     → delegates token decisions to design-system skill
  │
  ├── /design-system activates (if available)
  │     → resolves token values per theme
  │     → runs contrast validation
  │     → reports results back
  │
  └── /react-component continues
        → defines TypeScript contract
        → defines implementation brief or React code
        → defines test plan
```

**Note:** Skill chaining (`/react-component` automatically invoking `/design-system`) is NOT automatic. The react-component skill instructs Claude to invoke the design-system skill explicitly when needed. This requires the user (or the skill instructions) to trigger the second skill. No confirmed automatic skill chaining has been verified.
