# PCShop — Semantic Token Inventory

**Version:** 1.0 (2026-12-02)
**Status:** Draft — pending final pre-implementation approval

Semantic tokens are role-based aliases. All components reference these tokens.
Theme files (`premium.md`, `gaming.md`, `professional.md`) assign primitive values to each token.
The `:root` baseline uses Professional values.

---

## Token Naming Pattern

`--{category}-{role}-{modifier?}`

Category prefixes used:
- `--color-bg-*`     — surface/background colors
- `--color-text-*`   — text/foreground colors
- `--color-action-*` — interactive element colors
- `--color-border-*` — border colors
- `--color-focus-*`  — focus ring properties
- `--color-status-*` — semantic status colors
- `--font-*`         — font families
- `--size-*`         — heading/text size scale
- `--space-*`        — layout spacing
- `--radius-*`       — border radii
- `--shadow-*`       — box shadows
- `--motion-*`       — animation/transition
- `--z-*`            — z-index values

---

## 1. Surface Tokens

| Token | Role | Notes |
|-------|------|-------|
| `--color-bg-page` | Main page background | Used on `<body>` / `<main>` |
| `--color-bg-primary` | Primary surface | Used on content areas sitting on page bg |
| `--color-bg-secondary` | Secondary/recessed surface | Slightly different from primary surface |
| `--color-bg-elevated` | Elevated surface | Modals, dropdowns, tooltips |
| `--color-bg-card` | Product card surface | ProductCard, CategoryGrid cards |
| `--color-bg-input` | Form input background | Input, Select, SearchInput |
| `--color-bg-overlay` | Backdrop overlay | Drawer overlay, Dialog backdrop |
| `--color-bg-footer` | Footer background | Shared footer surface |
| `--color-bg-skeleton-base` | Skeleton base color | Loading placeholder base |
| `--color-bg-skeleton-highlight` | Skeleton shimmer color | Loading placeholder shimmer |

---

## 2. Text Tokens

| Token | Role | Notes |
|-------|------|-------|
| `--color-text-primary` | Primary body text | Most content, headings |
| `--color-text-secondary` | Secondary text | Subheadings, labels, descriptions |
| `--color-text-muted` | Muted/tertiary text | Captions, timestamps, helper text — must meet 4.5:1 on the surfaces where it is used for readable content |
| `--color-text-inverse` | Text on dark/accent backgrounds | On primary action backgrounds |
| `--color-text-link` | Hyperlink text | Inline links; must meet 4.5:1 on page bg |
| `--color-text-disabled` | Disabled state text | Disabled buttons, inputs |
| `--color-text-footer` | Footer text | Standard footer link/body text |
| `--color-text-footer-muted` | Footer secondary text | Copyright, reduced-emphasis footer text |
| `--color-text-heading` | Display headings | h1–h3; may use display font |

---

## 3. Action Tokens

| Token | Role | Notes |
|-------|------|-------|
| `--color-action-primary-bg` | Primary button/CTA background | Default state |
| `--color-action-primary-fg` | Primary button text/icon | Must meet 4.5:1 on `--color-action-primary-bg` |
| `--color-action-primary-hover` | Primary button hover background | |
| `--color-action-primary-active` | Primary button pressed/active | |
| `--color-action-secondary-bg` | Secondary button background | |
| `--color-action-secondary-fg` | Secondary button text | |
| `--color-action-secondary-border` | Secondary button border | |
| `--color-action-secondary-hover` | Secondary button hover | |
| `--color-action-disabled-bg` | Disabled action background | |
| `--color-action-disabled-fg` | Disabled action text | |
| `--color-action-selected` | Selected state indicator | Active nav item, selected filter |

---

## 4. Border and Focus Tokens

| Token | Role | Notes |
|-------|------|-------|
| `--color-border-default` | Default non-interactive border | Card borders, dividers |
| `--color-border-interactive` | Interactive element default border | Input, Select, Radio, SearchInput DEFAULT state — also used for hover; must meet WCAG 1.4.11 (3:1) on the adjacent surface |
| `--color-border-active` | Active/selected element border | Focus, active input |
| `--color-focus-ring` | Focus ring color | 3:1 against adjacent background |
| `--focus-ring-width` | Focus ring width | `2px` minimum |
| `--focus-ring-offset` | Focus ring offset | `2px` minimum |

---

## 5. Status Tokens

