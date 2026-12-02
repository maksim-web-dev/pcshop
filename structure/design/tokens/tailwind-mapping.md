# PCShop — TailwindCSS Mapping

**Version:** 1.0 (2026-12-02)
**Status:** Documentation only — no configuration files are created here

This document maps semantic tokens to TailwindCSS utility classes as a reference for component development.
No `tailwind.config.ts` or CSS files are created by this document.

---

## TailwindCSS Version

**Status: Unresolved — pending confirmation at Frontend Foundation setup.**

The project specification (`plan_frontend.md`, `project.md`) references `tailwind.config.ts` but does not explicitly state whether TailwindCSS v3 or v4 will be used.

| Signal | Implication |
|--------|-------------|
| `tailwind.config.ts` referenced in `project.md` §file structure | Consistent with v3 (v4 uses CSS-first config, no `tailwind.config.ts`) |
| `plan_frontend.md` references `tailwind.config.ts` | Same implication |
| No CSS `@import "tailwindcss"` or `@theme` syntax referenced | v4 not indicated |

**Working assumption: TailwindCSS v3** based on `tailwind.config.ts` references. **Confirm before Frontend Foundation setup.**

The mappings below use **TailwindCSS v3** conventions. If v4 is selected, the CSS custom property extension approach is different — tokens are configured via `@theme` blocks in CSS rather than `tailwind.config.ts`.

Do not mix v3 and v4 configuration conventions.

---

## Architecture: CSS Custom Properties + Tailwind

Tokens are defined as CSS custom properties (`--color-bg-page`, etc.) in theme CSS blocks.
TailwindCSS v3 `tailwind.config.ts` maps utility class names to these custom properties.

**Configuration pattern (v3):**
```ts
// tailwind.config.ts (illustrative — not creating this file)
import type { Config } from 'tailwindcss'

export default {
  content: ['./src/**/*.{tsx,ts,html}'],
  theme: {
    extend: {
      colors: {
        'bg-page':          'var(--color-bg-page)',
        'bg-card':          'var(--color-bg-card)',
        'text-primary':     'var(--color-text-primary)',
        'text-secondary':   'var(--color-text-secondary)',
        'text-muted':       'var(--color-text-muted)',
        'text-inverse':     'var(--color-text-inverse)',
        'text-link':        'var(--color-text-link)',
        'action-primary':   'var(--color-action-primary-bg)',
        'action-fg':        'var(--color-action-primary-fg)',
        'border-default':   'var(--color-border-default)',
        'border-active':    'var(--color-border-active)',
        'focus-ring':       'var(--color-focus-ring)',
        // ... etc
      },
      fontFamily: {
        display: ['var(--font-display)'],
        body:    ['var(--font-body)'],
      },
      fontSize: {
        'heading-xl': ['var(--size-heading-xl)', { lineHeight: 'var(--leading-heading)' }],
        'heading-lg': ['var(--size-heading-lg)', { lineHeight: 'var(--leading-heading)' }],
        'heading-md': ['var(--size-heading-md)', { lineHeight: 'var(--leading-heading)' }],
        'heading-sm': ['var(--size-heading-sm)', { lineHeight: 'var(--leading-heading)' }],
        'body-lg':    ['var(--size-body-lg)', { lineHeight: 'var(--leading-body)' }],
        'body-base':  ['var(--size-body-base)', { lineHeight: 'var(--leading-body)' }],
        'body-sm':    ['var(--size-body-sm)', { lineHeight: 'var(--leading-body)' }],
        'caption':    ['var(--size-caption)', { lineHeight: 'var(--leading-body)' }],
        'price':      ['var(--size-price)', { lineHeight: 'var(--leading-heading)' }],
      },
      spacing: {
        'section': 'var(--layout-section-spacing-desktop)',
        'gutter':  'var(--layout-gutter-desktop)',
        'grid-gap': 'var(--layout-grid-gap)',
      },
      borderRadius: {
        card:   'var(--radius-card)',
        button: 'var(--radius-button)',
        badge:  'var(--radius-badge)',
        input:  'var(--radius-input)',
      },
      boxShadow: {
        card:       'var(--shadow-card)',
        'card-hover': 'var(--shadow-card-hover)',
        dialog:     'var(--shadow-dialog)',
      },
      transitionDuration: {
        base: 'var(--motion-duration-base)',
        fast: 'var(--motion-duration-fast)',
        slow: 'var(--motion-duration-slow)',
      },
    },
  },
  plugins: [],
} satisfies Config
```

---

## Utility Class Mappings

### Background

| Token | Tailwind class | Usage example |
|-------|---------------|---------------|
| `--color-bg-page` | `bg-bg-page` | `<main className="bg-bg-page">` |
| `--color-bg-card` | `bg-bg-card` | `<div className="bg-bg-card rounded-card">` |
| `--color-bg-elevated` | `bg-bg-elevated` | `<dialog className="bg-bg-elevated">` |
| `--color-bg-secondary` | `bg-bg-secondary` | `<aside className="bg-bg-secondary">` |
| `--color-bg-input` | `bg-bg-input` | `<input className="bg-bg-input">` |
| `--color-action-primary-bg` | `bg-action-primary` | `<button className="bg-action-primary">` |

### Text color

