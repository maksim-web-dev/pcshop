# PCShop — Premium Minimalism Design Tokens

**Version:** 1.0 (2026-12-02)
**Status:** Draft — based on approved visual baseline; pending final pre-implementation approval
**Sources:** `stitch/homepage/premium/approved-design-guidance.md`, `stitch/catalog/premium/approved-design-guidance.md`, `stitch/product/premium/approved-design-guidance.md`, `design/themes/premium.md`

Theme identity: Warm neutral backgrounds · Graphite primary actions · Playfair Display headings · DM Sans body · Generous spacing · Restrained borders and shadows.

---

## CSS Block

```css
[data-theme="premium"] {

  /* ── Surfaces ─────────────────────────────────────── */
  --color-bg-page:               var(--primitive-warm-white);       /* #FAFAF8 */
  --color-bg-primary:            var(--primitive-warm-white);       /* #FAFAF8 */
  --color-bg-secondary:          var(--primitive-warm-50);          /* #F4F3F0 */
  --color-bg-elevated:           var(--primitive-white);            /* #FFFFFF — cards, modals */
  --color-bg-card:               var(--primitive-white);            /* #FFFFFF */
  --color-bg-input:              var(--primitive-white);            /* #FFFFFF */
  --color-bg-overlay:            rgba(26, 26, 26, 0.50);           /* dark graphite backdrop */
  --color-bg-footer:             var(--primitive-warm-graphite);    /* #1A1A1A */
  --color-bg-skeleton-base:      var(--primitive-warm-100);         /* #EAE8E2 */
  --color-bg-skeleton-highlight: var(--primitive-warm-50);          /* #F4F3F0 */

  /* ── Text ────────────────────────────────────────── */
  --color-text-primary:          var(--primitive-warm-graphite);    /* #1A1A1A — 16.6:1 on page bg ✓ */
  --color-text-secondary:        var(--primitive-warm-muted);       /* #5C5C5C — 6.4:1 on page bg ✓ */
  --color-text-muted:            #5C5C5C;                           /* 6.40:1 on page bg ✓ (corrected from #9E9E9E = 2.56:1) */
  --color-text-inverse:          var(--primitive-warm-white);       /* #FAFAF8 — on graphite bg */
  --color-text-link:             var(--primitive-warm-graphite);    /* #1A1A1A — 16.6:1 ✓ */
  --color-text-disabled:         #9E9E9E;                           /* 2.56:1 — decoration only; not for readable content */
  --color-text-footer:           var(--primitive-warm-white);       /* #FAFAF8 — on #1A1A1A footer ✓ */
  --color-text-footer-muted:     #B0B0B0;                           /* on #1A1A1A: ≈ 7.3:1 ✓ */
  --color-text-heading:          var(--primitive-warm-graphite);    /* #1A1A1A */

  /* ── Actions ─────────────────────────────────────── */
  --color-action-primary-bg:     var(--primitive-warm-graphite);    /* #1A1A1A */
  --color-action-primary-fg:     var(--primitive-warm-white);       /* #FAFAF8 — 16.6:1 on #1A1A1A ✓ */
  --color-action-primary-hover:  var(--primitive-warm-graphite-hover); /* #333333 */
  --color-action-primary-active: #000000;
  --color-action-secondary-bg:   transparent;
  --color-action-secondary-fg:   var(--primitive-warm-graphite);    /* #1A1A1A */
  --color-action-secondary-border: var(--primitive-warm-graphite);  /* #1A1A1A */
  --color-action-secondary-hover: var(--primitive-warm-50);         /* #F4F3F0 bg tint */
  --color-action-disabled-bg:    var(--primitive-warm-100);         /* #EAE8E2 */
  --color-action-disabled-fg:    #9E9E9E;
  --color-action-selected:       var(--primitive-warm-graphite);    /* #1A1A1A — active nav item underline */

  /* ── Borders and Focus ──────────────────────────── */
  --color-border-default:        #E5E0DB;                           /* 1.26:1 non-text — card identity via shadow (see note) */
  --color-border-interactive:    var(--primitive-warm-secondary);   /* #7A7A7A — input default and hover — 4.30:1 on white ✓ WCAG 1.4.11 (corrected from #B8B4AA = 2.07:1) */
  --color-border-active:         var(--primitive-warm-graphite);    /* #1A1A1A — focused input */
  --color-focus-ring:            var(--primitive-warm-graphite);    /* #1A1A1A */
  --focus-ring-width:            2px;
  --focus-ring-offset:           2px;

  /* ── Status Colors ───────────────────────────────── */
  --color-status-success-fg:     #2D7A4F;                           /* 5.0:1 on white ✓ */
  --color-status-success-bg:     var(--primitive-green-50);         /* #F0FDF4 */
  --color-status-warning-fg:     #92400E;                           /* 7.0:1 on white ✓ */
  --color-status-warning-bg:     var(--primitive-yellow-50);        /* #FEFCE8 */
  --color-status-error-fg:       #B91C1C;                           /* 5.1:1 on white ✓ */
  --color-status-error-bg:       var(--primitive-red-50);           /* #FEF2F2 */
  --color-status-info-fg:        var(--primitive-blue-700);         /* #1D4ED8 — 7.9:1 on white ✓ */
  --color-status-info-bg:        var(--primitive-blue-50);          /* #EFF6FF */
  --color-status-instock-fg:     #2D7A4F;                           /* 5.0:1 on white ✓ */
  --color-status-instock-dot:    #2D7A4F;                           /* aria-hidden */
  --color-status-outofstock-fg:  #B91C1C;                           /* 5.1:1 on white ✓ */

  /* ── Typography ──────────────────────────────────── */
  --font-display:                var(--primitive-font-playfair);    /* Playfair Display */
  --font-body:                   var(--primitive-font-dm-sans);     /* DM Sans */

  --size-heading-xl:             var(--primitive-text-5xl);         /* 48px — hero h1 */
  --size-heading-lg:             var(--primitive-text-4xl);         /* 36px — page title */
  --size-heading-md:             var(--primitive-text-2xl);         /* 24px — section heading */
  --size-heading-sm:             var(--primitive-text-xl);          /* 20px — card/component heading */
  --size-body-lg:                var(--primitive-text-lg);          /* 18px — lead paragraph */
  --size-body-base:              var(--primitive-text-base);        /* 16px */
  --size-body-sm:                var(--primitive-text-sm);          /* 14px */
  --size-caption:                var(--primitive-text-xs);          /* 12px */
  --size-price:                  var(--primitive-text-2xl);         /* 24px — product price */

  --leading-heading:             var(--primitive-leading-tight);    /* 1.25 */
  --leading-body:                var(--primitive-leading-relaxed);  /* 1.625 */
  --tracking-heading:            var(--primitive-tracking-tight);   /* -0.025em */
  --tracking-body:               var(--primitive-tracking-normal);  /* 0 */
  --weight-heading:              var(--primitive-weight-regular);   /* 400 — Playfair Display is elegant at regular */
  --weight-body:                 var(--primitive-weight-regular);   /* 400 */

  /* ── Layout ──────────────────────────────────────── */
  --layout-page-max-width:       1280px;
  --layout-gutter-mobile:        var(--primitive-space-4);          /* 16px */
  --layout-gutter-tablet:        var(--primitive-space-8);          /* 32px */
  --layout-gutter-desktop:       var(--primitive-space-20);         /* 80px — Premium signature whitespace */
  --layout-section-spacing-mobile:  var(--primitive-space-12);      /* 48px */
  --layout-section-spacing-tablet:  var(--primitive-space-16);      /* 64px */
  --layout-section-spacing-desktop: var(--primitive-space-16);      /* 64px */
  --layout-grid-gap:             var(--primitive-space-6);          /* 24px */
  --layout-component-gap:        var(--primitive-space-4);          /* 16px */

  /* ── Effects ─────────────────────────────────────── */
  --radius-card:                 var(--primitive-radius-base);      /* 4px */
  --radius-button:               var(--primitive-radius-base);      /* 4px */
  --radius-badge:                var(--primitive-radius-sm);        /* 2px */
  --radius-input:                var(--primitive-radius-base);      /* 4px */

  /* NOTE: Premium card border (#E5E0DB on #FAFAF8 = 1.26:1, fails WCAG 1.4.11 3:1).
     Card boundary is established by a default ambient shadow, not border alone. */
  --shadow-card:
    0 1px 3px 0 rgba(26, 26, 26, 0.08),
    0 1px 2px -1px rgba(26, 26, 26, 0.06);
  --shadow-card-hover:
    0 4px 8px 0 rgba(26, 26, 26, 0.12),
    0 2px 4px -1px rgba(26, 26, 26, 0.08);
  --shadow-dialog:
    0 20px 40px 0 rgba(26, 26, 26, 0.20);

  --motion-duration-base:        var(--primitive-duration-base);    /* 200ms */
  --motion-duration-fast:        var(--primitive-duration-fast);    /* 100ms */
  --motion-duration-slow:        var(--primitive-duration-slow);    /* 300ms */
  --motion-easing:               var(--primitive-ease-in-out);
  --motion-easing-out:           var(--primitive-ease-out);

  /* ── Z-Index ─────────────────────────────────────── */
  --z-raised:    10;
  --z-dropdown:  100;
  --z-sticky:    200;
  --z-overlay:   300;
  --z-modal:     400;
  --z-toast:     500;
}
```

