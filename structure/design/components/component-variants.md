# PCShop — Component Variants

**Version:** 1.0 (2026-12-02)
**Status:** Specification — pending final pre-implementation approval

---

## Variant Classification

| Type | Description | Implementation |
|------|-------------|---------------|
| Visual variant | Different appearance for the same component function | `variant` prop + CSS tokens |
| Size variant | Different size without structural change | `size` prop + sizing tokens |
| Responsive layout | Different layout at different viewport widths | CSS media queries + TailwindCSS responsive utilities |
| Theme presentation | Per-theme token values | CSS custom properties on `[data-theme]` |
| Business domain state | Different data states | Conditional rendering via props |

**Principle:** Prefer CSS tokens and responsive layout rules before creating separate JSX component files. A theme-specific JSX file is only warranted when the DOM structure fundamentally differs between themes (not when only tokens differ).

---

## Button (1)

### Visual Variants

| Variant | Purpose | Implementation |
|---------|---------|---------------|
| `primary` | Primary action — CTA, submit | Filled background; theme CTA tokens |
| `secondary` | Secondary action — cancel, back | Outline; `--color-action-secondary-*` tokens |
| `ghost` | Tertiary action — inline text action | No border/background; `--color-text-primary` |

**Theme presentation:** Gaming `primary` variant uses `background-image: linear-gradient(...)`. All other variants are solid-fill or transparent. No separate `.gaming.tsx` file needed.

### Size Variants

| Size | Height | Font size | Usage |
|------|--------|-----------|-------|
| `sm` | 32px | `--size-body-sm` (14px) | Compact UI, filter chips |
| `md` | 40px | `--size-body-base` (16px) | Default |
| `lg` | 48px | `--size-body-lg` (18px) | HeroBanner CTA, PurchaseSection CTA |

---

## ProductCard (21)

### Visual Variants

**Single component with CSS token-based presentation.** CSS handles all three theme appearances (dark surface for Gaming, warm for Premium, light for Professional). No structural JSX variants.

| Variant | Purpose | Structural change? |
|---------|---------|-------------------|
| `default` | Standard tile in product grid | No |
| `compact` | Denser layout (reduced padding) | Minimal — padding only |

**Gaming appearance differences handled by tokens:**
- `--color-bg-card: #16161E` (dark)
- `--shadow-card-hover`: purple glow rgba
- `--color-action-primary-bg`: gradient #7C3AED → #3B0764

Before creating a structural variant, confirm that CSS is insufficient.

### Theme Presentation

| Token | Premium | Gaming | Professional |
|-------|---------|--------|-------------|
| `--color-bg-card` | #FFFFFF | #16161E | #FFFFFF |
| `--radius-card` | 4px | 6px | 8px |
| `--shadow-card-hover` | Warm shadow lift | Purple glow | Neutral shadow lift |

---

## HeroBanner (37)

### Presentation Variants

HeroBanner has sufficiently different visual structures per theme that named presentation variants are appropriate.

| Variant | Used by | Description |
|---------|---------|------------|
| `editorial` | Premium | Large product image, restrained typography, wide whitespace |
| `atmospheric` | Gaming | Dark bg, gradient CTA, Rajdhani display heading, potential glow effects |
| `commercial` | Professional | Light bg, product image, standard typography, blue CTA |

Variant is determined by `currentTheme` — HeroBanner reads the active theme and applies the appropriate presentation. No separate HeroBanner file per theme.

---

## ProductGrid (22)

### Responsive Layout Variants

| Context | Mobile | Tablet | Desktop | Note |
|---------|--------|--------|---------|------|
| CatalogPage (all themes) | 2 col | 2–3 col | 3 col | Baseline |
| CatalogPage Gaming wide-desktop | 2 col | 3 col | 4 col | Context-specific, not universal Gaming |
| FeaturedProducts | 2 col | 3 col | 3 col | Same baseline |
| RelatedProducts | 2 col | 3 col | 3 col | Same baseline |

Column configuration passed via `columns` prop or determined by context.

---

## SearchInput (16) vs SearchOverlay (17)

These are **distinct components**, not variants of each other.

| Component | When rendered | Trigger |
|-----------|-------------|---------|
| SearchInput | Professional/Premium desktop only | Inline in Header |
| SearchOverlay | Gaming desktop + all mobile/tablet | IconButton in Header |

Header determines which component to render based on `currentTheme` and viewport. This conditional rendering is in Header, not in SearchInput/SearchOverlay.

---

## FilterPanel (25) vs FilterDrawer (26)

These are **not variants** — they are separate components for different viewport contexts. They share the same filter state via parent.

| Component | Viewport | Container |
|-----------|----------|-----------|
| FilterPanel | Desktop sidebar | Persistent inline |
| FilterDrawer | Mobile/tablet | Slide-in Drawer |

Filter state is preserved on resize between contexts (not silently discarded).

---

## Pagination (31)

### Visual Variants

| Variant | Usage | Description |
|---------|-------|-------------|
| `full` | Desktop | Shows page numbers with prev/next |
| `simple` | Mobile | Shows only prev/next with current page indicator |

Responsive: `full` on tablet and desktop, `simple` on mobile.

---

## ProductGallery (32)

### Responsive Layout Variants

| Viewport | Thumbnail position | Main image |
|----------|-------------------|-----------|
| Mobile | Below main image (horizontal scroll) | Full-width |
| Tablet/Desktop | Left column | Right column |

---

## Badge (6)

### Visual Variants

| Variant | Background token | Foreground token | Use case |
|---------|-----------------|-----------------|---------|
| `default` | `--color-bg-secondary` | `--color-text-secondary` | Category tags |
| `success` | `--color-status-success-bg` | `--color-status-success-fg` | "In stock", "Active" |
| `warning` | `--color-status-warning-bg` | `--color-status-warning-fg` | "Low stock" |
| `error` | `--color-status-error-bg` | `--color-status-error-fg` | "Out of stock" |
| `info` | `--color-status-info-bg` | `--color-status-info-fg` | "New", informational |

---

## Shared Variant Preservation Rules

When a component switches between variants (e.g., due to responsive breakpoint or state change):

1. **Filter state:** FilterPanel ↔ FilterDrawer transitions preserve selected filters in memory.
2. **Search value:** SearchInput ↔ SearchOverlay transitions preserve the query string.
3. **Dialog/Drawer:** Focus returns to the trigger element on close (not to the top of the page).
4. **Theme switch:** All component states reset (theme change is a full re-initialization).

---

## Anti-Patterns to Avoid

| Anti-pattern | Why to avoid | Preferred approach |
|-------------|-------------|-------------------|
| Separate `ProductCard.gaming.tsx` | Duplicates 90%+ of code for token differences | Use CSS custom properties |
| Theme-specific page components | Creates parallel maintenance burden | Use token-driven styling on shared component |
| `variant="gaming"` props on shared components | Leaks theme knowledge into component API | Let tokens handle theme differences |
| Hardcoded color values in JSX | Breaks multi-theme system | Always reference CSS custom properties |

The only cases where structural JSX variants are justified:
- DOM structure fundamentally differs (e.g., HeroBanner editorial vs atmospheric layout).
- Component composition differs (e.g., SearchInput vs SearchOverlay are genuinely different interaction patterns).
- Size differences require different DOM structure (not just padding/font-size).