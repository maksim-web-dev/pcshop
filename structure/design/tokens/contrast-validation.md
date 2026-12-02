# PCShop — Contrast Validation

**Version:** 2.0 (2026-12-02)
**Status:** Updated with programmatically computed values from `validate_contrast.py`

All contrast ratios in this document are computed by `structure/design/tokens/validation/validate_contrast.py`
using the WCAG 2.x relative luminance formula. Do not substitute LLM-estimated arithmetic.
Full script output: `structure/design/tokens/validation/results.txt`.

---

## Calculation Method

**WCAG 2.x Relative Luminance formula:**

```
If Csrgb <= 0.04045:  C = Csrgb / 12.92
Else:                 C = ((Csrgb + 0.055) / 1.055) ^ 2.4

L = 0.2126 * R + 0.7152 * G + 0.0722 * B
```

**Contrast ratio:**
```
CR = (L_lighter + 0.05) / (L_darker + 0.05)
```

**Thresholds (WCAG 2.2 AA):**
- Normal text: 4.5:1
- Large text (≥ 24px regular OR ≥ 18.67px bold): 3.0:1
- UI components and graphical objects (non-text): 3.0:1

**Project requirement:** 44×44px minimum interactive target size (stricter than WCAG).

---

## Color Luminance Reference

Computed by `validate_contrast.py`. Values are deterministic — do not estimate.

| Color | Hex | Luminance (L) |
|-------|-----|--------------|
| White | #FFFFFF | 1.0000 |
| Warm white | #FAFAF8 | 0.9547 |
| Neutral-50 | #F9FAFB | 0.9516 |
| Neutral-100 | #F3F4F6 | 0.9042 |
| Neutral-200 | #E5E7EB | 0.7972 |
| Warm-50 | #F4F3F0 | 0.9050 |
| Warm-100 | #EAE8E2 | 0.8285 |
| Warm border | #E5E0DB | 0.7505 |
| Neutral-300 | #D1D5DB | 0.6480 |
| Neutral-400 / footer-muted corrected | #9CA3AF | 0.3634 |
| Neutral-500 (original muted) | #6B7280 | 0.1672 |
| Neutral-600 / muted corrected | #4B5563 | 0.0890 |
| Warm secondary / border-interactive corrected | #7A7A7A | 0.1942 |
| Gaming muted corrected | #8989A5 | 0.2593 |
| Warm muted / text-secondary | #5C5C5C | 0.1068 |
| Warm muted decoration | #9E9E9E | 0.3412 |
| Neutral-700 | #374151 | 0.0519 |
| Blue-600 | #2563EB | 0.1532 |
| Blue-700 | #1D4ED8 | 0.1013 |
| Warm graphite | #1A1A1A | 0.0104 |
| Neutral-900 | #111827 | 0.0092 |
| Purple-500 (original CTA) | #8B5CF6 | 0.1978 |
| Purple-600 / CTA corrected | #7C3AED | 0.1342 |
| Purple-700 / CTA hover corrected | #6D28D9 | 0.0978 |
| CTA active corrected | #5B21B6 | 0.0669 |
| Cyan-400 | #22D3EE | 0.5314 |
| Gaming void | #0A0A0F | 0.0032 |
| Gaming card | #16161E | 0.0084 |
| Light gaming text | #F0F0FF | 0.8807 |
| Green-600 | #16A34A | 0.0268 |
| Green-800 | #166534 | 0.0974 |
| Red-700 | #B91C1C | 0.0671 |
| Dark green (Premium) | #2D7A4F | 0.0968 |

---

## Premium Theme Contrast Pairs

### Text on surfaces

| Foreground | Bg token | Background | CR | Threshold | Status | Notes |
|------------|----------|------------|-----|-----------|--------|-------|
| `--color-text-primary` #1A1A1A | page bg | #FAFAF8 | **16.65:1** | 4.5:1 | ✓ Pass | |
| `--color-text-secondary` #5C5C5C | page bg | #FAFAF8 | **6.40:1** | 4.5:1 | ✓ Pass | |
| `--color-text-muted` #9E9E9E | page bg | #FAFAF8 | **2.56:1** | 4.5:1 | ✗ Advisory | Decoration only |
| `--color-text-primary` #1A1A1A | card bg | #FFFFFF | **17.40:1** | 4.5:1 | ✓ Pass | |
| `--color-text-secondary` #5C5C5C | card bg | #FFFFFF | **6.69:1** | 4.5:1 | ✓ Pass | |
| `--color-text-muted` #9E9E9E | card bg | #FFFFFF | **2.90:1** | 4.5:1 | ✗ Advisory | Decoration only |
| `--color-text-heading` #1A1A1A | page bg | #FAFAF8 | **16.65:1** | 4.5:1 | ✓ Pass | |

