# PCShop — Shared Design System Specification

**Version:** 1.1 (2026-12-02)
**Status:** Specification — visual baseline approved 2026-12-02; final pre-implementation approval (Step 12) required before frontend code is written
**Phase:** Design Step 8
**Covers:** Design System objectives, token architecture, multi-theme architecture,
component inventory, accessibility foundations, typography, file structure, AI rules, governance

---

## 1. Design System Objectives

1. **Single product identity.** One codebase, one application, three visual interpretations of the same computer hardware store.
2. **Three distinct visual themes.** `premium`, `gaming`, `professional` are immediately distinguishable in every component, every viewport, every state.
3. **Shared business functionality.** Every feature is available in every theme — filtering, search, cart, pagination, navigation — with no theme-exclusive capability.
4. **Reusable components.** A component is written once, styled via tokens, and works in all three themes without conditional business-logic branches.
5. **Consistent interaction patterns.** Users learn one interaction model (drawer, filter, pagination, cart) regardless of which theme is active.
6. **Accessibility.** WCAG 2.2 AA is the target for all three themes. No component ships without visible focus rings, semantic HTML, and correct ARIA roles.
7. **Responsive behavior.** Mobile-first CSS. All pages function at 390px, 768px, and 1440px. No horizontal overflow at any breakpoint.
8. **Maintainability.** Token changes in CSS automatically cascade to all components. No hardcoded color values exist in component files.
9. **AI-assisted development.** The Design System is the primary context document for AI agents generating and reviewing components. All rules are explicit and machine-readable.

---

## 2. Source-of-Truth Hierarchy

The following sources govern all design and implementation decisions. When sources conflict,
higher entries in the hierarchy take precedence. AI agents must report conflicts rather than
silently inventing resolutions.

| Priority | Source | Authority |
|----------|--------|-----------|
| 1 | **Backend API contracts** (`structure/project.md` CONTRACT section) | Authoritative for all runtime data, endpoint signatures, field names, pagination, and supported filter parameters. No UI decision changes API behavior. |
| 2 | **Human-approved design decisions** (D1–D7, sign-off on 9 primary designs) | Authoritative for all visual and UX behavior decisions. Nothing in steps 3 and below overrides these. |
| 3 | **This Shared Design System** (`design-system.md`) | Authoritative for token architecture, component contracts, accessibility rules, and AI consumption rules across all themes. |
| 4 | **Theme-specific design guidance** (`stitch/{page}/{theme}/approved-design-guidance.md`) | Authoritative for visual token values, component appearance, and implementation corrections per page per theme. |
| 5 | **Page specifications** (`design/pages/{page}.md`) | Authoritative for page-level structure, section inventory, and behavioral requirements. |
| 6 | **Generated Stitch screenshots** (`v1-generated.png`, `v2-generated.png`) | Visual reference only — not a production specification. Thumbnail preview sizes are not viewport specifications. |
| 7 | **Generated Stitch HTML and DESIGN.md** (`v1-code.html`, `v2-code.html`, `DESIGN.md`) | Implementable CSS token values can be extracted, but HTML is a visual reference, not production source code. Original Stitch exports must remain unchanged. |

**Explicit rules for AI agents:**
- Backend contracts are authoritative for runtime data and supported API behavior. Do not invent API fields that are not in `project.md`.
- Generated HTML is a visual reference, not production source code. Do not copy Stitch HTML into React components verbatim.
- Original Stitch exports must remain unchanged (`v1-code.html`, `v2-code.html`, `DESIGN.md`, `v1-generated.png`, `v2-generated.png`).
- Normalized design documentation (`approved-design-guidance.md` files) resolves inconsistencies found in generated Stitch artifacts.
- When a conflict exists between two specification sources, report it explicitly. Do not choose silently.

---

## 3. Design Foundations

### 3.1 Brand Identity

PCShop is a computer hardware store. All three themes represent the same product — not three independent applications.

| Principle | Rule |
|-----------|------|
| Functional parity | Every feature available in every theme — no theme-exclusive capability |
| Product primacy | Product image is the visual hero on every product-focused page |
| Information clarity | Price, name, and stock status are always immediately visible without scrolling or interaction |
| No dark patterns | No fake urgency, no hidden pricing, no misleading availability claims |

### 3.2 Visual Hierarchy

Shared hierarchy rules apply to all themes. Only the visual treatment (color, font, spacing) varies.

**Product catalog card (all themes):**
1. Product image (largest element, top of card)
2. Product name
3. Price
4. Parameter badges
5. Availability indicator
6. Add to Cart action

**Product detail page (all themes):**
1. Product image (dominant, left column on desktop)
2. Product name + Price
3. Availability
4. Add to Cart CTA
5. Parameter specifications
6. Description

**Catalog page (all themes):**
1. Active filter chips and result count (above grid)
2. Product grid
3. Filter sidebar (secondary, persistent on desktop)
4. Pagination

### 3.3 Color Semantics

Each theme uses its own accent palette. Semantic colors carry system-level meaning distinct from decorative accents:

| Semantic role | Premium | Gaming | Professional |
|---------------|---------|--------|-------------|
| **Primary action** | Graphite `#1A1A1A` | Purple `#8B5CF6` | Blue `#2563EB` |
| **Background** | Warm off-white `#FAFAF8` | Near-black `#0A0A0F` | Cool gray `#F3F4F6` |
| **Card surface** | White `#FFFFFF` | Dark `#111118` | White `#FFFFFF` |
| **Primary text** | `#1A1A1A` | `#F0F0FF` | `#111827` |
| **Secondary text** | `#5C5C5C` | `#A0A0C0` | `#4B5563` |
| **Card border** | `#E5E0DB` | `#1E1E2E` | `#E5E7EB` |
| **In-stock indicator** | Text-only `#5C5C5C` | Cyan text `#22D3EE` | Green dot+text `#059669`/`#047857` |
| **Availability (out-of-stock)** | Text-only `#5C5C5C` | Cyan text `#22D3EE` | Gray dot+text `#6B7280` |
| **Focus ring** | `#1A1A1A` | `#22D3EE` | `#2563EB` |
| **Semantic error** | Red permitted in error messages | Red permitted in error messages | Red permitted in error messages |
| **Semantic warning** | Amber permitted in warnings | Amber permitted in warnings | Amber permitted in warnings |
| **Semantic success (non-availability)** | Green permitted in success toasts | Green permitted in success toasts | Green permitted in success toasts |

**Color independence rule:** Availability, error, success, and warning states must never rely on color alone. Text or icon must always accompany color.

### 3.4 Typography Hierarchy

| Theme | Display font | Body font | Character |
|-------|-------------|-----------|-----------|
| Premium | Playfair Display (serif) | DM Sans | Editorial, classical, restrained |
| Gaming | Rajdhani (geometric sans) | Inter | Futuristic, uppercase, decisive |
| Professional | Inter only | Inter | Information-rich, weight hierarchy only |

**Shared rules:**
- Display fonts are reserved for headlines and section headings — never for prices, navigation, or badges
- Font families are loaded theme-aware: only the active theme's display font loads at startup
- Gaming Rajdhani headlines are always UPPERCASE — never sentence case
- Premium Playfair Display is never used at the same visual level as DM Sans (avoid mixed hierarchy)

### 3.5 Layout System

All pages use a centered container with a maximum width and horizontal gutters defined per theme.

| Theme | Max-width | Desktop gutter | Tablet gutter | Mobile gutter |
|-------|-----------|---------------|--------------|--------------|
| Premium | 1280px | 80px | 40px | 20px |
| Gaming | 1360px | 60px | 32px | 16px |
| Professional | 1320px | 60px | 32px | 16px |

**Container token:** `--page-max-width`, `--page-gutter` per theme.

### 3.6 Spacing System

Spacing tokens augment Tailwind defaults. The spacing philosophy varies by theme:

| Theme | Density | xl spacing | Philosophy |
|-------|---------|-----------|-----------|
| Premium | Low — generous whitespace | 40px | Whitespace is structural |
| Gaming | Medium | 36px | Information density with visual atmosphere |
| Professional | Medium-high | 32px | Maximum information, minimum waste |

Tokens: `--spacing-xs`, `--spacing-sm`, `--spacing-md`, `--spacing-lg`, `--spacing-xl`, `--spacing-2xl`

### 3.7 Container Sizing

| Element | Value |
|---------|-------|
| Filter sidebar width | 240–280px (theme-specific, desktop only) |
| ProductPage gallery | 480–520px (theme-specific, desktop left column) |
| Max description width | `max-w-prose` / 720–800px (theme-specific) |
| Header height | 64–72px desktop, 56–60px mobile (theme-specific) |

### 3.8 Border System

Borders communicate surface boundaries and hierarchy without decorative color.

| Token | Usage |
|-------|-------|
| `--border-width-default` | 1px (all themes) |
| `--border-width-active` | 2px (focus rings, selected thumbnails, active nav) |
| `--color-border-default` | Card/input borders (`--outline`) |
| `--color-border-active` | Active/focus borders (`--primary`) |

### 3.9 Shape (Border Radius)

| Theme | Cards | Buttons | Badges | Pills |
|-------|-------|---------|--------|-------|
| Premium | 4px | 4px | 2px | Forbidden |
| Gaming | 6px | 6px | 3px | Available for filter chips |
| Professional | 8px | 6px | 4px | Available for filter chips |

Cart badges are always `border-radius: 9999px` (rounded-full) in all three themes.

### 3.10 Shadow and Glow

