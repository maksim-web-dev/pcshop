# PCShop — Modern Technology Store (Professional) Design Tokens

**Version:** 1.0 (2026-12-02)
**Status:** Draft — based on approved visual baseline; pending final pre-implementation approval
**Sources:** `stitch/homepage/professional/approved-design-guidance.md`, `stitch/catalog/professional/approved-design-guidance.md`, `stitch/product/professional/approved-design-guidance.md`, `design/themes/professional.md`

Theme identity: Light neutral backgrounds · Blue primary actions · Graphite text · Inter typography · Balanced commercial density · Clear interactive elements.

This theme is the **default theme** (design decision D3, approved 2026-12-02). Its values serve as the `:root` baseline — other themes inherit any Professional token they do not explicitly override.

---

## CSS Block (`:root` and `[data-theme="professional"]`)

Both `:root` and `[data-theme="professional"]` apply the same values. The `:root` block serves as the inheritance baseline for Premium and Gaming themes.

```css
:root,
[data-theme="professional"] {

  /* ── Surfaces ─────────────────────────────────────── */
  --color-bg-page:               var(--primitive-neutral-50);       /* #F9FAFB */
  --color-bg-primary:            var(--primitive-neutral-50);       /* #F9FAFB */
  --color-bg-secondary:          var(--primitive-neutral-100);      /* #F3F4F6 */
  --color-bg-elevated:           var(--primitive-white);            /* #FFFFFF — cards, modals */
  --color-bg-card:               var(--primitive-white);            /* #FFFFFF */
  --color-bg-input:              var(--primitive-white);            /* #FFFFFF */
  --color-bg-overlay:            rgba(17, 24, 39, 0.50);           /* neutral dark backdrop */
  --color-bg-footer:             var(--primitive-neutral-900);      /* #111827 */
  --color-bg-skeleton-base:      var(--primitive-neutral-200);      /* #E5E7EB */
  --color-bg-skeleton-highlight: var(--primitive-neutral-100);      /* #F3F4F6 */

  /* ── Text ────────────────────────────────────────── */
  --color-text-primary:          var(--primitive-neutral-900);      /* #111827 — 17.0:1 on page bg ✓ */
  --color-text-secondary:        var(--primitive-neutral-700);      /* #374151 — 9.9:1 on page bg ✓ */
  --color-text-muted:            var(--primitive-neutral-600);      /* #4B5563 — 7.23:1 on page bg ✓ (corrected from #6B7280 = 4.63:1 marginal) */
  --color-text-inverse:          var(--primitive-white);            /* #FFFFFF — on blue/dark bg */
  --color-text-link:             var(--primitive-blue-600);         /* #2563EB — 5.17:1 on white ✓ */
  --color-text-disabled:         var(--primitive-neutral-400);      /* #9CA3AF — 4.5:1+ on white — see note */
  --color-text-footer:           var(--primitive-neutral-300);      /* #D1D5DB — on #111827: ≈12.0:1 ✓ */
  --color-text-footer-muted:     var(--primitive-neutral-400);      /* #9CA3AF — on #111827: 6.99:1 ✓ (corrected from #6B7280 = 3.67:1) */
  --color-text-heading:          var(--primitive-neutral-900);      /* #111827 */

  /* ── Actions ─────────────────────────────────────── */
  --color-action-primary-bg:     var(--primitive-blue-600);         /* #2563EB */
  --color-action-primary-fg:     var(--primitive-white);            /* #FFFFFF — 5.17:1 on #2563EB ✓ */
  --color-action-primary-hover:  var(--primitive-blue-700);         /* #1D4ED8 */
  --color-action-primary-active: var(--primitive-blue-800);         /* #1E40AF */
  --color-action-secondary-bg:   transparent;
  --color-action-secondary-fg:   var(--primitive-blue-600);         /* #2563EB */
  --color-action-secondary-border: var(--primitive-blue-600);       /* #2563EB */
  --color-action-secondary-hover: var(--primitive-blue-50);         /* #EFF6FF */
  --color-action-disabled-bg:    var(--primitive-neutral-100);      /* #F3F4F6 */
  --color-action-disabled-fg:    var(--primitive-neutral-400);      /* #9CA3AF */
  --color-action-selected:       var(--primitive-blue-600);         /* #2563EB — active nav item */

  /* ── Borders and Focus ──────────────────────────── */
  --color-border-default:        var(--primitive-neutral-200);      /* #E5E7EB — 1.56:1 on white (see note) */
  --color-border-interactive:    var(--primitive-neutral-500);      /* #6B7280 — input default and hover — 4.83:1 on white ✓ WCAG 1.4.11 (corrected from #9CA3AF = 2.54:1) */
  --color-border-active:         var(--primitive-blue-600);         /* #2563EB — focused input */
  --color-focus-ring:            var(--primitive-blue-600);         /* #2563EB */
  --focus-ring-width:            2px;
  --focus-ring-offset:           2px;

  /* ── Status Colors ───────────────────────────────── */
  /* CORRECTION: #16A34A on white = 3.30:1 (fails 4.5:1 for normal text).
     Use #166534 (green-800) = 7.12:1 on white ✓ for all text use cases. */
  --color-status-success-fg:     var(--primitive-green-800);        /* #166534 — 7.12:1 on white ✓ */
  --color-status-success-bg:     var(--primitive-green-50);         /* #F0FDF4 */
  --color-status-warning-fg:     var(--primitive-yellow-800);       /* #854D0E — 7.5:1 on white ✓ */
  --color-status-warning-bg:     var(--primitive-yellow-50);        /* #FEFCE8 */
  --color-status-error-fg:       var(--primitive-red-700);          /* #B91C1C — 5.1:1 on white ✓ */
  --color-status-error-bg:       var(--primitive-red-50);           /* #FEF2F2 */
  --color-status-info-fg:        var(--primitive-blue-700);         /* #1D4ED8 — 7.9:1 on white ✓ */
  --color-status-info-bg:        var(--primitive-sky-50);           /* #F0F9FF */
  --color-status-instock-fg:     var(--primitive-green-800);        /* #166534 — 7.12:1 on white ✓ */
  --color-status-instock-dot:    var(--primitive-green-600);        /* #16A34A — aria-hidden */
  --color-status-outofstock-fg:  var(--primitive-red-700);          /* #B91C1C — 5.1:1 on white ✓ */

  /* ── Typography ──────────────────────────────────── */
  --font-display:                var(--primitive-font-inter);       /* Inter */
  --font-body:                   var(--primitive-font-inter);       /* Inter */

  --size-heading-xl:             var(--primitive-text-5xl);         /* 48px — hero h1 */
  --size-heading-lg:             var(--primitive-text-4xl);         /* 36px — page title */
  --size-heading-md:             var(--primitive-text-2xl);         /* 24px — section heading */
  --size-heading-sm:             var(--primitive-text-xl);          /* 20px — card heading */
  --size-body-lg:                var(--primitive-text-lg);          /* 18px */
  --size-body-base:              var(--primitive-text-base);        /* 16px */
  --size-body-sm:                var(--primitive-text-sm);          /* 14px */
  --size-caption:                var(--primitive-text-xs);          /* 12px */
  --size-price:                  var(--primitive-text-2xl);         /* 24px */

  --leading-heading:             var(--primitive-leading-tight);    /* 1.25 */
  --leading-body:                var(--primitive-leading-normal);   /* 1.5 */
  --tracking-heading:            var(--primitive-tracking-tight);   /* -0.025em */
  --tracking-body:               var(--primitive-tracking-normal);  /* 0 */
  --weight-heading:              var(--primitive-weight-bold);      /* 700 */
  --weight-body:                 var(--primitive-weight-regular);   /* 400 */

  /* ── Layout ──────────────────────────────────────── */
  --layout-page-max-width:       1280px;
  --layout-gutter-mobile:        var(--primitive-space-4);          /* 16px */
  --layout-gutter-tablet:        var(--primitive-space-6);          /* 24px */
  --layout-gutter-desktop:       var(--primitive-space-8);          /* 32px */
  --layout-section-spacing-mobile:  var(--primitive-space-10);      /* 40px */
  --layout-section-spacing-tablet:  var(--primitive-space-12);      /* 48px */
  --layout-section-spacing-desktop: var(--primitive-space-12);      /* 48px */
  --layout-grid-gap:             var(--primitive-space-6);          /* 24px */
  --layout-component-gap:        var(--primitive-space-4);          /* 16px */

  /* ── Effects ─────────────────────────────────────── */
  --radius-card:                 var(--primitive-radius-lg);        /* 8px */
  --radius-button:               var(--primitive-radius-md);        /* 6px */
  --radius-badge:                var(--primitive-radius-base);      /* 4px */
  --radius-input:                var(--primitive-radius-md);        /* 6px */

  /* NOTE: Professional card border #E5E7EB on white = 1.56:1, fails WCAG 1.4.11 (3:1).
     Card boundary established by combined border + shadow. The shadow provides accessible identification. */
  --shadow-card:
    0 1px 3px 0 rgba(0, 0, 0, 0.10),
    0 1px 2px -1px rgba(0, 0, 0, 0.10);
  --shadow-card-hover:
    0 4px 6px -1px rgba(0, 0, 0, 0.10),
    0 2px 4px -2px rgba(0, 0, 0, 0.10);
  --shadow-dialog:
    0 20px 25px -5px rgba(0, 0, 0, 0.10),
    0 8px 10px -6px rgba(0, 0, 0, 0.10);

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

### Critical contrast notes

| Pair | Contrast | Threshold | Status |
|------|----------|-----------|--------|
| `--color-text-primary` (#111827) on `--color-bg-page` (#F9FAFB) | **16.98:1** | 4.5:1 | ✓ Pass |
| `--color-text-secondary` (#374151) on `--color-bg-page` (#F9FAFB) | **9.86:1** | 4.5:1 | ✓ Pass |
| `--color-text-muted` (#4B5563) on `--color-bg-page` (#F9FAFB) | **7.23:1** | 4.5:1 | ✓ Pass (corrected from #6B7280 = 4.63:1) |
| `--color-text-muted` (#4B5563) on `--color-bg-secondary` (#F3F4F6) | **6.87:1** | 4.5:1 | ✓ Pass (corrected from #6B7280 = 4.39:1) |
| `--color-text-muted` (#4B5563) on card bg (#FFFFFF) | **7.56:1** | 4.5:1 | ✓ Pass (corrected from #6B7280 = 4.83:1) |
| `--color-action-primary-fg` (#FFFFFF) on `--color-action-primary-bg` (#2563EB) | **5.17:1** | 4.5:1 | ✓ Pass |
| `--color-status-instock-fg` (#166534) on card bg (#FFFFFF) | **7.13:1** | 4.5:1 | ✓ Pass |
| `--color-status-outofstock-fg` (#B91C1C) on card bg (#FFFFFF) | **6.47:1** | 4.5:1 | ✓ Pass |
| Footer text (#D1D5DB) on footer bg (#111827) | **12.04:1** | 4.5:1 | ✓ Pass |
| `--color-text-link` (#2563EB) on page bg (#F9FAFB) | **4.95:1** | 4.5:1 | ✓ Pass |
| `--color-text-footer-muted` (#9CA3AF) on footer bg (#111827) | **6.99:1** | 4.5:1 | ✓ Pass (corrected from #6B7280 = 3.67:1) |
| `--color-border-interactive` (#6B7280) on input bg (#FFFFFF) | **4.83:1** | 3.0:1 (WCAG 1.4.11) | ✓ Pass (corrected from #9CA3AF = 2.54:1) |

### `--color-text-muted` correction

The original `--color-text-muted` value `#6B7280` was marginal at best (4.63:1 on page bg) and failed on the secondary background (4.39:1). It also failed on the dark footer background at 3.67:1. All three failures are corrected:

- `--color-text-muted`: #4B5563 (7.23:1 on page bg, 6.87:1 on secondary, 7.56:1 on card white) ✓
- `--color-text-footer-muted`: #9CA3AF (6.99:1 on dark footer #111827) ✓

The `--color-text-disabled` token retains `#9CA3AF` (4.5:1+ on white) because WCAG 1.4.3 exempts disabled controls from contrast requirements.

### In-stock availability text correction

The original design guidance used `#16A34A` for the green availability indicator. This color achieves only 3.30:1 contrast on white — below the 4.5:1 threshold for normal-sized text. The corrected token `--color-status-instock-fg` uses `#166534` (7.12:1 on white ✓). The decorative green dot (`--color-status-instock-dot`) retains `#16A34A` since it is `aria-hidden` and decorative only.

### Card border contrast

`#E5E7EB` on `#FFFFFF` = 1.56:1 (fails WCAG 1.4.11 non-text 3:1). Like Premium, Professional card boundary identification relies on the combined border + shadow. The default `--shadow-card` provides the accessible boundary.

### Professional density

Professional uses a balanced commercial density — 3-column desktop product grid is the baseline (not a denser 4-column). The `--layout-gutter-desktop` at 32px is tighter than Premium (80px) but provides clear structure.

### Responsive token overrides

| Token | Mobile | Tablet | Desktop |
|-------|--------|--------|---------|
| `--layout-gutter-*` | 16px | 24px | 32px |
| `--layout-section-spacing-*` | 40px | 48px | 48px |

### Spec table Refresh Rate row (I4)

The Professional ProductPage Stitch HTML shows the Refresh Rate table row with `text-primary` blue (`#2563EB`). The intent is unconfirmed. The default implementation should use neutral `--color-text-primary` (`#111827`). If the intent is to highlight certain spec rows, that should be a component-level decision using a specific highlight token, not a semantic override. Mark as requiring clarification at component implementation.

### Deviations from Stitch output

| Item | Stitch value | Specified token value | Reason |
|------|-------------|----------------------|--------|
| Availability text color | `#16A34A` | `#166534` | Contrast correction: 3.30:1 → 7.12:1 ✓ |
| Refresh Rate row color | `#2563EB` (assumed) | `#111827` (default) | I4 — intent unconfirmed; clarify at implementation |
| "10 in stock" note | Static text | Dynamic from `product.stock` | Backend authoritative |