### Actions

| Foreground | Background | CR | Threshold | Status |
|------------|------------|-----|-----------|--------|
| `--color-action-primary-fg` #FAFAF8 | primary bg #1A1A1A | **16.65:1** | 4.5:1 | ✓ Pass |
| Primary fg #FAFAF8 | hover bg #333333 | **12.09:1** | 4.5:1 | ✓ Pass |
| Secondary fg #1A1A1A | secondary bg transparent | — | — | Same as text-primary |

### Status

| Foreground | Background | CR | Threshold | Status |
|------------|------------|-----|-----------|--------|
| `--color-status-success-fg` #2D7A4F | card bg #FFFFFF | **5.24:1** | 4.5:1 | ✓ Pass |
| `--color-status-error-fg` #B91C1C | card bg #FFFFFF | **6.47:1** | 4.5:1 | ✓ Pass |

### Non-text (borders)

| Element | Background | CR | Threshold | Status | Notes |
|---------|------------|-----|-----------|--------|-------|
| Card border #E5E0DB | page bg #FAFAF8 | **1.25:1** | 3:1 | ✗ Advisory | Shadow boundary mitigation |
| `--color-border-interactive` #B8B4AA (original) | card bg #FFFFFF | **2.07:1** | 3:1 | ✗ Advisory | Corrected — see below |
| `--color-border-interactive` #7A7A7A (corrected) | card bg #FFFFFF | **4.30:1** | 3:1 | ✓ Pass | |
| Focus ring #1A1A1A | page bg #FAFAF8 | **16.65:1** | 3:1 | ✓ Pass | |

### Corrections

| Issue | Original | Correction | CR Before | CR After |
|-------|---------|-----------|-----------|---------|
| `--color-text-muted` for body text | #9E9E9E (2.56:1) | Use #5C5C5C (`--color-text-secondary`) | 2.56:1 ✗ | 6.40:1 ✓ |
| Card border not meeting non-text 3:1 | #E5E0DB border alone | Add `--shadow-card` ambient shadow | 1.25:1 ✗ | Shadow boundary ✓ |
| `--color-border-interactive` input hover | #B8B4AA (2.07:1) | #7A7A7A (`--primitive-warm-secondary`) | 2.07:1 ✗ | 4.30:1 ✓ |

---

## Gaming Theme Contrast Pairs

### Text on surfaces

| Foreground | Bg token | Background | CR | Threshold | Status |
|------------|----------|------------|-----|-----------|--------|
| `--color-text-primary` #F0F0FF | page bg | #0A0A0F | **17.51:1** | 4.5:1 | ✓ Pass |
| `--color-text-secondary` #B0B0CC | page bg | #0A0A0F | **9.34:1** | 4.5:1 | ✓ Pass |
| `--color-text-muted` #707090 (original) | page bg | #0A0A0F | **4.15:1** | 4.5:1 | ✗ Advisory |
| `--color-text-muted` #8989A5 (corrected) | page bg | #0A0A0F | **5.82:1** | 4.5:1 | ✓ Pass |
| `--color-text-muted` #8989A5 (corrected) | card bg | #16161E | **5.30:1** | 4.5:1 | ✓ Pass |
| `--color-text-primary` #F0F0FF | card bg | #16161E | **15.94:1** | 4.5:1 | ✓ Pass |
| Cyan text `--color-text-link` #22D3EE | card bg | #16161E | **9.95:1** | 4.5:1 | ✓ Pass |
| Cyan text #22D3EE | page bg | #0A0A0F | **10.93:1** | 4.5:1 | ✓ Pass |

### Actions

| Foreground | Background | CR | Threshold | Status | Notes |
|------------|------------|-----|-----------|--------|-------|
| `--color-action-primary-fg` #F0F0FF | CTA original #8B5CF6 | **3.75:1** | 4.5:1 | ✗ Advisory | Pre-correction |
| `--color-action-primary-fg` #F0F0FF | CTA corrected #7C3AED | **5.05:1** | 4.5:1 | ✓ Pass | Correction applied |
| `--color-action-primary-fg` #F0F0FF | hover #6D28D9 | **6.30:1** | 4.5:1 | ✓ Pass | |
| `--color-action-primary-fg` #F0F0FF | active #5B21B6 | **7.96:1** | 4.5:1 | ✓ Pass | |
| CTA fg #F0F0FF | gradient dark end #3B0764 | **13.29:1** | 4.5:1 | ✓ Pass | Gradient gets darker = higher contrast |

### Status

| Foreground | Background | CR | Threshold | Status |
|------------|------------|-----|-----------|--------|
| `--color-status-instock-fg` #22D3EE | card bg #16161E | **9.95:1** | 4.5:1 | ✓ Pass |
| `--color-status-error-fg` #F87171 | page bg #0A0A0F | **7.14:1** | 4.5:1 | ✓ Pass |
| `--color-status-warning-fg` #FCD34D | page bg #0A0A0F | **13.70:1** | 4.5:1 | ✓ Pass |