| Theme | Card hover | Focus | Surface lift |
|-------|-----------|-------|-------------|
| Premium | Soft ambient shadow | 2px `#1A1A1A` ring | Minimal box-shadow |
| Gaming | Purple glow `0 0 24px rgba(139,92,246,0.35)` | 2px `#22D3EE` ring | Elevated surface color change |
| Professional | Blue tint shadow `0 4px 12px rgba(37,99,235,0.12)` | 2px `#2563EB` ring | Standard box-shadow |

Tokens: `--shadow-card`, `--shadow-card-hover`, `--shadow-sticky`, `--glow-card-hover` (Gaming)

### 3.11 Iconography

Icon library selection is deferred to the Design Token task (Step 9). Requirements:

- One icon library used consistently across all three themes
- No theme-exclusive icon sets
- Icons are purely decorative or supplementary — never the sole carrier of meaning
- Minimum icon size: 16px; interactive icon buttons: 24px minimum with 44×44px tap target

### 3.12 Product Imagery

- Product images are always served from `product.imageUrls[]` from the backend
- Stitch-generated placeholder images (`lh3.googleusercontent.com/aida/`) must not appear in production
- When `imageUrls[]` is empty: show a theme-specific placeholder rectangle (no broken image icon)
  - Premium: `#EEEBE7` warm gray
  - Gaming: `#111118` dark with subtle shimmer animation (reduced-motion: static)
  - Professional: `#F3F4F6` cool gray
- Minimum resolution: 800×800px for catalog cards, 1200×900px for product detail hero
- Format: WebP with JPEG fallback; `loading="lazy"` below fold, `loading="eager"` above fold
- Aspect ratio: 4:3 for catalog cards, 1:1 or 4:3 for product gallery (theme-specific)

### 3.13 Motion

| Theme | Speed | Character | Usage |
|-------|-------|-----------|-------|
| Premium | Slow (250–400ms) | Ease-out, reserved | Card hover shadow, hover CTA reveal |
| Gaming | Fast (100–180ms) | Ease-in-out, expressive | Card hover glow, navigation underline draw |
| Professional | Moderate (100–160ms) | Ease, purposeful | Card hover shadow, focus transitions |

**Reduced-motion:** All CSS animations and transitions must be disabled when `prefers-reduced-motion: reduce` is active. Functionality is preserved — only the transition duration collapses to `0.01ms`.

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

### 3.14 Responsive Behavior

Covered in detail in `responsive-design.md` and `responsive-component-matrix.md`. Key rules:

- CSS breakpoints: `md: 768px` (tablet), `lg: 1024px` (desktop) — Tailwind defaults
- Test viewports (Playwright): 390px, 768px, 1440px — separate from CSS breakpoints
- Mobile-first CSS: base styles for mobile, `md:` and `lg:` for wider viewports
- Minimum interactive area: 44×44px on all breakpoints, not just mobile
- No horizontal overflow at any breakpoint
- Semantic tokens, not JS media queries, control responsive behavior where possible

### 3.15 Accessibility

Target: WCAG 2.2 AA. Requirements apply to all three themes equally.

| Requirement | Standard |
|-------------|----------|
| Text contrast (normal text) | ≥ 4.5:1 |
| Text contrast (large text: ≥24px or ≥18.67px bold) | ≥ 3:1 |
| Focus ring | Always visible, 2px minimum, never `outline: none` without replacement |
| Interactive target | ≥ 44×44px (project requirement, stricter than WCAG minimum) |
| Keyboard navigation | All interactive elements reachable and operable via keyboard |
| Screen reader | Semantic HTML, meaningful alt text, correct ARIA roles and labels |
| Reduced motion | `prefers-reduced-motion: reduce` disables all animations |
| Color independence | States never conveyed by color alone |

WCAG compliance is not verified on mockups. Run axe-core and Playwright accessibility scans after implementation.

---

## 4. Design Token Architecture

Design tokens are the bridge between approved design decisions and CSS implementation.
Full token value tables are defined in Design Step 9. This section defines the architecture.

### 4.1 Token Layers

Three token layers, from most general to most specific:

**Layer 1 — Primitive tokens**
Raw, non-semantic values: exact hex colors, rem sizes, font names, millisecond durations.

```css
/* primitives — not referenced by components */
--primitive-color-purple-500: #8B5CF6;
--primitive-size-4: 1rem;
--primitive-font-rajdhani: 'Rajdhani', system-ui, sans-serif;
```

**Layer 2 — Semantic tokens**
Role-based aliases that derive from primitive tokens. These are the primary tokens used by components.

```css
/* semantic — components reference these */
--color-bg-primary: var(--primitive-color-warm-white);
--color-text-primary: var(--primitive-color-graphite-900);
--color-accent-primary: var(--primitive-color-graphite-900);
--color-border-default: var(--primitive-color-warm-100);
```

**Layer 3 — Component tokens**
Component-specific overrides. Only introduce when semantic tokens cannot satisfy the requirement without ambiguity.

```css
/* component-specific — use sparingly */
--card-shadow: var(--shadow-card);
--btn-radius: var(--radius-button);
--skeleton-base: var(--primitive-color-warm-100);
--skeleton-highlight: var(--primitive-color-warm-50);
```

### 4.2 Naming Conventions

```
--{category}-{role}-{modifier?}
```

| Category | Examples |
|----------|---------|
| `--color-` | `--color-bg-primary`, `--color-text-muted`, `--color-accent-primary`, `--color-border-default`, `--color-focus-ring` |
| `--font-` | `--font-family-display`, `--font-family-body`, `--font-size-display-lg` |
| `--spacing-` | `--spacing-xs`, `--spacing-sm`, `--spacing-md`, `--spacing-lg`, `--spacing-xl`, `--spacing-2xl` |
| `--radius-` | `--radius-card`, `--radius-button`, `--radius-badge` |
| `--shadow-` | `--shadow-card`, `--shadow-card-hover`, `--shadow-sticky` |
| `--duration-` | `--duration-fast`, `--duration-base`, `--duration-slow` |
| `--easing-` | `--easing-out`, `--easing-in-out` |
| `--page-` | `--page-max-width`, `--page-gutter` |

**Rules:**
- All tokens are kebab-case
- No `camelCase` token names
- No numbers as first character
- Semantic names describe role, not visual value: `--color-accent-primary`, not `--color-purple`

### 4.3 CSS Custom Property Architecture

Tokens are defined per theme inside `[data-theme="<theme>"]` selectors:

```css
/* Professional (default) */
:root {
  --color-bg-primary: #F3F4F6;
  --color-accent-primary: #2563EB;
  --font-family-display: 'Inter', system-ui, sans-serif;
}

/* Premium override */
[data-theme="premium"] {
  --color-bg-primary: #FAFAF8;
  --color-accent-primary: #1A1A1A;
  --font-family-display: 'Playfair Display', Georgia, serif;
}

/* Gaming override */
[data-theme="gaming"] {
  --color-bg-primary: #0A0A0F;
  --color-accent-primary: #8B5CF6;
  --font-family-display: 'Rajdhani', system-ui, sans-serif;
}
```

The `:root` block defines the default (`professional`) values. `[data-theme]` blocks override only the values that differ.

### 4.4 Theme Inheritance

Each theme definition inherits all unspecified tokens from `:root` (professional defaults). Token overrides are additive — no token needs to be duplicated if it has the same value across themes.

### 4.5 TailwindCSS Mapping

TailwindCSS `tailwind.config.ts` maps semantic tokens to Tailwind utility classes:

```js
// tailwind.config.ts
theme: {
  extend: {
    colors: {
      'bg-primary': 'var(--color-bg-primary)',
      'accent-primary': 'var(--color-accent-primary)',
      'text-primary': 'var(--color-text-primary)',
      'text-muted': 'var(--color-text-muted)',
      'border-default': 'var(--color-border-default)',
    },
    fontFamily: {
      display: 'var(--font-family-display)',
      body: 'var(--font-family-body)',
    },
  },
}
```

Components use Tailwind semantic classes, never raw color values:

```tsx
// Correct — uses semantic token
<button className="bg-accent-primary text-on-accent font-body">

// Wrong — hardcoded color
<button className="bg-[#2563EB] text-white">
```

### 4.6 Token Ownership

| Ownership | Location | Modified by |
|-----------|---------|-------------|
| Primitive tokens | `frontend/src/themes/primitives.css` | Design System Architect |
| Semantic tokens per theme | `frontend/src/themes/{theme}.css` | Design System Architect + human approval |
| TailwindCSS config | `frontend/tailwind.config.ts` | Design System Architect |
| Component-specific tokens | Within the component CSS module (if any) | Frontend Developer, with justification |

### 4.7 Rules for Introducing New Tokens

Before adding a token, verify:
1. No existing semantic token covers this role
2. The same visual value is reused in 2+ unrelated contexts (otherwise use a local value)
3. The token requires a different value in at least one theme (otherwise it is not a token — use a fixed value)
4. All three theme values are defined before the token ships

Do not create tokens for one-off local values. Three similar tokens in similar contexts signal a need for a component token only if CSS tokens are insufficient.

### 4.8 Theme-Specific Overrides

Theme overrides exist in the `[data-theme]` CSS blocks. When a component requires a visual value that differs across all three themes, that value should be a semantic token, not a conditional className in JSX.

If the layout *structure* (not visual style) differs between themes, a presentation variant is required (see §7).

### 4.9 Responsive Token Behavior

Most tokens have a single value used across all breakpoints. Exceptions:
- Typography display sizes scale down at mobile (via responsive Tailwind utilities)
- Page gutters change at breakpoints (via `--page-gutter` or Tailwind responsive prefix)
- Font sizes for headlines use Tailwind `text-2xl md:text-3xl lg:text-5xl` patterns

No CSS media queries are written inside token definition files. Responsive behavior lives in component classes.

### 4.10 Semantic Color Rules