| Token | Tailwind class | Usage example |
|-------|---------------|---------------|
| `--color-text-primary` | `text-text-primary` | `<p className="text-text-primary">` |
| `--color-text-secondary` | `text-text-secondary` | `<span className="text-text-secondary">` |
| `--color-text-muted` | `text-text-muted` | `<span aria-hidden className="text-text-muted">` |
| `--color-text-inverse` | `text-text-inverse` | `<button className="bg-action-primary text-action-fg">` |
| `--color-text-link` | `text-text-link` | `<a className="text-text-link hover:underline">` |
| `--color-action-primary-fg` | `text-action-fg` | Explicitly mapped — same value as `text-text-inverse` on primary bg |

### Border

| Token | Tailwind class | Usage example |
|-------|---------------|---------------|
| `--color-border-default` | `border-border-default` | `<div className="border border-border-default">` |
| `--color-border-active` | `border-border-active` | `<input className="focus:border-border-active">` |

### Font family

| Token | Tailwind class | Usage example |
|-------|---------------|---------------|
| `--font-display` | `font-display` | `<h1 className="font-display text-heading-xl">` |
| `--font-body` | `font-body` | `<p className="font-body text-body-base">` |

### Font size

| Token | Tailwind class | Usage example |
|-------|---------------|---------------|
| `--size-heading-xl` | `text-heading-xl` | `<h1 className="font-display text-heading-xl font-bold">` |
| `--size-heading-lg` | `text-heading-lg` | `<h2 className="font-display text-heading-lg">` |
| `--size-heading-md` | `text-heading-md` | `<h3 className="font-display text-heading-md">` |
| `--size-body-base` | `text-body-base` | `<p className="font-body text-body-base">` |
| `--size-body-sm` | `text-body-sm` | `<span className="font-body text-body-sm">` |
| `--size-price` | `text-price` | `<span className="font-body text-price font-bold">` |

### Spacing

| Token | Tailwind class | Usage example |
|-------|---------------|---------------|
| `--layout-grid-gap` | `gap-grid-gap` | `<ul className="grid grid-cols-3 gap-grid-gap">` |
| `--layout-section-spacing-*` | Responsive: `py-section` | `<section className="py-section">` (desktop) |
| `--layout-gutter-*` | Responsive: `px-gutter` | `<div className="px-gutter">` |

### Border radius

| Token | Tailwind class | Usage example |
|-------|---------------|---------------|
| `--radius-card` | `rounded-card` | `<div className="bg-bg-card rounded-card">` |
| `--radius-button` | `rounded-button` | `<button className="rounded-button">` |
| `--radius-badge` | `rounded-badge` | `<span className="rounded-badge">` |
| `--radius-input` | `rounded-input` | `<input className="rounded-input">` |

### Box shadow

| Token | Tailwind class | Usage example |
|-------|---------------|---------------|
| `--shadow-card` | `shadow-card` | `<div className="shadow-card">` |
| `--shadow-card-hover` | `shadow-card-hover` | `<div className="hover:shadow-card-hover">` |
| `--shadow-dialog` | `shadow-dialog` | `<dialog className="shadow-dialog">` |

### Focus ring

Tailwind v3 has built-in `ring-*` utilities. Focus rings use the token value via config:

```tsx
// In component
<button className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2">
```

Where `ring-focus-ring` maps to `--color-focus-ring` via `theme.extend.colors.focus-ring`.

### Motion duration

| Token | Tailwind class | Usage example |
|-------|---------------|---------------|
| `--motion-duration-base` | `duration-base` | `<button className="transition-colors duration-base">` |
| `--motion-duration-fast` | `duration-fast` | `<span className="transition-opacity duration-fast">` |

---

## Responsive Utilities

Responsive layout values (gutters, section spacing, font sizes) are implemented via Tailwind breakpoint prefixes, not token switches:

```tsx
// Page gutter: 16px mobile → 24px tablet → 32px/80px desktop
<div className="px-4 md:px-6 lg:px-8">  // Professional / Gaming
<div className="px-4 md:px-8 lg:px-20"> // Premium

// Section spacing
<section className="py-10 md:py-12">    // Professional / Gaming
<section className="py-12 md:py-16">    // Premium

// Heading scale
<h1 className="text-4xl md:text-5xl">   // All themes desktop hero
```

The token values define the target size; Tailwind utilities implement the breakpoint transitions.

---

## Conventions for Component Developers

1. **Never use raw color values** (`text-[#1A1A1A]`, `bg-[#FAFAF8]`) — always use token-mapped classes
2. **Never use Tailwind default color palette** (`text-gray-900`, `bg-blue-500`) — always use semantic classes
3. **Use `font-display` and `font-body`** — not `font-serif` or `font-sans`
4. **Use `text-heading-*`** for all heading sizes — not `text-2xl`, `text-4xl` raw sizes
5. **Use `rounded-card`, `rounded-button`** — not `rounded-lg`, `rounded-md` raw radius utilities
6. **Use `shadow-card`** — not `shadow-sm`, `shadow-md` raw shadow utilities
7. **Focus rings** always use `focus-visible:` prefix — not `focus:` (avoid false focus rings on mouse click)

---

## Anti-patterns

```tsx
// ✗ Raw color
<h1 className="text-gray-900 font-serif">

// ✓ Semantic token
<h1 className="text-text-primary font-display text-heading-lg">

// ✗ Raw Tailwind spacing for section
<section className="py-16">

// ✓ Semantic token
<section className="py-section">

// ✗ Gaming-specific JSX conditional for color
<button className={theme === 'gaming' ? 'bg-purple-500' : 'bg-gray-900'}>

// ✓ CSS token (no JSX conditional needed)
<button className="bg-action-primary">
```