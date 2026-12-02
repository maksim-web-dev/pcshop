# PCShop — Gaming & Technology Design Tokens

**Version:** 1.0 (2026-12-02)
**Status:** Draft — based on approved visual baseline; pending final pre-implementation approval
**Sources:** `stitch/homepage/gaming/approved-design-guidance.md`, `stitch/catalog/gaming/approved-design-guidance.md`, `stitch/product/gaming/approved-design-guidance.md`, `design/themes/gaming.md`

Theme identity: Dark atmospheric backgrounds · Purple primary actions · Cyan accents · Rajdhani headings · Inter body · Controlled glow effects · Readable technical information.

---

## CSS Block

```css
[data-theme="gaming"] {

  /* ── Surfaces ─────────────────────────────────────── */
  --color-bg-page:               var(--primitive-gaming-void);      /* #0A0A0F */
  --color-bg-primary:            var(--primitive-gaming-deep);      /* #0F0F1A */
  --color-bg-secondary:          var(--primitive-gaming-surface);   /* #13131F */
  --color-bg-elevated:           var(--primitive-gaming-elevated);  /* #1A1A2E — modals, dropdowns */
  --color-bg-card:               var(--primitive-gaming-card);      /* #16161E — ProductCard */
  --color-bg-input:              var(--primitive-gaming-muted);     /* #1D1D2E */
  --color-bg-overlay:            rgba(10, 10, 15, 0.80);           /* dark atmospheric backdrop */
  --color-bg-footer:             var(--primitive-gaming-void);      /* #0A0A0F */
  --color-bg-skeleton-base:      var(--primitive-gaming-card);      /* #16161E */
  --color-bg-skeleton-highlight: var(--primitive-gaming-elevated);  /* #1A1A2E */

  /* ── Text ────────────────────────────────────────── */
  --color-text-primary:          #F0F0FF;                           /* 17.5:1 on page bg ✓ */
  --color-text-secondary:        #B0B0CC;                           /* ≈ 9.0:1 on page bg ✓ */
  --color-text-muted:            #707090;                           /* ≈ 4.5:1 on page bg — verify at impl */
  --color-text-inverse:          var(--primitive-gaming-void);      /* #0A0A0F — on light bg */
  --color-text-link:             var(--primitive-cyan-400);         /* #22D3EE — 9.0:1+ on dark bg ✓ */
  --color-text-disabled:         #505070;                           /* ≈ 2.5:1 — decoration level */
  --color-text-footer:           #B0B0CC;                           /* ≈ 9.0:1 on footer bg ✓ */
  --color-text-footer-muted:     #707090;                           /* ≈ 4.5:1 on footer bg — verify */
  --color-text-heading:          #F0F0FF;                           /* matches primary */

  /* ── Actions ─────────────────────────────────────── */
  /* CORRECTION: Gaming CTA uses gradient #8B5CF6 → #5516BE.
     #F0F0FF text on #8B5CF6 = 3.76:1; qualifies as large text at 20px Rajdhani 700.
     Rajdhani 700 at 20px ≥ 18.67px bold → large text threshold (3:1) → 3.76:1 passes.
     CTA button text must be set at 20px Rajdhani 700, not smaller. */
  --color-action-primary-bg:     var(--primitive-purple-500);       /* #8B5CF6 — gradient start */
  --color-action-primary-bg-end: var(--primitive-purple-900);       /* #3B0764 — gradient end (approx) */
  --color-action-primary-fg:     #F0F0FF;                           /* 3.76:1 on #8B5CF6 — large text only */
  --color-action-primary-hover:  var(--primitive-purple-600);       /* #7C3AED — 5.05:1 on #F0F0FF ✓ */
  --color-action-primary-active: var(--primitive-purple-700);       /* #6D28D9 */
  --color-action-secondary-bg:   transparent;
  --color-action-secondary-fg:   var(--primitive-cyan-400);         /* #22D3EE */
  --color-action-secondary-border: var(--primitive-purple-500);     /* #8B5CF6 */
  --color-action-secondary-hover: rgba(139, 92, 246, 0.15);
  --color-action-disabled-bg:    var(--primitive-gaming-muted);     /* #1D1D2E */
  --color-action-disabled-fg:    #505070;
  --color-action-selected:       var(--primitive-cyan-400);         /* #22D3EE — active nav underline */

  /* ── Borders and Focus ──────────────────────────── */
  --color-border-default:        var(--primitive-gaming-border);    /* #2A2A3E */
  --color-border-interactive:    var(--primitive-gaming-border-active); /* #3A3A5C — hover */
  --color-border-active:         var(--primitive-purple-500);       /* #8B5CF6 — focused input */
  --color-focus-ring:            var(--primitive-cyan-400);         /* #22D3EE */
  --focus-ring-width:            2px;
  --focus-ring-offset:           2px;

  /* ── Status Colors ───────────────────────────────── */
  --color-status-success-fg:     var(--primitive-cyan-400);         /* #22D3EE — 9.96:1 on card bg ✓ */
  --color-status-success-bg:     rgba(34, 211, 238, 0.10);
  --color-status-warning-fg:     #FCD34D;                           /* warm yellow — ≈ 10:1 on dark bg ✓ */
  --color-status-warning-bg:     rgba(252, 211, 77, 0.10);
  --color-status-error-fg:       #F87171;                           /* soft red — ≈ 7.0:1 on dark bg ✓ */
  --color-status-error-bg:       rgba(248, 113, 113, 0.10);
  --color-status-info-fg:        #93C5FD;                           /* soft blue — ≈ 8.0:1 on dark bg ✓ */
  --color-status-info-bg:        rgba(147, 197, 253, 0.10);
  --color-status-instock-fg:     var(--primitive-cyan-400);         /* #22D3EE — 9.96:1 on card bg ✓ */
  --color-status-instock-dot:    var(--primitive-cyan-400);         /* aria-hidden */
  --color-status-outofstock-fg:  #F87171;                           /* ≈ 7.0:1 on dark bg ✓ */

  /* ── Typography ──────────────────────────────────── */
  --font-display:                var(--primitive-font-rajdhani);    /* Rajdhani */
  --font-body:                   var(--primitive-font-inter);       /* Inter */

  --size-heading-xl:             var(--primitive-text-5xl);         /* 48px — hero h1 */
  --size-heading-lg:             var(--primitive-text-4xl);         /* 36px — page title */
  /* CORRECTION: Stitch product h1 = 20px; spec requires 26px for Gaming ProductPage */
  --size-heading-md:             1.625rem;                          /* 26px — section heading / product name */
  --size-heading-sm:             var(--primitive-text-xl);          /* 20px — component heading, CTA text */
  --size-body-lg:                var(--primitive-text-lg);          /* 18px */
  --size-body-base:              var(--primitive-text-base);        /* 16px */
  --size-body-sm:                var(--primitive-text-sm);          /* 14px */
  --size-caption:                var(--primitive-text-xs);          /* 12px */
  --size-price:                  var(--primitive-text-2xl);         /* 24px */

  --leading-heading:             var(--primitive-leading-tight);    /* 1.25 */
  --leading-body:                var(--primitive-leading-normal);   /* 1.5 */
  --tracking-heading:            var(--primitive-tracking-wide);    /* 0.025em — Rajdhani spaced caps */
  --tracking-body:               var(--primitive-tracking-normal);  /* 0 */
  --weight-heading:              var(--primitive-weight-bold);      /* 700 — Rajdhani bold */
  --weight-body:                 var(--primitive-weight-regular);   /* 400 */

  /* ── Layout ──────────────────────────────────────── */
  --layout-page-max-width:       1280px;
  --layout-gutter-mobile:        var(--primitive-space-4);          /* 16px */
  --layout-gutter-tablet:        var(--primitive-space-6);          /* 24px */
  --layout-gutter-desktop:       var(--primitive-space-12);         /* 48px */
  --layout-section-spacing-mobile:  var(--primitive-space-10);      /* 40px */
  --layout-section-spacing-tablet:  var(--primitive-space-14);      /* 56px */
  --layout-section-spacing-desktop: var(--primitive-space-14);      /* 56px */
  --layout-grid-gap:             var(--primitive-space-5);          /* 20px */
  --layout-component-gap:        var(--primitive-space-4);          /* 16px */

  /* ── Effects ─────────────────────────────────────── */
  --radius-card:                 var(--primitive-radius-md);        /* 6px */
  --radius-button:               var(--primitive-radius-md);        /* 6px */
  --radius-badge:                var(--primitive-radius-sm);        /* 3px */
  --radius-input:                var(--primitive-radius-md);        /* 6px */

  --shadow-card:
    0 2px 8px 0 rgba(139, 92, 246, 0.08);
  --shadow-card-hover:
    0 4px 16px 0 rgba(139, 92, 246, 0.25),
    0 0 24px 0 rgba(139, 92, 246, 0.12);
  --shadow-dialog:
    0 20px 60px 0 rgba(0, 0, 0, 0.60),
    0 0 40px 0 rgba(139, 92, 246, 0.15);

  --motion-duration-base:        var(--primitive-duration-base);    /* 200ms */
  --motion-duration-fast:        var(--primitive-duration-fast);    /* 100ms */
  --motion-duration-slow:        var(--primitive-duration-slow);    /* 300ms */
  --motion-easing:               var(--primitive-ease-in-out);
  --motion-easing-out:           var(--primitive-ease-out);

  /* ── Z-Index (inherited from :root/professional) ── */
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
| `--color-text-primary` (#F0F0FF) on `--color-bg-page` (#0A0A0F) | 17.5:1 | 4.5:1 | ✓ Pass |
| `--color-text-secondary` (#B0B0CC) on `--color-bg-page` (#0A0A0F) | ≈ 9.0:1 | 4.5:1 | ✓ Pass |
| `--color-action-primary-fg` (#F0F0FF) on CTA gradient start (#8B5CF6) | 3.76:1 | 3:1 (large text) | ✓ Pass at 20px Rajdhani 700 |
| `--color-action-primary-fg` (#F0F0FF) on CTA gradient start (#8B5CF6) | 3.76:1 | 4.5:1 (normal) | ✗ Fail at <18.67px bold |
| CTA hover (#F0F0FF) on (#7C3AED) | 5.05:1 | 4.5:1 | ✓ Pass |
| `--color-status-instock-fg` (#22D3EE) on `--color-bg-card` (#16161E) | 9.96:1 | 4.5:1 | ✓ Pass |
| `--color-status-success-fg` (#22D3EE) on card bg (#16161E) | 9.96:1 | 4.5:1 | ✓ Pass |
| `--color-status-error-fg` (#F87171) on page bg (#0A0A0F) | ≈ 7.0:1 | 4.5:1 | ✓ Pass |

### CTA button text size requirement

Gaming primary CTA button text (#F0F0FF on #8B5CF6 gradient start = 3.76:1) only meets WCAG AA at the **large text** threshold (3:1). This requires the CTA button text to be **20px Rajdhani 700 minimum**. Rajdhani 700 at 20px qualifies as large text (≥18.67px bold). Do not use smaller text on the primary CTA button in Gaming.

The hover state (#F0F0FF on #7C3AED = 5.05:1) passes 4.5:1 for all text sizes.

### Heading text transform

Rajdhani headings in Gaming use `text-transform: uppercase` for the display/heading treatment. This is tracked in `--tracking-heading: 0.025em` (wider). Text-transform uppercase does not change the WCAG large-text calculation — the rendered pixel size is what determines the threshold.

### Glow effects

Gaming uses controlled glow effects (box-shadow with rgba purple) on card hover and CTA. These are purely decorative — do not rely on glow alone to convey state. All interactive states must also change opacity, border, or text color.

### Search input behavior

Gaming desktop uses icon-only search (SearchOverlay), not an inline visible search field. The Stitch HTML showing a visible dark search field is overridden by the normative responsive spec (correction I9). The `SearchInput` component is not rendered on Gaming desktop — only an `IconButton` that opens `SearchOverlay`.

### Deviations from Stitch output

| Item | Stitch value | Specified token value | Reason |
|------|-------------|----------------------|--------|
| Product name `h1` size (ProductPage) | 20px | 26px (`--size-heading-md`) | Stitch inconsistency I1 |
| Spec badge background | `#1D1635` | `#16161E` (`--color-bg-card`) | Stitch inconsistency I10 |
| ThemeSwitcher ARIA | `role="menu"` | `role="listbox"` / `role="option"` | Stitch inconsistency I3 |