Semantic colors carry system-level meaning distinct from theme decorative palettes:

| Role | Usage | Per-theme constraint |
|------|-------|---------------------|
| `--color-semantic-error` | Form validation errors, destructive actions | Red; not used as decorative accent |
| `--color-semantic-warning` | Low stock, caution states | Amber; not used as decorative accent |
| `--color-semantic-success` | Cart confirmation toasts, order confirmations | Green; not used as product card decoration |
| `--color-availability-in-stock` | Availability indicator text/dot | Theme-specific: `#5C5C5C` / `#22D3EE` / `#047857` |
| `--color-availability-out-of-stock` | Availability indicator text/dot | Theme-specific: `#5C5C5C` / `#22D3EE` / `#6B7280` |

Semantic success green is distinct from the gaming theme's prohibition on green accents — it applies only to system feedback contexts, not product card decoration.

### 4.11 Reduced-Motion Tokens

```css
--duration-fast: 100ms;
--duration-base: 150ms;
--duration-slow: 300ms;
```

Under `prefers-reduced-motion: reduce`, all durations collapse to `0.01ms` via the global override rule (§3.13). Components do not need individual reduced-motion checks.

---

## 5. Multi-Theme Architecture

### 5.1 Theme Identifiers

| Identifier | Display name | Default |
|------------|-------------|---------|
| `professional` | Modern Technology Store | **Yes** |
| `premium` | Premium Minimalism | No |
| `gaming` | Gaming & Technology | No |

TypeScript type: `type ThemeId = 'professional' | 'premium' | 'gaming'`

### 5.2 Root Attribute

The active theme is applied as a `data-theme` attribute on the `<html>` element:

```html
<html data-theme="gaming">
```

CSS custom property blocks keyed to `[data-theme="gaming"]` activate the gaming token set.
The React component tree does not re-render when the theme changes — only the CSS custom properties change.

### 5.3 Zustand Theme State

A single Zustand `themeStore` holds the active theme identifier:

```ts
interface ThemeStore {
  theme: ThemeId;
  setTheme: (theme: ThemeId) => void;
}
```

There is **one source of truth** for active theme. No other component, context, or store duplicates theme state.

### 5.4 localStorage Persistence

- Key: `pcshop-theme`
- Written: on every `setTheme()` call
- Read: on app mount (`App.tsx` or `main.tsx`), before first render
- Invalid or missing value: fall back to `professional`
- Safe fallback code:
  ```ts
  const stored = localStorage.getItem('pcshop-theme');
  const isValid = ['professional', 'premium', 'gaming'].includes(stored ?? '');
  const theme: ThemeId = isValid ? (stored as ThemeId) : 'professional';
  ```

### 5.5 Prevention of Incorrect-Theme Flashing

Applying `data-theme` from `main.tsx` does **not** guarantee no flash — React hydration has not yet run when the browser begins painting. The only reliable approach is a blocking inline `<script>` in `index.html` that runs synchronously before any CSS is applied:

```html
<!-- index.html — inline script, synchronous, no defer/async -->
<script>
  (function() {
    var VALID = ['premium', 'gaming', 'professional'];
    var stored;
    try { stored = localStorage.getItem('pcshop-theme'); } catch (e) { stored = null; }
    var theme = VALID.indexOf(stored) !== -1 ? stored : 'professional';
    document.documentElement.setAttribute('data-theme', theme);
  })();
</script>
```

This script:
1. Runs synchronously before the browser renders any visible content
2. Handles missing or invalid `localStorage` values by falling back to `'professional'`
3. Handles `localStorage` being unavailable (e.g., private browsing with strict settings) via the `try/catch`
4. Sets `data-theme` on `<html>` before CSS custom property blocks are applied

`main.tsx` reads the same persisted value and passes it to `themeStore` as the initial state — it must not independently set `data-theme` again on first render.

### 5.6 Theme-Aware Font Loading

The active persisted theme is known at startup (from `localStorage` or the `'professional'` default). Load only the fonts required by that theme at startup, not always Inter.

**Font requirements by theme:**
- `professional`: Inter (body + display)
- `premium`: Playfair Display (display) + DM Sans (body)
- `gaming`: Rajdhani (display) + Inter (body)

**Loading strategy:**
1. **Startup:** Load only the two font families required by the active persisted theme
2. **After first visible render** (`requestIdleCallback` or `setTimeout(fn, 0)` as fallback): prefetch the remaining inactive theme fonts as low-priority hints
3. **On first theme switch:** font is either already prefetched or loads on demand; `font-display: swap` minimizes layout shift
4. **Browser cache:** subsequent theme switches are instant after first use

**`requestIdleCallback` fallback:** Not all browsers support `requestIdleCallback` (notably older Safari). Use this pattern:
```js
const schedule = typeof requestIdleCallback === 'function'
  ? requestIdleCallback
  : (cb) => setTimeout(cb, 50);
schedule(() => prefetchInactiveThemeFonts());
```

**Do not** preload all fonts unconditionally at startup — this wastes bandwidth for fonts the user may never see.

### 5.7 Theme Switching Lifecycle

```
1. User clicks ThemeSwitcher option
2. themeStore.setTheme(newTheme) — Zustand state update
3. localStorage.setItem('pcshop-theme', newTheme) — persistence
4. App.tsx reads theme, sets data-theme="{newTheme}" on <html>
5. CSS custom property block for the new theme becomes active
6. All components reflect the new visual theme via CSS
```

**Theme switching must NOT:**
- Reset navigation state (URL, React Router location)
- Reset cart state (Zustand cartStore)
- Reset search query (URL `?search=` param)
- Reset applied filters (URL `?params.*`, Zustand filterStore)
- Reset gallery selection (local component state)
- Reset quantity selector (local component state)
- Trigger API requests (TanStack Query cache is not invalidated)
- Remount entire pages (the React component tree is preserved)
- Scroll to top (page position is preserved)

### 5.8 Shared Application State

State that persists across theme switches:

| State | Owner | Persistence |
|-------|-------|------------|
| Active theme | Zustand themeStore | localStorage `pcshop-theme` |
| Cart items | Zustand cartStore | Zustand in-memory (optionally localStorage) |
| Applied filters | URL query params + Zustand filterStore | URL (`?params.*`, `?categoryId=`, etc.) |
| Active search query | URL query param | URL (`?search=`) |
| Current page (catalog) | URL query param | URL (`?page=`) |
| Sort selection | URL query param | URL (`?sortBy=`, `?sortDir=`) |
| Selected gallery image | Local component state | Resets on product navigation |
| Quantity selector | Local component state | Resets on product navigation |

### 5.9 Shared API Query Keys

TanStack Query queryKeys must be consistent across all themes. Theme changes must not invalidate any query:

```ts
['products', { productTypeId, categoryId, search, sortBy, sortDir, page, params }]
['product', productId]
['categories', productTypeId]
['productTypes']
['categoryParameters', categoryId]
['parameterValues', categoryId, paramKey]
```

### 5.10 Separation of Visual and Business Logic

| Layer | Contains | Does not contain |
|-------|---------|-----------------|
| CSS tokens | Visual appearance | Business rules, API calls |
| React components | Rendered UI | Direct store reads (use hooks) |
| Custom hooks | Business logic, API wiring | Visual styles |
| Zustand stores | Client state | Derived server state |
| TanStack Query | Server state | Client-only state (cart, theme) |

---

## 6. Shared Component Inventory

Components are listed with their responsibility, theme-specific visual treatment, responsive behavior,
and whether CSS tokens alone are sufficient or a presentation variant is required.

**Presentation variant** = the component needs structurally different JSX or significant layout branching per theme, not just CSS differences.

### 6.1 UI Primitives

#### Button

| Attribute | Detail |
|-----------|--------|
| Responsibility | Trigger actions (CTA, form submit, navigation-action) |
| Pages | All pages |
| Shared behavior | `variant`: `primary | secondary | ghost`; `size`: `sm | md | lg`; `fullWidth`; `disabled`; `loading` |
| Theme visual | Premium: graphite fill/4px radius; Gaming: purple gradient/6px radius/UPPERCASE; Professional: blue fill/6px radius |
| Responsive | Primary CTAs full-width on mobile; minimum 48px height |
| Dependencies | None |
| Presentation variant | No — CSS tokens |

#### IconButton

| Attribute | Detail |
|-----------|--------|
| Responsibility | Icon-only actions (search open, close drawer, cart, hamburger) |
| Pages | All pages |
| Shared behavior | `aria-label` required; ≥44×44px tap target; `tooltip` optional |
| Theme visual | Focus ring color per theme |
| Responsive | Same at all viewports |
| Dependencies | Icon library |
| Presentation variant | No — CSS tokens |

#### Input

| Attribute | Detail |
|-----------|--------|
| Responsibility | Text input with label and error state |
| Pages | SearchInput, QuantitySelector, FilterPanel |
| Shared behavior | `type`, `label`, `placeholder`, `error`, `disabled`; associated `<label>` required |
| Theme visual | Premium: pill border; Gaming: dark surface/cyan focus ring; Professional: rectangular/blue focus ring |
| Responsive | Full-width on mobile; `font-size: 1rem` minimum to prevent iOS zoom |
| Dependencies | None |
| Presentation variant | No — CSS tokens |

#### Radio

| Attribute | Detail |
|-----------|--------|
| Responsibility | Single-select filter options in FilterPanel/FilterDrawer |
| Pages | CatalogPage |
| Shared behavior | Inside `<fieldset><legend>` groups; `checked` state; `aria-checked` |
| Theme visual | Premium: graphite filled square; Gaming: cyan focus ring; Professional: blue radio |
| Responsive | Same at all viewports; ≥44px row height |
| Dependencies | None |
| Presentation variant | No — CSS tokens |