| Token | Role | Notes |
|-------|------|-------|
| `--color-status-success-fg` | Success foreground text | In-stock, confirmations |
| `--color-status-success-bg` | Success background | Success banners, indicators |
| `--color-status-warning-fg` | Warning foreground text | Low stock, caution |
| `--color-status-warning-bg` | Warning background | Warning banners |
| `--color-status-error-fg` | Error foreground text | Error messages, out-of-stock |
| `--color-status-error-bg` | Error background | Error banners |
| `--color-status-info-fg` | Information foreground text | Informational notes |
| `--color-status-info-bg` | Information background | Info banners |
| `--color-status-instock-fg` | In-stock availability text | AvailabilityIndicator |
| `--color-status-instock-dot` | In-stock color dot | Professional dot; `aria-hidden` |
| `--color-status-outofstock-fg` | Out-of-stock text | AvailabilityIndicator |

---

## 6. Typography Tokens

| Token | Role | Notes |
|-------|------|-------|
| `--font-display` | Display/heading font family | h1–h3, section headings, hero text |
| `--font-body` | Body font family | Paragraphs, labels, navigation |
| `--size-heading-xl` | Hero / page title | h1 hero |
| `--size-heading-lg` | Section title | h1 standard, h2 |
| `--size-heading-md` | Card/component heading | h2 secondary, h3 |
| `--size-heading-sm` | Small heading | h3, h4, section labels |
| `--size-body-lg` | Large body / intro text | Lead paragraph |
| `--size-body-base` | Standard body text | Main content |
| `--size-body-sm` | Small body / secondary | Helper text, metadata |
| `--size-caption` | Caption / micro text | Image captions, timestamps |
| `--size-price` | Product price display | ProductPrice component |
| `--leading-heading` | Heading line height | For display/heading sizes |
| `--leading-body` | Body line height | For body text sizes |
| `--tracking-heading` | Heading letter spacing | May be negative (tight) or wide |
| `--tracking-body` | Body letter spacing | Usually 0 |
| `--weight-heading` | Heading font weight | |
| `--weight-body` | Body font weight | |

---

## 7. Layout Tokens

| Token | Role | Notes |
|-------|------|-------|
| `--layout-page-max-width` | Maximum page width | Applied to inner container |
| `--layout-gutter-mobile` | Mobile page horizontal gutter | Responsive |
| `--layout-gutter-tablet` | Tablet page horizontal gutter | Responsive |
| `--layout-gutter-desktop` | Desktop page horizontal gutter | Responsive |
| `--layout-section-spacing-mobile` | Vertical space between sections (mobile) | |
| `--layout-section-spacing-tablet` | Vertical space between sections (tablet) | |
| `--layout-section-spacing-desktop` | Vertical space between sections (desktop) | |
| `--layout-grid-gap` | Product grid column/row gap | ProductGrid |
| `--layout-component-gap` | Intra-component spacing | Card internal spacing |

---

## 8. Effect Tokens

| Token | Role | Notes |
|-------|------|-------|
| `--radius-card` | Product card border radius | ProductCard, CategoryGrid card |
| `--radius-button` | Button border radius | Button component |
| `--radius-badge` | Badge border radius | Badge component |
| `--radius-input` | Input field border radius | Input, Select |
| `--shadow-card` | Default card shadow | ProductCard at rest |
| `--shadow-card-hover` | Card hover shadow | Elevated on hover |
| `--shadow-dialog` | Modal/dialog shadow | Dialog, Drawer |
| `--motion-duration-base` | Base transition duration | Most interactive states |
| `--motion-duration-fast` | Fast transition | Subtle hover states |
| `--motion-duration-slow` | Slow transition | Panel open/close |
| `--motion-easing` | Standard easing function | |
| `--motion-easing-out` | Deceleration easing | Panel entrance |

---

## 9. Z-Index Tokens

| Token | Role | CSS value |
|-------|------|-----------|
| `--z-raised` | Raised content | 10 |
| `--z-dropdown` | Dropdown menus | 100 |
| `--z-sticky` | Sticky header | 200 |
| `--z-overlay` | Drawer/modal backdrop | 300 |
| `--z-modal` | Modal/Drawer panel | 400 |
| `--z-toast` | Toast/notification | 500 |

---

## 10. Reduced Motion Override

Applied globally in CSS base; components do not need individual reduced-motion rules:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

This collapses all durations globally. `--motion-duration-*` tokens are still defined but their effect is overridden by this rule.

---

## 11. Required Token Completeness

Every token listed in sections 1–9 **must** resolve to a non-empty value in every theme.

Themes may inherit Professional values for tokens they do not explicitly override.
Inheritance must be documented in each theme file (do not silently inherit).

Tokens that are **not** inherited are explicitly overridden per theme because they are core to that theme's visual identity.