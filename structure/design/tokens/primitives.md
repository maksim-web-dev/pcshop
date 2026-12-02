# PCShop — Primitive Tokens

**Version:** 1.0 (2026-12-02)
**Status:** Draft — values based on approved design baselines; pending final pre-implementation approval

Primitive tokens are raw values. They are **not consumed directly by components**.
Components reference semantic tokens, which reference primitives.

Naming: `--primitive-{scale-name}` or `--primitive-{category}-{name}`

---

## 1. Color Primitives

### Neutral scale

```css
--primitive-white:          #FFFFFF;
--primitive-neutral-50:     #F9FAFB;
--primitive-neutral-100:    #F3F4F6;
--primitive-neutral-200:    #E5E7EB;
--primitive-neutral-300:    #D1D5DB;
--primitive-neutral-400:    #9CA3AF;
--primitive-neutral-500:    #6B7280;
--primitive-neutral-600:    #4B5563;
--primitive-neutral-700:    #374151;
--primitive-neutral-800:    #1F2937;
--primitive-neutral-900:    #111827;
--primitive-black:          #000000;
```

### Warm neutral scale (Premium theme)

```css
--primitive-warm-white:     #FAFAF8;
--primitive-warm-50:        #F4F3F0;
--primitive-warm-100:       #EAE8E2;
--primitive-warm-200:       #D5D2CA;
--primitive-warm-300:       #B8B4AA;
--primitive-warm-graphite:  #1A1A1A;
--primitive-warm-graphite-hover: #333333;
--primitive-warm-muted:     #5C5C5C;
--primitive-warm-secondary: #7A7A7A;
--primitive-warm-footer:    #F4F4F2;
```

### Blue scale (Professional theme)

```css
--primitive-blue-50:        #EFF6FF;
--primitive-blue-100:       #DBEAFE;
--primitive-blue-200:       #BFDBFE;
--primitive-blue-300:       #93C5FD;
--primitive-blue-500:       #3B82F6;
--primitive-blue-600:       #2563EB;
--primitive-blue-700:       #1D4ED8;
--primitive-blue-800:       #1E40AF;
```

### Gaming dark scale

```css
--primitive-gaming-void:    #0A0A0F;
--primitive-gaming-deep:    #0F0F1A;
--primitive-gaming-surface: #13131F;
--primitive-gaming-card:    #16161E;
--primitive-gaming-elevated:#1A1A2E;
--primitive-gaming-muted:   #1D1D2E;
--primitive-gaming-border:  #2A2A3E;
--primitive-gaming-border-active: #3A3A5C;
```

### Gaming accent scale (purple / cyan)

```css
--primitive-purple-400:     #A78BFA;
--primitive-purple-500:     #8B5CF6;
--primitive-purple-600:     #7C3AED;
--primitive-purple-700:     #6D28D9;
--primitive-purple-900:     #3B0764;
--primitive-cyan-400:       #22D3EE;
--primitive-cyan-500:       #06B6D4;
--primitive-cyan-900:       #0C4A6E;
```

### Status colors

```css
--primitive-green-50:       #F0FDF4;
--primitive-green-100:      #DCFCE7;
--primitive-green-600:      #16A34A;
--primitive-green-700:      #15803D;
--primitive-green-800:      #166534;
--primitive-yellow-50:      #FEFCE8;
--primitive-yellow-100:     #FEF9C3;
--primitive-yellow-600:     #CA8A04;
--primitive-yellow-700:     #A16207;
--primitive-yellow-800:     #854D0E;
--primitive-red-50:         #FEF2F2;
--primitive-red-100:        #FEE2E2;
--primitive-red-500:        #EF4444;
--primitive-red-600:        #DC2626;
--primitive-red-700:        #B91C1C;
--primitive-sky-50:         #F0F9FF;
--primitive-sky-100:        #E0F2FE;
--primitive-sky-600:        #0284C7;
--primitive-sky-700:        #0369A1;
```

---

## 2. Typography Primitives

### Font families

```css
--primitive-font-playfair:  'Playfair Display', Georgia, 'Times New Roman', serif;
--primitive-font-dm-sans:   'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
--primitive-font-rajdhani:  'Rajdhani', 'Impact', 'Arial Narrow', sans-serif;
--primitive-font-inter:     'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
```

### Font weights

```css
--primitive-weight-regular: 400;
--primitive-weight-medium:  500;
--primitive-weight-semibold: 600;
--primitive-weight-bold:    700;
```

### Font size scale (rem, base 16px)

```css
--primitive-text-xs:    0.75rem;    /* 12px */
--primitive-text-sm:    0.875rem;   /* 14px */
--primitive-text-base:  1rem;       /* 16px */
--primitive-text-lg:    1.125rem;   /* 18px */
--primitive-text-xl:    1.25rem;    /* 20px */
--primitive-text-2xl:   1.5rem;     /* 24px */
--primitive-text-3xl:   1.875rem;   /* 30px */
--primitive-text-4xl:   2.25rem;    /* 36px */
--primitive-text-5xl:   3rem;       /* 48px */
--primitive-text-6xl:   3.75rem;    /* 60px */
--primitive-text-7xl:   4.5rem;     /* 72px */
--primitive-text-8xl:   6rem;       /* 96px */
--primitive-text-9xl:   7.5rem;     /* 120px */
```