#### Select

| Attribute | Detail |
|-----------|--------|
| Responsibility | Dropdown sort control (SortSelect) |
| Pages | CatalogPage |
| Shared behavior | Native `<select>` preferred; `<label>` required |
| Theme visual | Per-theme border and background |
| Responsive | Full-width on mobile |
| Dependencies | None |
| Presentation variant | No — CSS tokens |

#### Badge

| Attribute | Detail |
|-----------|--------|
| Responsibility | Product parameter display (RAM: 16 GB, GPU: RTX 4080) |
| Pages | All product-presenting pages |
| Shared behavior | Text content only; `aria-label` if content abbreviates |
| Theme visual | Premium: `#F4F3F0` bg/`#1A1A1A` text/2px radius; Gaming: `#16161E` bg/`#22D3EE` text/3px radius; Professional: `#F3F4F6` bg/`#374151` text/4px radius |
| Responsive | Wrap to new row if needed; never truncate |
| Dependencies | None |
| Presentation variant | No — CSS tokens |

#### Card

| Attribute | Detail |
|-----------|--------|
| Responsibility | Generic card container for elevated content (spec table, description block) |
| Pages | ProductPage, FilterPanel (Professional) |
| Shared behavior | `padding` via token; `border-radius` via token; optional border |
| Theme visual | Per-theme background, border, shadow |
| Responsive | Full-width on mobile |
| Dependencies | None |
| Presentation variant | No — CSS tokens |

#### Skeleton

| Attribute | Detail |
|-----------|--------|
| Responsibility | Loading placeholder matching the layout of the actual content |
| Pages | All pages |
| Shared behavior | Same grid/layout structure as the loaded content; shimmer animation |
| Theme visual | `--skeleton-base` and `--skeleton-highlight` tokens per theme (critical: Gaming needs dark values) |
| Responsive | Matches the loading component's responsive behavior |
| Dependencies | None |
| Presentation variant | No — but `--skeleton-base`/`--skeleton-highlight` token values MUST differ per theme |

#### Spinner

| Attribute | Detail |
|-----------|--------|
| Responsibility | Inline loading indicator inside buttons or form submissions |
| Pages | Button loading state |
| Shared behavior | 16–20px spinning indicator; `aria-busy="true"` on parent |
| Theme visual | Color per accent token |
| Responsive | Same at all viewports |
| Dependencies | None |
| Presentation variant | No — CSS tokens |

#### Dialog

| Attribute | Detail |
|-----------|--------|
| Responsibility | Modal overlay requiring user decision before proceeding |
| Pages | Potential cart confirmation, alert |
| Shared behavior | `role="dialog"`, `aria-labelledby`, focus trap, Escape closes, backdrop tap closes |
| Theme visual | Background per theme surface token |
| Responsive | Full-width on mobile; max-width constrained on desktop |
| Dependencies | Shared `<Drawer>` primitive or `<dialog>` element |
| Presentation variant | No — CSS tokens |

#### Drawer

| Attribute | Detail |
|-----------|--------|
| Responsibility | Slide-in panel (navigation, filters, search overlay) |
| Pages | Mobile navigation, CatalogPage mobile filter |
| Shared behavior | Focus trap, Escape key, backdrop, `aria-modal`, focus restore on close, `inert` on background |
| Theme visual | Background per theme surface token |
| Responsive | Slide from left or bottom depending on context |
| Dependencies | None |
| Presentation variant | No for the primitive; FilterDrawer and NavigationDrawer compose from it |

---

### 6.2 Application Shell

#### Header

| Attribute | Detail |
|-----------|--------|
| Responsibility | Site-wide header: branding, navigation, search, cart, theme switcher |
| Pages | All pages |
| Shared behavior | Fixed or static; logo → `/`; nav links → `/catalog?productTypeId=`; cart badge; theme switcher |
| Theme visual | Premium: 72px/warm bg/bottom border; Gaming: 64px/dark bg/backdrop blur; Professional: 64px/white/border |
| Responsive | Desktop: full; Mobile: logo + cart + hamburger only |
| Dependencies | Navigation, SearchInput/SearchOverlay, CartBadge, ThemeSwitcher |
| Presentation variant | No — CSS breakpoints |

#### Navigation

| Attribute | Detail |
|-----------|--------|
| Responsibility | Horizontal desktop nav links: Laptops · PCs · Monitors · Peripherals |
| Pages | All pages (desktop header) |
| Shared behavior | 4 links; `aria-current="page"` on active item; active state from URL |
| Theme visual | Premium: underline; Gaming: cyan underline UPPERCASE; Professional: blue border-b |
| Responsive | Hidden on mobile (replaced by NavigationDrawer) |
| Dependencies | useLocation hook |
| Presentation variant | No |

#### NavigationDrawer

| Attribute | Detail |
|-----------|--------|
| Responsibility | Mobile full-screen nav panel, opened by hamburger button |
| Pages | All pages (mobile) |
| Shared behavior | 4 nav links; each ≥44px height; focus trap; Escape closes |
| Theme visual | Background per theme surface; link colors per theme |
| Responsive | Mobile/tablet only |
| Dependencies | Drawer primitive |
| Presentation variant | No — composes Drawer primitive |

#### Footer

| Attribute | Detail |
|-----------|--------|
| Responsibility | Site-wide footer: Shop / Browse / Information / Contact + copyright |
| Pages | All pages |
| Shared behavior | Only supported routes linked; no external or placeholder links |
| Theme visual | Premium: dark `#1A1A1A`; Gaming: deepest dark + gradient top line; Professional: dark gray `#111827` |
| Responsive | 4-col → 2-col → 1-col CSS Grid reflow |
| Dependencies | None |
| Presentation variant | No — CSS grid |

#### SearchInput

| Attribute | Detail |
|-----------|--------|
| Responsibility | Inline search field in header |
| Pages | All pages (desktop/tablet on Premium and Professional; not visible on Gaming desktop) |
| Shared behavior | `role="search"`, `<input type="search">` with `aria-label`; submit → `/catalog?search=` |
| Theme visual | Premium: compact pill ≈180px; Professional: rectangular 300px; Gaming: not rendered inline on desktop |
| Responsive | Mobile: replaced by search icon → SearchOverlay |
| Dependencies | useFilterStore, useNavigate |
| Presentation variant | No for the input; SearchOverlay is separate |

#### SearchOverlay

| Attribute | Detail |
|-----------|--------|
| Responsibility | Full-screen search modal on mobile and Gaming at all sizes |
| Pages | All pages (mobile); Gaming pages (desktop) |
| Shared behavior | Fixed position, full-width input, auto-focus, Escape closes, submit → catalog |
| Theme visual | Premium: white overlay; Gaming: dark `#0A0A0F`; Professional: white/light |
| Responsive | Mobile: all themes; Desktop: Gaming only |
| Dependencies | Drawer/Dialog primitive |
| Presentation variant | **Yes** — distinct modal component; not simply a CSS variant of SearchInput |

#### ThemeSwitcher

| Attribute | Detail |
|-----------|--------|
| Responsibility | Theme selection control |
| Pages | All pages (header) |
| Shared behavior | `role="listbox"` / `role="option"` / `aria-selected`; active theme in `localStorage` |
| Theme visual | Per-theme dropdown surface and active state |
| Responsive | Compact at all viewports; may appear in NavigationDrawer on small mobile |
| Dependencies | Zustand themeStore |
| Presentation variant | No — CSS tokens and conditional className |

#### CartBadge

| Attribute | Detail |
|-----------|--------|
| Responsibility | Cart icon with numeric count badge |
| Pages | All pages (header) |
| Shared behavior | Count from Zustand cartStore; `aria-label="Cart, {N} items"` |
| Theme visual | Premium: graphite badge; Gaming: purple badge; Professional: blue badge |
| Responsive | ≥44×44px tap target at all viewports |
| Dependencies | Zustand cartStore |
| Presentation variant | No |

#### Breadcrumbs

| Attribute | Detail |
|-----------|--------|
| Responsibility | 4-segment location indicator on CatalogPage and ProductPage |
| Pages | CatalogPage, ProductPage |
| Shared behavior | `<nav aria-label="Breadcrumb">` → `<ol>` → `<li>`; last item `aria-current="page"` |
| Theme visual | Font, color, separator per theme |
| Responsive | Full at desktop; truncate middle at mobile |
| Dependencies | useLocation, product data |
| Presentation variant | No |

---

### 6.3 Product and Catalog Components

#### ProductCard

| Attribute | Detail |
|-----------|--------|
| Responsibility | Catalog product card: image, name, price, badges, availability, CTA |
| Pages | HomePage (featured products), CatalogPage, ProductPage (related products) |
| Shared behavior | Click → `/products/:id`; image placeholder; availability always text-accompanied |
| Theme visual | Premium: white card/4px/Playfair name/no dot; Gaming: dark card/6px/purple glow/cyan availability; Professional: white bordered/8px/green dot |
| Responsive | 2-column mobile; full card width; 44px CTA minimum |
| Dependencies | AvailabilityIndicator, Badge |
| Presentation variant | **Deferred to implementation** — Gaming dark card may require structural differences (full-bleed image, gradient overlay, always-visible cyan badge); prefer CSS tokens and layout before introducing a separate JSX variant; decision required at component implementation |

#### ProductGrid