---

## Token Notes and Accessibility

### Surfaces

| Token | Value | Notes |
|-------|-------|-------|
| `--color-bg-page` | `#FAFAF8` | Warm off-white — paper-like, not pure white |
| `--color-bg-elevated` / `--color-bg-card` | `#FFFFFF` | Product cards sit above page bg |
| `--color-bg-secondary` | `#F4F3F0` | Used for badge backgrounds, filter areas |
| `--color-bg-footer` | `#1A1A1A` | Full dark graphite — the only dark surface |

### Critical contrast notes

| Pair | Contrast | Threshold | Status |
|------|----------|-----------|--------|
| `--color-text-primary` (#1A1A1A) on `--color-bg-page` (#FAFAF8) | **16.65:1** | 4.5:1 | ✓ Pass |
| `--color-text-secondary` (#5C5C5C) on `--color-bg-page` (#FAFAF8) | **6.40:1** | 4.5:1 | ✓ Pass |
| `--color-text-muted` (#5C5C5C) on `--color-bg-page` (#FAFAF8) | **6.40:1** | 4.5:1 | ✓ Pass (corrected from #9E9E9E = 2.56:1) |
| `--color-text-primary` (#1A1A1A) on card bg (#FFFFFF) | **17.40:1** | 4.5:1 | ✓ Pass |
| `--color-text-secondary` (#5C5C5C) on card bg (#FFFFFF) | **6.69:1** | 4.5:1 | ✓ Pass |
| `--color-text-muted` (#5C5C5C) on card bg (#FFFFFF) | **6.69:1** | 4.5:1 | ✓ Pass |
| `--color-action-primary-fg` (#FAFAF8) on `--color-action-primary-bg` (#1A1A1A) | **16.65:1** | 4.5:1 | ✓ Pass |
| Primary fg (#FAFAF8) on hover bg (#333333) | **12.09:1** | 4.5:1 | ✓ Pass |
| `--color-border-default` (#E5E0DB) on `--color-bg-page` (#FAFAF8) | **1.25:1** | 3:1 (WCAG 1.4.11) | ✗ Advisory — shadow boundary mitigation |
| `--color-border-interactive` (#7A7A7A) on card bg (#FFFFFF) | **4.30:1** | 3:1 (WCAG 1.4.11) | ✓ Pass (corrected from #B8B4AA = 2.07:1) |
| `--color-status-success-fg` (#2D7A4F) on card bg (#FFFFFF) | **5.24:1** | 4.5:1 | ✓ Pass |
| `--color-status-error-fg` (#B91C1C) on card bg (#FFFFFF) | **6.47:1** | 4.5:1 | ✓ Pass |
| Footer text (#FAFAF8) on footer bg (#1A1A1A) | **16.65:1** | 4.5:1 | ✓ Pass |
| Footer muted (#B0B0B0) on footer bg (#1A1A1A) | **8.03:1** | 4.5:1 | ✓ Pass |

### `--color-text-muted` correction

The original `--color-text-muted` value `#9E9E9E` (2.56:1 on `#FAFAF8`) failed both 4.5:1 (normal text) and 3.0:1 (large text). Component specifications (Breadcrumbs non-active items, ProductCard secondary info) referenced this token for readable content — an inconsistency identified in the prompt22 review.

The corrected value is `#5C5C5C` (6.40:1 on `#FAFAF8`, 6.69:1 on `#FFFFFF`) — the same value as `--color-text-secondary` in this theme. Having both tokens share a value is valid: they retain distinct semantic roles (secondary = prominent secondary text; muted = de-emphasized tertiary text), and their values may differ in future theme revisions.

`--color-text-disabled` retains `#9E9E9E` (2.56:1) for disabled-state text that is purely decorative. `--color-text-disabled` **must not be used for any readable content**.

### `--color-border-default` mitigation

The Premium card border `#E5E0DB` does not meet WCAG 1.4.11 (3:1 for non-text contrast) against the `#FAFAF8` background (1.25:1). Card boundary is established by `--shadow-card` (ambient shadow). The border adds visual refinement but the shadow provides accessible boundary identification. This applies to decorative card boundaries only.

### `--color-border-interactive` correction and usage

The original value `#B8B4AA` (2.07:1 on white) was insufficient for identifying interactive input controls (WCAG 1.4.11 — 3:1 for non-text contrast). The corrected value `#7A7A7A` achieves 4.30:1 on white ✓.

**Correct usage:** `--color-border-interactive` is used for the **default and hover** states of Input, Select, Radio, SearchInput, and QuantitySelector. `--color-border-default` is decorative-only (card edges, dividers) and must not be used as the border of interactive controls. The active/focus state border uses `--color-border-active` (#1A1A1A, 16.65:1 ✓) plus a focus ring.

### Responsive token overrides

| Token | Mobile | Tablet | Desktop |
|-------|--------|--------|---------|
| `--layout-gutter-*` | 16px | 32px | 80px |
| `--layout-section-spacing-*` | 48px | 64px | 64px |
| `--size-heading-xl` | 2.25rem (36px) | 3rem (48px) | 3rem (48px) |
| `--size-heading-lg` | 1.875rem (30px) | 2.25rem (36px) | 2.25rem (36px) |
| `--size-heading-md` | 1.5rem (24px) | 1.5rem (24px) | 1.5rem (24px) |

Responsive heading sizes apply to viewport ranges, not theme-level token overrides. They are implemented via Tailwind responsive utilities (`sm:text-4xl lg:text-5xl`) rather than CSS custom property overrides.

### Deviations from Stitch output

| Item | Stitch value | Specified token value | Reason |
|------|-------------|----------------------|--------|
| Section heading size (ProductPage) | 22px | 24px (`--size-heading-md`) | Stitch inconsistency I2; spec requires 24px Playfair |
| Filter area bg | Various | `#F4F3F0` (`--color-bg-secondary`) | Normalized to secondary surface token |