### Line heights

```css
--primitive-leading-none:   1;
--primitive-leading-tight:  1.25;
--primitive-leading-snug:   1.375;
--primitive-leading-normal: 1.5;
--primitive-leading-relaxed: 1.625;
--primitive-leading-loose:  2;
```

### Letter spacing

```css
--primitive-tracking-tighter: -0.05em;
--primitive-tracking-tight:   -0.025em;
--primitive-tracking-normal:  0em;
--primitive-tracking-wide:    0.025em;
--primitive-tracking-wider:   0.05em;
--primitive-tracking-widest:  0.1em;
```

---

## 3. Spacing Primitives

4px base grid.

```css
--primitive-space-0:    0;
--primitive-space-1:    0.25rem;   /*  4px */
--primitive-space-2:    0.5rem;    /*  8px */
--primitive-space-3:    0.75rem;   /* 12px */
--primitive-space-4:    1rem;      /* 16px */
--primitive-space-5:    1.25rem;   /* 20px */
--primitive-space-6:    1.5rem;    /* 24px */
--primitive-space-8:    2rem;      /* 32px */
--primitive-space-10:   2.5rem;    /* 40px */
--primitive-space-12:   3rem;      /* 48px */
--primitive-space-14:   3.5rem;    /* 56px */
--primitive-space-16:   4rem;      /* 64px */
--primitive-space-20:   5rem;      /* 80px */
--primitive-space-24:   6rem;      /* 96px */
--primitive-space-32:   8rem;      /* 128px */
```

---

## 4. Border Primitives

```css
--primitive-border-0:   0;
--primitive-border-1:   1px;
--primitive-border-2:   2px;
--primitive-border-4:   4px;
```

---

## 5. Border Radius Primitives

```css
--primitive-radius-none:   0;
--primitive-radius-sm:     2px;
--primitive-radius-base:   4px;
--primitive-radius-md:     6px;
--primitive-radius-lg:     8px;
--primitive-radius-xl:     12px;
--primitive-radius-2xl:    16px;
--primitive-radius-full:   9999px;
```

---

## 6. Shadow Primitives

```css
--primitive-shadow-none: none;

--primitive-shadow-sm:
  0 1px 2px 0 rgba(0, 0, 0, 0.05);

--primitive-shadow-base:
  0 1px 3px 0 rgba(0, 0, 0, 0.10),
  0 1px 2px -1px rgba(0, 0, 0, 0.10);

--primitive-shadow-md:
  0 4px 6px -1px rgba(0, 0, 0, 0.10),
  0 2px 4px -2px rgba(0, 0, 0, 0.10);

--primitive-shadow-lg:
  0 10px 15px -3px rgba(0, 0, 0, 0.10),
  0 4px 6px -4px rgba(0, 0, 0, 0.10);

--primitive-shadow-xl:
  0 20px 25px -5px rgba(0, 0, 0, 0.10),
  0 8px 10px -6px rgba(0, 0, 0, 0.10);

/* Gaming glow effects */
--primitive-glow-purple-sm:
  0 0 8px rgba(139, 92, 246, 0.35);

--primitive-glow-purple-base:
  0 0 16px rgba(139, 92, 246, 0.40),
  0 0 32px rgba(139, 92, 246, 0.20);

--primitive-glow-cyan-sm:
  0 0 8px rgba(34, 211, 238, 0.30);
```

---

## 7. Motion Primitives

```css
--primitive-duration-instant:  0ms;
--primitive-duration-fast:     100ms;
--primitive-duration-base:     200ms;
--primitive-duration-slow:     300ms;
--primitive-duration-slower:   500ms;

--primitive-ease-linear:       linear;
--primitive-ease-in:           cubic-bezier(0.4, 0, 1, 1);
--primitive-ease-out:          cubic-bezier(0, 0, 0.2, 1);
--primitive-ease-in-out:       cubic-bezier(0.4, 0, 0.2, 1);
```

---

## 8. Opacity Primitives

```css
--primitive-opacity-0:    0;
--primitive-opacity-5:    0.05;
--primitive-opacity-10:   0.10;
--primitive-opacity-20:   0.20;
--primitive-opacity-50:   0.50;
--primitive-opacity-75:   0.75;
--primitive-opacity-90:   0.90;
--primitive-opacity-100:  1;
```

---

## 9. Z-Index Primitives

```css
--primitive-z-below:     -1;
--primitive-z-base:       0;
--primitive-z-raised:    10;
--primitive-z-dropdown:  100;
--primitive-z-sticky:    200;
--primitive-z-overlay:   300;
--primitive-z-modal:     400;
--primitive-z-toast:     500;
```

---

## Notes

- All length values use `rem` (base 16px) or `px` for fixed pixel values
- Font size scale does not create every step — only sizes with actual usage in the design system
- Shadow values use `rgba` for opacity control; Gaming glow shadows are Gaming-primitive only
- Motion primitives include `0ms` for `prefers-reduced-motion` override
- Z-index scale is a simple numeric progression; actual CSS uses semantic tokens (see `semantic-tokens.md`)