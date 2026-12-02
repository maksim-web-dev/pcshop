# PCShop Design Token Documentation

**Version:** 1.1 (2026-12-02)
**Status:** Specification — tokens are draft values pending final pre-implementation design approval (Step 12)
**Phase:** Design Step 9 (token corrections applied 2026-12-02 by programmatic validation)

---

## Overview

This directory contains the complete token documentation for the PCShop multi-theme design system.
Tokens are defined in three layers:

| Layer | File | Description |
|-------|------|-------------|
| Primitive | `primitives.md` | Raw values (colors, font sizes, spacing steps) |
| Semantic | `semantic-tokens.md` | Role-based aliases consumed by all components |
| Component | `component-tokens.md` | Sparingly-used overrides where semantic tokens are insufficient |
| Theme — Premium | `premium.md` | Semantic token values for the Premium Minimalism theme |
| Theme — Gaming | `gaming.md` | Semantic token values for the Gaming & Technology theme |
| Theme — Professional | `professional.md` | Semantic token values for the Modern Technology Store theme |
| Contrast validation | `contrast-validation.md` | WCAG contrast calculations and corrections (v2.0 — programmatic values) |
| Tailwind mapping | `tailwind-mapping.md` | Documentation-only mapping of tokens to TailwindCSS utilities |
| Validation script | `validation/validate_contrast.py` | Deterministic WCAG contrast validator (Python stdlib) |
| Validation input | `validation/pairs.json` | Machine-readable foreground/background pairs |
| Validation output | `validation/results.txt` | Last script run: 43 PASS, 0 FAIL, 13 ADVISORY_FAIL |

---

## Token Naming Convention

All tokens follow the pattern: `--{category}-{role}-{modifier?}`

- `{category}`: surface, color, text, action, border, focus, status, font, size, space, radius, shadow, motion, z
- `{role}`: semantic role (e.g., `primary`, `secondary`, `muted`, `page`, `card`)
- `{modifier}`: optional state or variant (e.g., `hover`, `active`, `disabled`, `inverse`)

**Examples:**
```css
--color-bg-page           /* category: color, role: bg-page */
--color-text-primary      /* category: color, role: text-primary */
--color-action-primary    /* category: color, role: action-primary */
--color-action-primary-hover
--color-status-success-fg
--font-display            /* display (heading) font family */
--font-body               /* body font family */
--size-heading-xl         /* heading scale */
--space-section           /* section vertical spacing */
--radius-card
--shadow-card
--motion-duration-base
```

**Rules:**
- Always kebab-case
- Role-based, never visual (`--color-bg-primary` not `--color-warm-white`)
- No hardcoded values in component files — always reference a semantic token
- Primitive tokens are prefixed `--primitive-` and are never used directly in components

---

## Architecture

```
Primitive token (raw value)
  └── Semantic token (role alias) ← [data-theme="premium"] overrides this
        └── Component uses semantic token

[data-theme="premium"]    { --color-bg-page: var(--primitive-warm-white); }
[data-theme="gaming"]     { --color-bg-page: var(--primitive-dark-void); }
[data-theme="professional"] { --color-bg-page: var(--primitive-neutral-50); }
```

Each theme overrides the semantic token set. Components reference only semantic tokens — they never depend on theme-specific primitive values.

---

## Canonical Semantic Token Inventory

The authoritative list of required semantic tokens is defined in `semantic-tokens.md`.

Every required semantic token **must** resolve in all three themes. If a theme does not explicitly override a token, it inherits the `:root` default (Professional baseline). Explicit inheritance is permitted when documented in the theme file.

---

## Implementation Notes

- These are **documentation-only** specification files
- Do not create `frontend/src/themes/*.css` files yet
- Do not modify `tailwind.config.ts` yet
- CSS implementation belongs to the Frontend Foundation phase (after final design approval and AI development environment setup)
- TailwindCSS major version is specified as v3 in `plan_frontend.md`; see `tailwind-mapping.md` for the v3-compatible mapping

---

## Status

| Token category | Status |
|----------------|--------|
| Primitives | Defined — draft values pending approval |
| Semantic token inventory | Defined |
| Premium theme tokens | Defined — draft values pending approval |
| Gaming theme tokens | Defined — draft values pending approval |
| Professional theme tokens | Defined — draft values pending approval |
| Component tokens | Defined |
| Contrast validation | Completed with programmatic corrections (v2.0) — 43 PASS, 0 FAIL |
| Tailwind mapping | Defined (documentation only) |

**All token values are draft.** Final pre-implementation approval (Step 12) is required before values are used in CSS implementation.

---

## Relationship to Other Documents

| Document | Relationship |
|----------|-------------|
| `structure/design/design-system.md` | Architecture and rules; this directory implements the token layer |
| `structure/design/visual-requirements.md` | Visual constraints and theme identity |
| `structure/design/themes/{theme}.md` | Theme identity descriptions |
| `structure/design/stitch/{page}/{theme}/approved-design-guidance.md` | Per-page per-theme token source values |
| `structure/design/pages/*.md` | Functional requirements driving token needs |
| `structure/design/responsive-design.md` | Responsive breakpoints and behavior |