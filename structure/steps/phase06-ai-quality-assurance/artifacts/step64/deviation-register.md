# Deviation Register — Step 64

**Date:** 2026-12-13  
**Step:** 64 — Visual Corrections and Token Integrity  
**Step 63 register:** `artifacts/step63/deviation-register.md`

---

## Deviations Resolved in Step 64

| ID | Severity | Description | Resolution |
|----|----------|-------------|------------|
| N-01 | MAJOR | Gaming CTA button sentence case — should be uppercase | **RESOLVED** — `font-cta font-cta-weight text-transform-display` on primary variant in Button.tsx; `--cta-font-weight: 700`, `--text-transform-display: uppercase` for gaming |
| N-02 | MAJOR | Gaming CTA button Inter font — should be Rajdhani | **RESOLVED** — `font-cta` class on primary variant; `--cta-font-family: var(--font-display)` for gaming resolves to Rajdhani |
| N-05 | MAJOR | Gaming ProductPage section h2 headings use Inter not Rajdhani | **RESOLVED** — `font-section-h2` class on h2 elements in ProductPage and RelatedProducts; `--font-section-h2: var(--font-display)` for gaming |
| TOKEN-01 | FATAL | `--color-status-instock-fg` premium: VALUE_MISMATCH (var() ref instead of spec hex) | **RESOLVED** — restored to `#2D7A4F` |
| TOKEN-02 | FATAL | `--color-status-outofstock-fg` premium: VALUE_MISMATCH | **RESOLVED** — restored to `#B91C1C` |
| TOKEN-03 | FATAL | `--color-status-outofstock-fg` gaming: VALUE_MISMATCH | **RESOLVED** — restored to `#F87171` |

---

## Deviations Remaining

### N-03 — Spec Badges on ProductCard (BLOCKED)

| Field | Value |
|-------|-------|
| **ID** | N-03 |
| **Severity** | MAJOR |
| **Theme** | all |
| **Page** | CatalogPage, HomePage (featured products) |
| **Component** | ProductCard |
| **Expected** | 2–3 spec badges (GPU/RAM/CPU depending on theme) on catalog and homepage product cards |
| **Actual** | No spec badges. SpecBadge component exists and renders on ProductPage but `GET /api/products` list endpoint does not include `parameters[]`. |
| **Status** | **BLOCKED — owner decision required** |
| **Decision options** | (A) Extend `GET /api/products` to include `parameters[]` per product. (B) Accept deviation — spec badges on ProductPage only. |
| **Impact if accepted** | Catalog cards and homepage featured products remain without spec badges. ProductPage already shows badges (Step 63). |

---

### N-04 — Simplified Footer (Accepted)

| Field | Value |
|-------|-------|
| **ID** | N-04 |
| **Severity** | ACCEPTED |
| **Description** | Footer shows lightweight 2-link strip instead of 4-column stitch design. Pre-existing and consistent across all pages/themes. |
| **Status** | Pre-existing, accepted |

---

## Token Architecture Note

Step 63 introduced a layering violation: semantic tokens (`--color-status-*`) were reassigned `var()` references for AvailabilityIndicator display purposes. This violates the semantic token contract (spec-mandated hex values required by `validate_css_tokens.py` check #12).

Step 64 corrects this by:
1. Restoring semantic tokens to spec hex values
2. Introducing component tokens (`--color-availability-*-text`, `--availability-dot-display`) in `component-tokens.css` that reference semantic or primitive tokens for display purposes
3. Replacing ancestor-selector dot hiding with token-driven CSS utility

This approach maintains: semantic layer = spec hex values, component layer = presentational overrides.