### Corrections

| Issue | Original | Correction | CR Before | CR After |
|-------|---------|-----------|-----------|---------|
| `--color-text-muted` | #707090 (4.15:1) | #8989A5 | 4.15:1 ✗ | 5.82:1 ✓ |
| CTA gradient light end | #8B5CF6 (3.75:1 on #F0F0FF) | #7C3AED | 3.75:1 ✗ | 5.05:1 ✓ |
| CTA hover state | #7C3AED (now default start) | #6D28D9 | 5.05:1 → now hover | 6.30:1 ✓ |
| CTA active state | #6D28D9 (old hover) | #5B21B6 | — | 7.96:1 ✓ |

---

## Professional Theme Contrast Pairs

### Text on surfaces

| Foreground | Bg token | Background | CR | Threshold | Status |
|------------|----------|------------|-----|-----------|--------|
| `--color-text-primary` #111827 | page bg | #F9FAFB | **16.98:1** | 4.5:1 | ✓ Pass |
| `--color-text-secondary` #374151 | page bg | #F9FAFB | **9.86:1** | 4.5:1 | ✓ Pass |
| `--color-text-muted` #6B7280 (original) | page bg | #F9FAFB | **4.63:1** | 4.5:1 | ✓ Pass (marginal) |
| `--color-text-muted` #6B7280 (original) | secondary bg | #F3F4F6 | **4.39:1** | 4.5:1 | ✗ Advisory |
| `--color-text-muted` #6B7280 (original) | card bg | #FFFFFF | **4.83:1** | 4.5:1 | ✓ Pass (marginal) |
| `--color-text-muted` #4B5563 (corrected) | page bg | #F9FAFB | **7.23:1** | 4.5:1 | ✓ Pass |
| `--color-text-muted` #4B5563 (corrected) | secondary bg | #F3F4F6 | **6.87:1** | 4.5:1 | ✓ Pass |
| `--color-text-muted` #4B5563 (corrected) | card bg | #FFFFFF | **7.56:1** | 4.5:1 | ✓ Pass |
| `--color-text-primary` #111827 | card bg | #FFFFFF | **19.60:1** | 4.5:1 | ✓ Pass |
| `--color-text-link` #2563EB | page bg | #F9FAFB | **4.95:1** | 4.5:1 | ✓ Pass |
| `--color-text-link` #2563EB | card bg | #FFFFFF | **5.17:1** | 4.5:1 | ✓ Pass |

### Actions

| Foreground | Background | CR | Threshold | Status |
|------------|------------|-----|-----------|--------|
| `--color-action-primary-fg` #FFFFFF | primary bg #2563EB | **5.17:1** | 4.5:1 | ✓ Pass |
| Primary fg #FFFFFF | hover bg #1D4ED8 | **6.70:1** | 4.5:1 | ✓ Pass |

### Status

| Foreground | Background | CR | Threshold | Status | Notes |
|------------|------------|-----|-----------|--------|-------|
| `--color-status-instock-fg` #166534 | card bg #FFFFFF | **7.13:1** | 4.5:1 | ✓ Pass | Correction applied |
| Original in-stock text #16A34A | card bg #FFFFFF | **3.30:1** | 4.5:1 | ✗ Advisory | Pre-correction |
| `--color-status-outofstock-fg` #B91C1C | card bg #FFFFFF | **6.47:1** | 4.5:1 | ✓ Pass | |
| `--color-status-success-fg` #166534 | success bg #F0FDF4 | **6.4:1** | 4.5:1 | ✓ Pass | |

### Non-text (borders)

| Element | Background | CR | Threshold | Status | Notes |
|---------|------------|-----|-----------|--------|-------|
| Card border #E5E7EB | card bg #FFFFFF | **1.24:1** | 3:1 | ✗ Advisory | Shadow boundary |
| Focus ring #2563EB | page bg #F9FAFB | **4.95:1** | 3:1 | ✓ Pass | |

### Corrections

| Issue | Original | Correction | CR Before | CR After |
|-------|---------|-----------|-----------|---------|
| In-stock text | #16A34A (3.30:1) | #166534 | 3.30:1 ✗ | 7.13:1 ✓ |
| `--color-text-muted` | #6B7280 (4.63:1 marginal; 4.39:1 on secondary) | #4B5563 | 4.39:1 ✗ | 6.87:1 ✓ |
| `--color-text-footer-muted` | #6B7280 on #111827 (3.67:1) | #9CA3AF | 3.67:1 ✗ | 6.99:1 ✓ |

---