| Attribute | Detail |
|-----------|--------|
| Responsibility | Grid container for ProductCards |
| Pages | HomePage (featured), CatalogPage, ProductPage (related) |
| Shared behavior | `<ul>` semantics; skeleton during loading; empty state; error state; `aria-live` for result count |
| Theme visual | Column count and gap per theme per context (see §ProductGrid columns below) |
| Responsive | Desktop: 3 col all themes; Tablet: 2 col all themes; Mobile: 1 col (Premium), 2 col (Gaming/Professional) |
| Dependencies | ProductCard, Skeleton, EmptyState, ErrorState |
| Presentation variant | No — CSS Grid with context-specific column count |

**ProductGrid column count by context:**

| Context | Desktop (≥1024px) | Tablet (768–1023px) | Mobile Premium | Mobile Gaming/Prof |
|---------|:-----------------:|:-------------------:|:--------------:|:------------------:|
| HomePage featured products | 3 col × 2 rows | 2 col | 1 col | 2 col |
| CatalogPage | 3 col (initial baseline) | 2 col | 1 col | 2 col |
| Related Products | 3 col | 2 col | 1 col | 2 col |

Grid column count is **context-dependent, not globally theme-specific**. The original visual-requirements.md specification of 4 columns for Gaming does not apply to featured products (Homepage V2 decision: 3-column `3+3` layout) or the CatalogPage baseline. A future density toggle for Professional may add a 4-column option — this is deferred. On very narrow screens (≤320px), all themes fall back to 1 column.

#### ProductPrice

| Attribute | Detail |
|-----------|--------|
| Responsibility | Formatted price display (`decimal(10,2)` → `$1,799`) |
| Pages | ProductCard, ProductPage |
| Shared behavior | `Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 })` — `"1799.00"` → `"$1,799.00"` (D8 approved 2026-12-08) |
| Theme visual | Font, size, weight per theme |
| Responsive | Same at all viewports |
| Dependencies | None |
| Presentation variant | No |

#### AvailabilityIndicator

| Attribute | Detail |
|-----------|--------|
| Responsibility | Stock availability display |
| Pages | ProductCard, ProductPage |
| Shared behavior | Derives from `product.stock > 0`; text always present; color dot is `aria-hidden="true"` |
| Theme visual | Premium: text-only; Gaming: cyan text; Professional: green dot + text |
| Responsive | Same at all viewports |
| Dependencies | None |
| Presentation variant | No — CSS tokens and conditional class |

#### FilterPanel

| Attribute | Detail |
|-----------|--------|
| Responsibility | Persistent left sidebar filter on CatalogPage desktop |
| Pages | CatalogPage (desktop ≥1024px only) |
| Shared behavior | Radio single-select per parameter; immediate filter application; "Clear all" action; dynamic parameters from API |
| Theme visual | Premium: minimal blends with bg; Gaming: dark surface; Professional: white card/blue accent |
| Responsive | Visible desktop only; hidden tablet/mobile (use FilterDrawer) |
| Dependencies | FilterSections, useFilterStore, useCategories |
| Presentation variant | **Yes** — separate component from FilterDrawer; share FilterSections |

#### FilterDrawer

| Attribute | Detail |
|-----------|--------|
| Responsibility | Slide-in filter panel on tablet and mobile |
| Pages | CatalogPage (mobile and tablet) |
| Shared behavior | Staged filter state; Apply button commits to URL; Cancel/Escape reverts staged state; focus trap; focus restore |
| Theme visual | Same FilterSections as FilterPanel, in a Drawer container |
| Responsive | Tablet and mobile only |
| Dependencies | Drawer, FilterSections, useFilterStore |
| Presentation variant | **Yes** — composes Drawer primitive + FilterSections |

**FilterDrawer behavior details:**
- Open: load current applied filter state into staged state
- Stage selection: modify staged state without updating URL or triggering API calls
- Apply: apply staged state to URL params; close drawer; trigger one API call
- Cancel or Escape: discard staged state; revert to applied state; close drawer; trigger no API call
- Active filter count on trigger button: reflects applied (not staged) count
- When resizing mobile→desktop: staged state is preserved in memory but NOT applied to desktop FilterPanel; desktop shows applied state from URL
- When switching themes: staged state is preserved; no API request triggered

#### FilterSection

| Attribute | Detail |
|-----------|--------|
| Responsibility | Single parameter filter group (e.g., RAM, GPU) inside FilterPanel or FilterDrawer |
| Pages | CatalogPage |
| Shared behavior | `<fieldset><legend>` structure; radio inputs; dynamic values from API |
| Theme visual | Group label style per theme |
| Responsive | Shared between FilterPanel and FilterDrawer |
| Dependencies | Radio, useParameterValues |
| Presentation variant | No |

#### FilterChip

| Attribute | Detail |
|-----------|--------|
| Responsibility | Active filter pill with remove action |
| Pages | CatalogPage (sort bar area) |
| Shared behavior | "×" button removes filter and triggers API call; `aria-label="Remove {filter}"` |
| Theme visual | Premium: rectangular `#F4F3F0`; Gaming: pill `#16161E`; Professional: pill `#EFF6FF` |
| Responsive | Horizontal scroll row on mobile |
| Dependencies | useFilterStore |
| Presentation variant | No |

#### SortSelect

| Attribute | Detail |
|-----------|--------|
| Responsibility | Sort order dropdown |
| Pages | CatalogPage |
| Shared behavior | Native `<select>`; changing sort triggers immediate API call and resets page to 1 |
| Theme visual | Per-theme border and surface |
| Responsive | Full-width on mobile |
| Dependencies | useFilterStore |
| Presentation variant | No |

#### ResultsCount

| Attribute | Detail |
|-----------|--------|
| Responsibility | "N Gaming Laptops" / "6 results" display |
| Pages | CatalogPage |
| Shared behavior | `aria-live="polite"` to announce count changes; derived from API meta.total |
| Theme visual | Font style per theme (Playfair / Rajdhani / Inter) |
| Responsive | Same at all viewports |
| Dependencies | None |
| Presentation variant | No |

#### Pagination

| Attribute | Detail |
|-----------|--------|
| Responsibility | Page navigation for catalog result sets |
| Pages | CatalogPage |
| Shared behavior | Prev/Next; numbered pages; `aria-current` on active; `aria-disabled` on edges; updates URL `?page=` |
| Theme visual | Active page color per theme |
| Responsive | Full list at desktop; simplified (Prev · current · Next) at mobile |
| Dependencies | None |
| Presentation variant | No — CSS breakpoints |

#### ProductGallery

| Attribute | Detail |
|-----------|--------|
| Responsibility | Main product image + thumbnail row |
| Pages | ProductPage |
| Shared behavior | Click thumbnail → update main image (local state); selected thumbnail highlighted; placeholder if empty |
| Theme visual | Premium: white card/warm border; Gaming: dark card/cyan selected border; Professional: white card/blue selected border |
| Responsive | Desktop: left column; Mobile: full-width stacked |
| Dependencies | None |
| Presentation variant | No — CSS breakpoints handle layout shift |

#### QuantitySelector

| Attribute | Detail |
|-----------|--------|
| Responsibility | Quantity stepper for add-to-cart |
| Pages | ProductPage |
| Shared behavior | Min 1; Max `Math.min(product.stock, 99) − cartQuantityAlready`; `aria-valuemin/max/now` |
| Theme visual | Per-theme surface and button colors |
| Responsive | ≥44×44px buttons at all viewports |
| Dependencies | Zustand cartStore |
| Presentation variant | No |

#### SpecificationTable

| Attribute | Detail |
|-----------|--------|
| Responsibility | Product parameters table |
| Pages | ProductPage |
| Shared behavior | Dynamic from `product.parameters[]`; display `"{value} {unit}"` where unit present; hidden if empty |
| Theme visual | Alternating rows per theme; parameter name/value colors |
| Responsive | Horizontal scroll wrapper on mobile |
| Dependencies | None |
| Presentation variant | No |

#### ProductDescription

| Attribute | Detail |
|-----------|--------|
| Responsibility | Product description block |
| Pages | ProductPage |
| Shared behavior | From `product.description`; hidden if null; `max-w-prose` |
| Theme visual | Font, body text color per theme |
| Responsive | Same at all viewports |
| Dependencies | None |
| Presentation variant | No |

#### RelatedProducts

| Attribute | Detail |
|-----------|--------|
| Responsibility | "You may also like" / "Related products" section |
| Pages | ProductPage |
| Shared behavior | `GET /api/products?categoryId={id}&limit=4` excluding current product; max 3 shown; hidden if fewer than 2 |
| Theme visual | Section heading style per theme; ProductCards per theme |
| Responsive | 3 col desktop; 2 col tablet; 1 col mobile |
| Dependencies | ProductGrid, ProductCard |
| Presentation variant | No |

---

### 6.4 Page Sections

#### HeroBanner

| Attribute | Detail |
|-----------|--------|
| Responsibility | Full-width hero on HomePage |
| Pages | HomePage |
| Shared behavior | Headline + subheadline + primary CTA; CTA → `/catalog` |
| Theme visual | Premium: 50/50 split, 520px, editorial; Gaming: dark atmospheric, 580px; Professional: `#EFF6FF` tint, 45/55, 420px |
| Responsive | Side-by-side → stacked at mobile |
| Dependencies | Button |
| Presentation variant | **Yes** — Gaming has structurally different background (decorative elements, overlay) |

#### CategoryGrid

| Attribute | Detail |
|-----------|--------|
| Responsibility | Product type navigation cards |
| Pages | HomePage |
| Shared behavior | 4 cards; each → `/catalog?productTypeId=`; "Browse →" affordance always visible |
| Theme visual | Card style per theme |
| Responsive | 4 col desktop → 2 col tablet/mobile |
| Dependencies | None |
| Presentation variant | No |

#### FeaturedProducts

