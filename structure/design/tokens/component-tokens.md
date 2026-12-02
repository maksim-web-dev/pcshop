# PCShop — Component-Specific Tokens

**Version:** 1.0 (2026-12-02)
**Status:** Draft — pending final pre-implementation approval

Component tokens are introduced only where shared semantic tokens cannot satisfy a requirement without ambiguity.
Every component token defined here includes a rationale.

The default principle: **use semantic tokens first**. Introduce component tokens only when:
1. A semantic token is not specific enough for the component's requirement, AND
2. The same value would be needed in at least 2 or 3 theme configurations

Do not encode business logic into visual tokens.

---

## Canonical Defaults

All component tokens declare a shared default in `:root`. Per-section `[data-theme]` overrides are documented in each section below and applied at runtime via CSS specificity.

```css
:root {
  --header-height-mobile: 56px;
  --header-height-desktop: 64px;
  --hero-min-height-desktop: 420px;
  --hero-min-height-mobile: 320px;
  --product-card-image-aspect: 4/3;
  --product-card-min-height: auto;
  --filter-panel-width: 260px;
  --gallery-image-aspect: 1/1;
  --gallery-thumbnail-size: 72px;
  --dialog-max-width: 480px;
  --drawer-max-width-tablet: 400px;
}
```

---

## 1. Header

| Token | Value (default) | Rationale |
|-------|----------------|-----------|
| `--header-height-mobile` | 56px | Fixed height for mobile sticky header; needed for `scroll-padding-top` and sticky filter offset |
| `--header-height-desktop` | 72px (Premium) / 64px (Gaming, Professional) | Each theme specifies its own header height; needed for content below the header |

**Theme-specific overrides:**

```css
[data-theme="premium"]       { --header-height-desktop: 72px; }
[data-theme="gaming"]        { --header-height-desktop: 64px; }
[data-theme="professional"]  { --header-height-desktop: 64px; }
```

The mobile height is shared across all themes (no override needed).

---

## 2. HeroBanner

| Token | Value (default) | Rationale |
|-------|----------------|-----------|
| `--hero-min-height-desktop` | 420px | Minimum height to prevent content collapse on wide viewports |
| `--hero-min-height-mobile` | 320px | Mobile reduced height |

**Theme-specific overrides:**

```css
[data-theme="premium"]       { --hero-min-height-desktop: 520px; }  /* Editorial proportions */
[data-theme="gaming"]        { --hero-min-height-desktop: 580px; }  /* Atmospheric depth */
[data-theme="professional"]  { --hero-min-height-desktop: 420px; }  /* Efficient commercial */
```

---

## 3. ProductCard

| Token | Value (default) | Rationale |
|-------|----------------|-----------|
| `--product-card-image-aspect` | 4/3 | Aspect ratio for consistent image height across cards; prevents layout shift |
| `--product-card-min-height` | auto | Let content determine height; no fixed minimum |

The image aspect ratio is consistent across all three themes (all show approximately 4:3 product images). No theme-specific override needed.

---

## 4. FilterPanel / FilterDrawer

| Token | Value (default) | Rationale |
|-------|----------------|-----------|
| `--filter-panel-width` | 260px | Desktop FilterPanel sidebar fixed width |

**Theme-specific overrides:**

```css
[data-theme="premium"]       { --filter-panel-width: 240px; }  /* Minimal sidebar */
[data-theme="gaming"]        { --filter-panel-width: 260px; }
[data-theme="professional"]  { --filter-panel-width: 280px; }  /* Slightly wider for density */
```

The FilterDrawer does not use a fixed width — it fills the full viewport width on mobile.

---

## 5. ProductGallery

| Token | Value (default) | Rationale |
|-------|----------------|-----------|
| `--gallery-image-aspect` | 1/1 | Square main gallery image; consistent across themes |
| `--gallery-thumbnail-size` | 72px | Thumbnail image square size; must meet 44px minimum tap target |

No theme-specific overrides needed — all three themes show square main images with equal-sized thumbnails.

---

## 6. Dialog and Drawer Dimensions

| Token | Value (default) | Rationale |
|-------|----------------|-----------|
| `--dialog-max-width` | 480px | Maximum dialog width on desktop |
| `--drawer-max-width-tablet` | 400px | Maximum FilterDrawer width on tablet |

No theme-specific overrides needed.

---

## 7. Skeleton

The `--color-bg-skeleton-base` and `--color-bg-skeleton-highlight` tokens in the semantic token set already handle per-theme skeleton colors. No additional component tokens are required.

**Critical:** Gaming skeletons use dark values (`--color-bg-card` and `--color-bg-elevated`). Without per-theme tokens, skeletons would render as light shimmer on a dark background — breaking the Gaming visual. These tokens in the semantic layer handle this correctly.

---

## 8. Component Tokens Not Defined

The following were considered and **rejected**:

| Considered token | Reason not defined |
|-----------------|--------------------|
| `--product-name-font-size` | Covered by `--size-heading-md` / `--size-heading-sm` per context |
| `--badge-font-size` | Covered by `--size-caption` and `--size-body-sm` |
| `--nav-link-font-size` | Covered by `--size-body-base` |
| `--cart-badge-size` | Fixed at 20px across all themes — no token needed |
| `--pagination-button-size` | Covered by `--space-10` (40px) with `min-height` in component |
| `--price-font-weight` | Premium uses `--weight-regular` (400 Playfair), others use `--weight-bold`; better expressed as a component CSS rule per theme than a token |

---

## Token Validation

| Token | Type | Required in all themes | Notes |
|-------|------|----------------------|-------|
| `--header-height-desktop` | Component | Yes (via override) | Mobile shared |
| `--header-height-mobile` | Component | Yes (single value) | |
| `--hero-min-height-desktop` | Component | Yes (via override) | |
| `--hero-min-height-mobile` | Component | Yes (single value) | |
| `--product-card-image-aspect` | Component | Yes (single value) | |
| `--product-card-min-height` | Component | Yes (single value) | `auto` — content-driven |
| `--filter-panel-width` | Component | Yes (via override) | |
| `--gallery-image-aspect` | Component | Yes (single value) | |
| `--gallery-thumbnail-size` | Component | Yes (single value) | |
| `--dialog-max-width` | Component | Yes (single value) | |
| `--drawer-max-width-tablet` | Component | Yes (single value) | |