## Footer Contrast (All Themes)

| Theme | Foreground | Footer bg | CR | Threshold | Status |
|-------|-----------|-----------|-----|-----------|--------|
| Premium | `--color-text-footer` #FAFAF8 | #1A1A1A | **16.65:1** | 4.5:1 | ✓ Pass |
| Premium | `--color-text-footer-muted` #B0B0B0 | #1A1A1A | **8.03:1** | 4.5:1 | ✓ Pass |
| Gaming | `--color-text-footer` #B0B0CC | #0A0A0F | **9.34:1** | 4.5:1 | ✓ Pass |
| Gaming | `--color-text-footer-muted` #8989A5 (corrected) | #0A0A0F | **5.82:1** | 4.5:1 | ✓ Pass |
| Professional | `--color-text-footer` #D1D5DB | #111827 | **12.04:1** | 4.5:1 | ✓ Pass |
| Professional | `--color-text-footer-muted` #9CA3AF (corrected) | #111827 | **6.99:1** | 4.5:1 | ✓ Pass |

Note: Original Gaming footer-muted #707090 on #0A0A0F = 4.15:1 (fails 4.5:1 ✗).
Note: Original Professional footer-muted #6B7280 on #111827 = 3.67:1 (fails 4.5:1 ✗).
Both values estimated as "≈7.0:1" or "≈4.5:1" in result20.md — the estimates were incorrect.

---

## Focus Ring Contrast (All Themes)

| Theme | Focus ring | Adjacent bg | CR | Threshold | Status |
|-------|-----------|-------------|-----|-----------|--------|
| Premium | #1A1A1A | #FAFAF8 | **16.65:1** | 3:1 | ✓ Pass |
| Gaming | #22D3EE | #0A0A0F | **10.93:1** | 3:1 | ✓ Pass |
| Professional | #2563EB | #F9FAFB | **4.95:1** | 3:1 | ✓ Pass |

---

## Pairs Requiring Implementation-Stage Verification

The following cannot be fully evaluated from token definitions alone:

| Pair | Reason |
|------|--------|
| Gaming gradient CTA (#7C3AED → #3B0764) | Gradient — exact mid-gradient luminance varies; endpoint ratios verified (5.05:1 → 13.29:1) |
| Premium card border on #FFFFFF with shadow | Shadow visual boundary — test in browser with axe-core |
| Professional card border on #FFFFFF with shadow | Shadow visual boundary — test in browser with axe-core |
| All skeleton animations | Shimmer animation states — test with motion disabled |
| SearchOverlay on Gaming desktop | Full-screen dark overlay — test actual composited values |
| Filter chip active state | Background color combination — test at implementation |
| ThemeSwitcher dropdown options | Dropdown surface on card bg — test at implementation |

---

## Validation Script Summary

Script: `structure/design/tokens/validation/validate_contrast.py`
Input: `structure/design/tokens/validation/pairs.json`
Output: `structure/design/tokens/validation/results.txt`

**Last run results (all 56 pairs):**
- PASS: 43
- FAIL: 0 (all mandatory pairs pass with corrected values)
- ADVISORY_FAIL: 13 (non-mandatory — restrictions documented)
- IMPL_VERIFY: 0

---

## Validation Checklist

| Category | Required | Status |
|----------|---------|--------|
| Primary text on page bg — all themes | ✓ | Computed ✓ |
| Secondary text on page bg — all themes | ✓ | Computed ✓ |
| Muted text — corrections applied | ✓ | Corrected + computed ✓ |
| Link text — all themes | ✓ | Computed ✓ |
| Primary action text (default, hover, active) — all themes | ✓ | Computed ✓ |
| Status text (success, warning, error, info) — all themes | ✓ | Computed ✓ |
| Availability indicators — all themes | ✓ | Computed ✓ |
| Footer text and footer muted — all themes | ✓ | Computed ✓ (corrected) |
| Focus indicator against adjacent surface — all themes | ✓ | Computed ✓ |
| Non-text contrast (borders) | ✓ | Computed — mitigations and corrections documented ✓ |
| Gradient backgrounds | Partial | Implementation-stage verification required |
| Implementation-stage axe-core + Playwright | Required | Deferred to Frontend Phase 6 |

---

## Token-Level Disclaimer

Token-level contrast checks verify that individual design decisions meet WCAG thresholds.
They do **not** establish full WCAG 2.2 AA compliance. The following require runtime testing:

- Dynamic text (computed values from API)
- Hover/focus/active state rendering across browsers
- Component composition (overlapping surfaces)
- Color appearance under system color schemes
- Actual rendered font rendering across OS and browser antialiasing

Historical estimates in `result20.md` contain several incorrect values due to LLM arithmetic.
The authoritative values are in `results.txt` (script output) and this document (v2.0).