| Attribute | Detail |
|-----------|--------|
| Responsibility | Featured product grid on HomePage |
| Pages | HomePage |
| Shared behavior | 6 products (D1 — approved 2026-12-02); 3×2 grid on desktop; same as ProductGrid |
| Theme visual | Via ProductGrid and ProductCard |
| Responsive | 3 col desktop → 2 col tablet → 1 col (Premium) / 2 col (Gaming/Prof) mobile |
| Dependencies | ProductGrid, ProductCard |
| Presentation variant | No |

#### PurchaseSection

| Attribute | Detail |
|-----------|--------|
| Responsibility | Product info + add-to-cart controls on ProductPage |
| Pages | ProductPage |
| Shared behavior | Name, price, availability, badges, quantity, CTA |
| Theme visual | Per-theme card/spacing/fonts |
| Responsive | Right column desktop; full-width stacked mobile |
| Dependencies | QuantitySelector, Button, AvailabilityIndicator, Badge, ProductPrice |
| Presentation variant | No |

#### EmptyState

| Attribute | Detail |
|-----------|--------|
| Responsibility | No-results display for empty catalog/search |
| Pages | CatalogPage |
| Shared behavior | Icon/illustration + message + action link; `aria-live="polite"` |
| Theme visual | Icon/illustration style per theme |
| Responsive | Centered, full-width |
| Dependencies | Button |
| Presentation variant | No |

#### ErrorState

| Attribute | Detail |
|-----------|--------|
| Responsibility | API failure display with retry action |
| Pages | All pages with API data |
| Shared behavior | "Try again" button triggers re-fetch; `aria-live="assertive"` |
| Theme visual | Error icon + message style per theme |
| Responsive | Centered, full-width |
| Dependencies | Button |
| Presentation variant | No |

#### NotFoundContent

| Attribute | Detail |
|-----------|--------|
| Responsibility | 404 page content |
| Pages | NotFoundPage |
| Shared behavior | 404 indicator + heading + primary CTA + secondary CTA; primary CTA auto-focuses |
| Theme visual | Per-theme fonts, colors, 404 indicator style (see `not-found.md`) |
| Responsive | Centered, full-width; 404 indicator scales; CTAs stack on mobile |
| Dependencies | Button |
| Presentation variant | **Yes** — Gaming uses UPPERCASE `#8B5CF6` glow indicator vs serif/sans approaches of other themes |

---

## 7. Theme-Specific Presentation Strategy

### 7.1 Decision Framework

Default to CSS custom properties. Only introduce a presentation variant when the layout
*structure* (not just visual style) differs between themes.

| Approach | Use when |
|----------|---------|
| **CSS custom properties** | Color, typography, spacing, border radius, shadows, animation durations — all visual properties that do not affect DOM structure |
| **Tailwind responsive utilities** | Layout changes at breakpoints (column counts, flex direction, visibility) |
| **CSS layout rules** | Grid/flex structural differences that CSS handles completely |
| **Presentation variant** | The DOM structure is different (different elements, different order, additional decorative elements that cannot be hidden with CSS) |

### 7.2 Identified Presentation Variants

| Component | Variant reason | Approach |
|-----------|---------------|---------|
| `HeroBanner` | Gaming has background decorative elements (grid pattern, angular accent lines) structurally absent from other themes | `HeroBanner.gaming.tsx` + `HeroBanner.default.tsx` (shared by Premium/Professional) |
| `ProductCard` | **Decision deferred** — Gaming dark card with full-bleed image and gradient overlay may require structural differences; evaluate CSS tokens + CSS grid first at implementation | Deferred — start with single `ProductCard.tsx`; introduce `ProductCard.gaming.tsx` only if CSS cannot achieve the required layout without structural changes |
| `SearchOverlay` | Only exists on mobile and Gaming desktop — not a viewport variant of SearchInput but a distinct modal | Separate `SearchOverlay.tsx` component, conditionally rendered |
| `FilterPanel` | Persistent sidebar vs deferred drawer are structurally different rendering contexts | Separate `FilterPanel.tsx` and `FilterDrawer.tsx`, sharing `FilterSections.tsx` logic |
| `NotFoundContent` | Gaming 404 indicator uses `#8B5CF6` glow + Rajdhani UPPERCASE — different from serif Playfair or plain Inter | Conditional rendering inside `NotFoundContent` based on theme |

### 7.3 Variant Constraints

All presentation variants must:
- Accept the same props interface as the shared component contract
- Use the same business logic (hooks, stores, API calls) without duplication
- Receive the same authoritative data from the same API
- Preserve accessibility (landmark, ARIA, focus management)
- Preserve user interaction state (selected gallery image, quantity, cart)
- Avoid unnecessary component remounting on theme switch
- Avoid duplicating API requests

### 7.4 Theme Switching and Variants

When the theme changes, the active variant component changes. This causes a React re-render of the variant component. This is expected and acceptable because:
1. The variant component receives the same props
2. No business state is stored inside the variant (state lives in hooks/stores)
3. The re-render is fast and imperceptible to the user

A theme switch must NOT cause the parent page component to unmount/remount.

---

## 8. Accessibility Foundations

Target: WCAG 2.2 AA. These are project requirements — not aspirational goals.

### 8.1 Semantic HTML

| Element | Usage |
|---------|-------|
| `<header>` | Site-wide header landmark |
| `<nav aria-label="Main navigation">` | Primary navigation |
| `<nav aria-label="Breadcrumb">` | Breadcrumb navigation |
| `<nav aria-label="Footer navigation">` | Footer link columns |
| `<main>` | Page main content area |
| `<footer>` | Site-wide footer landmark |
| `<section aria-labelledby>` | Named page sections |
| `<ul>` / `<ol>` | Product grids, navigation lists, breadcrumb segments |
| `<fieldset><legend>` | Filter parameter radio groups |

Never use `<div role="button">` — use `<button>` instead.
Never use `<div>` or `<span>` where a semantic element exists.

### 8.2 Heading Hierarchy

| Level | Usage |
|-------|-------|
| `<h1>` | One per page — product name (ProductPage), result count (CatalogPage), 404 message (NotFoundPage), hero headline (HomePage) |
| `<h2>` | Major page sections (About this product, Specifications, Related products) |
| `<h3>`/`<h4>` | Card titles, footer column headings |

### 8.3 Accessible Names

| Component | Method |
|-----------|--------|
| SearchInput | `<label>` (visually hidden acceptable) or `aria-label="Search products"` |
| SearchOverlay input | `aria-label="Search products"` |
| IconButton | `aria-label` required |
| ProductCard link | Named by product name text or `aria-label="{product name}"` |
| CartBadge | `aria-label="Cart, {N} items"` updated dynamically |
| Thumbnail buttons | `aria-label="View image {n} of {total}"` |
| Filter chip × | `aria-label="Remove {filter name} filter"` |
| Close buttons | `aria-label="Close {drawer name}"` |
| Quantity buttons | `aria-label="Increase quantity"` / `"Decrease quantity"` |

### 8.4 Keyboard Interaction

| Component | Keyboard behavior |
|-----------|------------------|
| ThemeSwitcher | Enter/Space opens listbox; Arrow keys navigate options; Enter/Space selects; Escape closes |
| FilterPanel radio | Tab moves focus; Space/Enter selects; focus ring visible |
| FilterDrawer | Focus trap while open; Tab cycles within; Escape closes; focus returns to trigger |
| NavigationDrawer | Same as FilterDrawer |
| Pagination | All buttons keyboard-reachable; ≥44px height |
| ProductGallery thumbnails | Tab-navigable; Enter/Space selects thumbnail |

### 8.5 Focus-Visible Behavior

- 2px minimum focus ring; visible in all 3 themes
- Never use `outline: none` without a visible replacement
- Use `focus-visible:` Tailwind pseudo-class to show rings on keyboard focus only (not mouse click)
- Focus ring colors: Premium `#1A1A1A`, Gaming `#22D3EE`, Professional `#2563EB`

### 8.6 Focus Management in Dialogs and Drawers

| Event | Behavior |
|-------|---------|
| Open | Focus moves to first interactive element inside the drawer/dialog |
| Close (any method) | Focus returns to the trigger element that opened it |
| Tab within | Cycles through elements inside only (focus trap active while open) |
| Background content | `inert` attribute or `aria-hidden="true"` applied to background content |

### 8.7 Text Contrast Requirements (WCAG 2.2 AA)

| Text type | Minimum ratio |
|-----------|--------------|
| Normal text (< 24px and not bold at 18.67px+) | 4.5:1 |
| Large text (≥ 24px regular, or ≥ 18.67px bold) | 3:1 |

Specific contrast pairs to verify at implementation (not currently verified on mockups):
- `#5C5C5C` on `#FAFAF8` ≈ 6.3:1 ✓ (Premium secondary text)
- `#9E9E9E` on `#FAFAF8` ≈ 3.0:1 — use only for text ≥24px or bold 18.67px+ in Premium
- `#A0A0C0` on `#0A0A0F` ≈ 7.1:1 ✓ (Gaming secondary text)
- `#22D3EE` on `#0A0A0F` ≈ 6.5:1 ✓ (Gaming cyan text)
- `#2563EB` on `#FFFFFF` ≈ 5.9:1 ✓ (Professional primary CTA)
- `#047857` on `#FFFFFF` ≈ 6.2:1 ✓ (Professional availability text)

### 8.8 Non-Text Contrast Requirements

UI components and graphical objects: ≥3:1 against adjacent background. Focus rings must meet 3:1 contrast against their adjacent background.

### 8.9 Minimum Interactive Areas

The project requirement is 44×44px for all interactive elements, which is stricter than WCAG's 24×24px minimum target size (WCAG 2.2 SC 2.5.8 AA). The 44px requirement applies to:
- All buttons, links, and interactive controls
- Thumbnail buttons in ProductGallery
- Pagination arrows and page number buttons
- Filter chip × buttons
- Quantity selector +/− buttons
- ThemeSwitcher trigger
- CartBadge icon button

Use padding expansion to meet the target without visually enlarging the element.

### 8.10 Color-Independent Status Communication

- Availability: always text + optional visual indicator (dot/text/icon) — never color alone
- Errors: icon + text + color — never color alone
- Active filter: text label + visual styling — never color alone
- Active navigation: underline or border + color — never color alone

### 8.11 Reduced-Motion Alternatives

The global `prefers-reduced-motion: reduce` override collapses all animation durations to `0.01ms`. Elements still move to their final state; the transition is simply instant. See §3.13.

### 8.12 Image Alternative Text

| Context | Alt text |
|---------|---------|
| Product image in catalog card | `alt="{product.name}"` |
| Product image in gallery | `alt="{product.name}"` on main; thumbnails are buttons, not `<img>` elements |
| Decorative 404 numeral | `aria-hidden="true"` |
| Category card illustration | `alt="{category.name}"` |
| Logo / wordmark | `alt="PCShop"` |

### 8.13 Responsive Reflow

Content must reflow at 320–400% zoom without horizontal scrolling (WCAG 1.4.10). The mobile-first layout naturally satisfies this.

---

## 9. Typography and Asset Strategy

### 9.1 Theme-Specific Font Families

| Theme | Display font | Body font |
|-------|-------------|-----------|
| Premium | Playfair Display (serif) | DM Sans |
| Gaming | Rajdhani (geometric sans) | Inter |
| Professional | Inter | Inter |

### 9.2 Font Fallback Strategy

```css
--font-family-display-premium: 'Playfair Display', Georgia, 'Times New Roman', serif;
--font-family-display-gaming: 'Rajdhani', 'Impact', system-ui, sans-serif;
--font-family-body-premium: 'DM Sans', system-ui, -apple-system, sans-serif;
--font-family-body-gaming: 'Inter', system-ui, -apple-system, sans-serif;
--font-family-professional: 'Inter', system-ui, -apple-system, sans-serif;
```

Fallback fonts maintain approximate x-height and character width to minimize layout shift.

### 9.3 Font Licensing Verification

All four fonts are served via Google Fonts. At the time of specification, all were listed under SIL Open Font License 1.1 on Google Fonts. This has **not been independently verified** against current license files; treat as assumed until confirmed at implementation.

- Playfair Display: SIL Open Font License 1.1 (assumed — Google Fonts source)
- DM Sans: SIL Open Font License 1.1 (assumed — Google Fonts source)
- Rajdhani: SIL Open Font License 1.1 (assumed — Google Fonts source)
- Inter: SIL Open Font License 1.1 (assumed — Google Fonts source)

**Action required at implementation:** Verify current license status at fonts.google.com before deploying to production. Do not mark as verified until confirmed.

### 9.4 Theme-Aware Font Loading

Loading order:
1. **Startup:** load only the two font families required by the **active persisted theme** (not always Inter — depends on what theme is stored in `localStorage`)
2. **`requestIdleCallback` / `setTimeout` fallback** after first paint: prefetch remaining inactive theme fonts as low-priority hints
3. **On first theme switch:** font is prefetched or loads on demand; `font-display: swap` minimizes layout shift
4. `font-display: swap` with stable fallback stack minimizes layout shift for all themes

See §5.6 for the full strategy including `requestIdleCallback` fallback pattern.

Do not preload all fonts at startup — this wastes bandwidth for fonts the user may never see.

### 9.5 Prevention of Layout Shifts

- Use `font-display: swap` for all web fonts
- Size fallback fonts to match approximate character width via `size-adjust`, `ascent-override`, `descent-override`, `line-gap-override` CSS descriptors where applicable
- Do not change layout-affecting properties (line-height, font-size, letter-spacing) between font states

### 9.6 Shared Icon Library Strategy

Icon library to be selected during Design Token task (Step 9). Requirements:
- One library for all three themes
- MIT or equivalent open license
- SVG-based, tree-shakeable
- Covers required icons: search, cart, chevron, close, hamburger, check, warning, error

### 9.7 Backend Product Image Handling

- Source: `product.imageUrls[]` from `GET /api/products/:id`
- Format: WebP preferred, JPEG fallback
- Loading: `loading="eager"` for first visible image; `loading="lazy"` for below-fold
- Responsive sizes: `sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"` (approximate)
- Error handling: show theme-specific placeholder rectangle if image fails to load
- Do not use Stitch Google CDN URLs in production

### 9.8 Local Decorative Asset Handling

Hero product images and category card illustrations are either:
- Backend product images from `imageUrls[]` (preferred)
- Static assets in `frontend/src/assets/` for themed decorative elements

No external CDN URLs for decorative assets in production.

### 9.9 Image Fallback Behavior

| State | Behavior |
|-------|---------|
| `imageUrls[]` is empty | Show theme-specific placeholder rectangle (not broken image icon) |
| Image load fails | Same placeholder rectangle |
| `imageUrls.length === 1` | No thumbnail strip shown on ProductPage |
| `imageUrls.length > 1` | Thumbnail strip shown on ProductPage |

---

## 10. Proposed Frontend File Structure

This structure is compatible with `plan_frontend.md` and extends it for multi-theme support.
Do not create these directories or files during this Design System task.

```
frontend/src/
├── assets/
│   ├── fonts/                     # (empty — fonts loaded via Google Fonts or local @font-face)
│   └── images/                    # static decorative assets (hero backgrounds, etc.)
│
├── components/
│   ├── ui/                        # Shared UI primitives (no business knowledge)
│   │   ├── Button/
│   │   │   ├── Button.tsx
│   │   │   └── Button.test.tsx
│   │   ├── IconButton/
│   │   ├── Input/
│   │   ├── Radio/
│   │   ├── Select/
│   │   ├── Badge/
│   │   ├── Card/
│   │   ├── Skeleton/
│   │   ├── Spinner/
│   │   ├── Dialog/
│   │   └── Drawer/                # Shared drawer primitive (focus trap, overlay, Escape)
│   │
│   ├── layout/                    # Application shell components
│   │   ├── Header/
│   │   │   └── Header.tsx         # CSS breakpoints handle mobile/desktop
│   │   ├── Navigation/
│   │   ├── NavigationDrawer/      # composes Drawer primitive
│   │   ├── Footer/
│   │   ├── SearchInput/
│   │   ├── SearchOverlay/         # presentation variant — mobile + Gaming desktop
│   │   ├── ThemeSwitcher/
│   │   ├── CartBadge/
│   │   └── Breadcrumbs/
│   │
│   ├── product/                   # Domain components
│   │   ├── ProductCard/
│   │   │   ├── ProductCard.tsx           # single component; CSS handles most theme differences
│   │   │   │                             # ProductCard.gaming.tsx added only if CSS is insufficient
│   │   │   ├── ProductCard.default.tsx   # Premium + Professional variant
│   │   │   └── index.ts                  # selects variant from themeStore
│   │   ├── ProductGrid/
│   │   ├── ProductPrice/
│   │   ├── AvailabilityIndicator/
│   │   ├── ProductGallery/
│   │   ├── QuantitySelector/
│   │   ├── SpecificationTable/
│   │   └── ProductDescription/
│   │
│   ├── catalog/                   # Catalog-specific components
│   │   ├── FilterPanel/           # desktop persistent sidebar
│   │   ├── FilterDrawer/          # mobile/tablet slide-in (composes Drawer)
│   │   ├── FilterSection/         # shared filter parameter group (used by both above)
│   │   ├── FilterChip/
│   │   ├── SortSelect/
│   │   ├── ResultsCount/
│   │   └── Pagination/
│   │
│   └── sections/                  # Page section components
│       ├── HeroBanner/
│       │   ├── HeroBanner.tsx           # shared props interface
│       │   ├── HeroBanner.gaming.tsx    # Gaming presentation variant
│       │   ├── HeroBanner.default.tsx   # Premium + Professional variant
│       │   └── index.ts
│       ├── CategoryGrid/
│       ├── FeaturedProducts/
│       ├── RelatedProducts/
│       ├── PurchaseSection/
│       ├── EmptyState/
│       ├── ErrorState/
│       └── NotFoundContent/
│
├── pages/
│   ├── HomePage.tsx
│   ├── CatalogPage.tsx
│   ├── ProductPage.tsx
│   └── NotFoundPage.tsx
│
├── hooks/
│   ├── useProducts.ts
│   ├── useProduct.ts
│   ├── useCategories.ts
│   ├── useProductTypes.ts
│   ├── useParameterValues.ts
│   ├── useFilters.ts
│   ├── useCart.ts
│   └── useTheme.ts
│
├── services/
│   ├── api.ts                     # Axios base instance
│   ├── productsApi.ts
│   ├── categoriesApi.ts
│   └── productTypesApi.ts
│
├── store/
│   ├── themeStore.ts              # active theme + localStorage persistence
│   ├── cartStore.ts               # cart items (Zustand)
│   └── filterStore.ts             # applied filter state (Zustand + URL sync)
│
├── themes/
│   ├── primitives.css             # raw hex values, font names, sizes
│   ├── professional.css           # semantic token definitions (:root defaults)
│   ├── premium.css                # [data-theme="premium"] overrides
│   ├── gaming.css                 # [data-theme="gaming"] overrides
│   └── index.ts                   # ThemeId type, theme names array
│
├── types/
│   ├── theme.ts                   # ThemeId, ThemeName
│   └── index.ts                   # re-exports from shared/
│
├── utils/
│   ├── formatPrice.ts             # Intl.NumberFormat price formatting
│   ├── themeBootstrap.ts          # synchronous localStorage read before React mount
│   └── cn.ts                      # className merge utility (clsx + tailwind-merge)
│
├── App.tsx
└── main.tsx
```

**Component showcase:** A `frontend/src/showcase/` directory (or Storybook) for isolated component development is recommended but deferred to implementation.

---

## 11. AI Consumption Rules

This section defines how future Claude Code skills and agents must consume the Design System.

### 11.1 Required Context Files for UI Implementation

Before implementing any component or page, an AI agent must have read:

| Context file | Why |
|-------------|-----|
| `structure/design/design-system.md` (this file) | Component inventory, token architecture, variant decisions |
| `structure/design/pages/{page}.md` | Page-level structure and behavioral requirements |
| `structure/design/stitch/{page}/{theme}/approved-design-guidance.md` | Visual token values, corrections, theme-specific details |
| `structure/design/responsive-design.md` | Breakpoint strategy, component responsive behavior |
| `structure/design/responsive-component-matrix.md` | Per-component mobile/tablet/desktop behavior |
| `structure/project.md` (CONTRACT section) | Backend API contracts and data shapes |
| `structure/plan_frontend.md` | Architecture rules (tokens, component isolation, Zustand, TanStack Query) |

Do not implement a component without reading all the above files relevant to that component.

### 11.2 How to Select Theme Guidance

For each component:
1. Identify which pages it appears on and which themes it must support
2. Read the corresponding `approved-design-guidance.md` for each page × theme combination
3. Prioritize the guidance file over the raw Stitch HTML (`v1-code.html`) for corrections
4. If guidance files conflict with each other, report the conflict to the human

### 11.3 How to Identify Reusable Components

Before creating a new component:
1. Check §6 of this document for an existing component matching the responsibility
2. Check if the new component is a composition of existing primitives (Drawer, Button, etc.)
3. If a similar component exists, extend it via props before creating a new one
4. If a new component is needed, it must be added to the Design System before implementation

### 11.4 How to Avoid Hardcoded Visual Values

- Never write `bg-[#2563EB]` in component JSX — use `bg-accent-primary`
- Never write `text-[#F0F0FF]` — use `text-on-surface`
- Never write `rounded-[6px]` — use `rounded-card` or the appropriate token class
- Never write `gap-[20px]` — use `gap-grid-gap` or Tailwind spacing tokens
- When a visual value is not yet tokenized, report the gap rather than hardcoding

### 11.5 How to Handle Missing Design Tokens

If a component requires a visual value not yet defined as a token:
1. Check `approved-design-guidance.md` for the hex value
2. Check the Stitch HTML (`v1-code.html`) for the CSS class used
3. Report the missing token to the design agent before implementing
4. Do not hardcode the value — create a placeholder `--color-TODO-name: <value>` and flag it

### 11.6 How to Resolve Specification Conflicts

When two specification sources conflict:
1. Apply the source-of-truth hierarchy from §2
2. If the conflict is between the Design System (§3) and an `approved-design-guidance.md` file: the guidance file is more specific — follow it
3. If the conflict is between two `approved-design-guidance.md` files: report to the human
4. If the conflict is between the visual reference (Stitch PNG) and the guidance file: follow the guidance file
5. Never invent a resolution silently — always document the conflict

### 11.7 How to Perform Visual Self-Review

After implementing a component or page:
1. Take a Playwright screenshot at 390px, 768px, and 1440px for all 3 themes
2. Compare against `v1-generated.png` / `v2-generated.png` and `approved-design-guidance.md`
3. Use the review checklist in `responsive-component-matrix.md` (Implementation Checklist section)
4. Report deviations with severity: `critical` / `major` / `minor` / `cosmetic`
5. Fix all critical and major deviations before requesting human review

### 11.8 How to Report Required Design Changes

If a component cannot be implemented as specified without a design system change:
1. Document the constraint in the execution report
2. Propose a specific resolution (token addition, variant decision, etc.)
3. Do not implement the change without human approval
4. Mark the pending decision in the relevant specification file

---

## 12. Design System Governance

### 12.1 Rules for Introducing a New Component

A new shared component requires:
1. A written responsibility statement (one sentence)
2. A defined props interface
3. Identification in §6 (component inventory)
4. A decision on CSS tokens vs. presentation variant
5. Responsive behavior documented in `responsive-component-matrix.md`
6. Human approval of the component spec before implementation

Do not add components that exist to solve a one-page or one-theme problem. Shared components must be used in at least 2 pages or all 3 themes.

### 12.2 Rules for Adding a Design Token

A new semantic token requires:
1. A clear semantic name (role-based, not visual-based)
2. A value defined for all three themes
3. Verification that no existing token covers the same role
4. Documentation of which components use it

Do not add primitive tokens without a corresponding semantic token that references them.

### 12.3 Rules for Adding a Presentation Variant

A new presentation variant requires:
1. A written rationale: why CSS tokens are insufficient
2. Human approval of the variant decision
3. The variant must share the same props interface as the shared component
4. The variant must not duplicate business logic

Variants are always a last resort. When in doubt, use CSS tokens.

### 12.4 Rules for Modifying Approved Designs

After human approval of primary designs (Steps 3–5), all modifications to approved designs require:
1. A written rationale for the change
2. Identification of all affected components and tokens
3. Human approval before any change is applied to specification files
4. A corresponding update to `approved-design-guidance.md` for the affected page/theme

Do not make design decisions on behalf of the project owner.

### 12.5 Visual Regression Testing Requirements

Before merging any component change:
1. Run Playwright screenshots at 390px, 768px, 1440px for all 3 themes
2. Compare against committed baseline screenshots
3. Deviations must be intentional and approved by the human

### 12.6 Accessibility Review Requirements

Before marking a component complete:
1. Run axe-core scan — no critical or serious violations
2. Manual keyboard navigation test
3. Confirm visible focus rings in all 3 themes
4. Screen reader test for interactive components (NVDA or VoiceOver)

Accessibility testing must be performed against the implemented application, not on static mockups.

### 12.7 Human Approval Requirements

| Trigger | Requires human approval |
|---------|------------------------|
| New component added to Design System | Yes |
| New semantic token added | Yes |
| Presentation variant decision | Yes |
| Modification to approved design | Yes |
| Deviation from approved design during implementation | Yes (unless explicitly flagged as "implementation correction" in guidance file) |
| Token value change that affects contrast ratios | Yes |

Do not approve changes on behalf of the project owner.

---

## Appendix A — Design Inconsistencies Requiring Implementation Corrections

The following known inconsistencies in Stitch-generated HTML are overridden by `approved-design-guidance.md` files:

| ID | Inconsistency | Authoritative correction |
|----|--------------|------------------------|
| I1 | Gaming ProductPage: Stitch product name `h1` = 20px | Implement at Inter 26px 700 |
| I2 | Premium ProductPage: Stitch section headings = 22px | Implement at Playfair Display 24px |
| I3 | Gaming ThemeSwitcher: `role="menu"` / `role="menuitem"` | Standardize to `role="listbox"` / `role="option"` |
| I4 | Professional spec table: Refresh Rate row uses `text-primary` blue | Confirm intent; use neutral `#111827` by default |
| I5 | Premium CatalogPage: Stitch shows abbreviated GPU values | Use full backend API values for filter params |
| I6 | Professional CatalogPage: CPU badge uses abbreviated display label | Abbreviated labels acceptable for display only; never use as filter API value |
| I7 | Footer `href="#"` and relative paths in all Stitch HTML | Replace with React Router `<Link>` to supported routes |
| I8 | Product images are Stitch placeholder URLs (Google CDN) | Replace with `product.imageUrls[]` from backend |
| I9 | Gaming CatalogPage Stitch HTML shows visible dark search field | Normative spec: Gaming desktop = search icon only → SearchOverlay |
| I10 | Gaming ProductCard badge bg: Stitch uses `#1D1635` | Implement at `#16161E` per spec |

---

## Appendix B — Baseline Design Approval Status

**Visual baseline approval received: 2026-12-02**

This is visual baseline approval only. Final pre-implementation approval (Design Step 12) is required before any React frontend code is written.

| # | Decision | Proposed resolution | Status |
|---|----------|--------------------|---------| 
| D1 | Featured products on HomePage | 6 products in all 3 themes | **Approved** (visual baseline 2026-12-02) |
| D2 | Premium CatalogPage search input | Compact visible desktop input | **Approved** (visual baseline 2026-12-02) |
| D3 | Default theme | Professional | **Approved** (visual baseline 2026-12-02) |
| D4 | Semantic status colors | Allowed system-wide | **Approved** (visual baseline 2026-12-02) |
| D5 | Filter API request values | Original backend values authoritative | **Approved** (visual baseline 2026-12-02) |
| D6 | Unsupported footer links | Not implemented | **Approved** (visual baseline 2026-12-02) |
| D7 | Backend product data and images | Authoritative at runtime | **Approved** (visual baseline 2026-12-02) |
| D8 | Currency format | USD / en-US / `$` symbol / 2 decimal digits / comma thousands / period decimal / `Intl.NumberFormat` / identical across all themes / `"1799.00"` → `"$1,799.00"` | **Approved** (Step 37, 2026-12-08) |

**Selected baselines (visual baseline approved 2026-12-02):**

| Page | Premium | Gaming | Professional |
|------|:-------:|:------:|:------------:|
| HomePage | V2 | V2 | V2 |
| CatalogPage | V1 | V1 | V1 |
| ProductPage | V1 | V1 | V1 |

**Blocking before frontend implementation:** Final pre-implementation design approval (Step 12) after Design Steps 9–11 (tokens, component catalog, component states) are complete.