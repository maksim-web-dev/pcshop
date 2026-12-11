# Proposed Correction Plan — Step 62

**Prepared:** 2026-12-11  
**Scope:** Visual deviations identified in Step 62 review  
**Constraint:** No implementation during Step 62. Human approval required before Step 63 corrections begin.

---

## Grouping

Deviations are grouped by root cause to minimize the number of distinct changes.

---

## Group A — Shared root cause: `font-display` class missing on headings

**Affects:** D-01, D-02, IV-01  
**Root cause:** The Tailwind utility `font-heading` maps to `fontWeight.heading` only (sets `font-weight`). It does NOT set `font-family`. To apply the theme display font (Playfair Display in Premium, Rajdhani in Gaming), the `font-display` class must also be present.

**Files requiring `font-display` addition:**

| File | Line(s) | Element | Current classes | Proposed addition |
|------|---------|---------|----------------|-------------------|
| `NotFoundContent.tsx` | 23 | 404 indicator `<p>` | `font-heading font-bold` | Add `font-display` |
| `NotFoundContent.tsx` | 27 | h1 | `font-heading` | Add `font-display` |
| `ProductPage.tsx` | 305 | Product name h1 | `font-heading` | Add `font-display` (pending IV-01 DevTools confirmation) |
| `CatalogPage.tsx` | 270 | "Catalog" h1 | `font-heading` | Add `font-display` (pending IV-01 DevTools confirmation) |

**Effort:** Minimal — CSS class additions only, no logic changes.  
**Risk:** Low — `font-display` class is already in the design system and correctly maps per theme.  
**Human approval required:** No for NotFoundContent (D-01/D-02 confirmed). Yes for ProductPage and CatalogPage (IV-01, pending DevTools verification).

---

## Group B — Gaming text-transform uppercase

**Affects:** D-03  
**Root cause:** Gaming theme headings and CTAs should be uppercase. NotFoundContent does not apply uppercase classes.

**Option B1 — Tailwind `uppercase` class (preferred):**
Add `uppercase` class to the Gaming-affected elements in NotFoundContent.tsx. Since this affects all themes if applied unconditionally, use a `useTheme()` hook to conditionally apply:
```tsx
const { theme } = useThemeStore();
// on h1:
className={`... ${theme === 'gaming' ? 'uppercase' : ''}`}
```

**Option B2 — CSS token `--text-transform-heading`:**
Define a semantic token `--text-transform-heading` in each theme CSS file (empty string for professional/premium, `uppercase` for gaming) and map it via Tailwind. This keeps JSX theme-agnostic.

**Recommendation:** Option B2 for consistency with the CSS-first architecture. Option B1 is acceptable if the token approach requires additional infrastructure.

**Files requiring changes (B1):**
- `src/components/domain/NotFoundContent.tsx` — h1 (line 27), primary CTA Link (line 33), secondary link (line 36)

**Human approval required:** Yes — confirm scope (which Gaming elements should be uppercase) and confirm Option B1 vs B2 preference.

---

## Group C — Remove conflicting `font-bold` from NotFoundContent 404 indicator

**Affects:** D-04  
**File:** `src/components/domain/NotFoundContent.tsx` line 23  
**Change:** Remove `font-bold` class. Font-weight is already correctly set by `font-heading` → `--weight-heading`.  
**Effort:** Minimal. **Risk:** None.  
**Human approval required:** No.

---

## Group D — Premium ProductPage CTA: restore primary variant

**Affects:** D-05  
**File:** `src/pages/ProductPage.tsx` line 253  
**Current code:** `const ctaVariant = theme === 'premium' ? 'secondary' : 'primary'`  
**Proposed change:** `const ctaVariant = 'primary'`  
**Expected result:** Premium "Add to Cart" uses `#1A1A1A` fill, `#FAFAF8` text — per Premium product approved-design-guidance.md line 83.  
**Effort:** Minimal. **Risk:** None — restores spec-approved behavior.  
**Human approval required:** Yes — confirm that the `secondary` CTA in Premium was an error (not an intentional design decision post-approval). If the outline CTA was intentional, the approved design guidance must be updated.

---

## Group E — Implement SpecBadge component and render in ProductPage

**Affects:** D-06  
**Scope:** New component required; not currently implemented anywhere in the codebase.

**Specification:**

| Theme | Background | Font | Font size | Text color | Border radius |
|-------|-----------|------|-----------|------------|---------------|
| Premium | `#F4F3F0` (`--color-bg-container`) | DM Sans | 12px (`body-sm`) | `#1A1A1A` | 2px |
| Gaming | `#16161E` | Inter | 12px | `#22D3EE` cyan | 3px |
| Professional | Match professional card surface token | Inter | 12px | `--color-text-primary` | 2px |

**Fields to display:** GPU, RAM (from `product.specs`)  
**Render location:** `ProductPage.tsx` between the h1 and the `<PurchaseSection>` (or inside PurchaseSection before price row)  
**Effort:** Medium — requires new component + ProductPage integration.  
**Human approval required:** Yes — implementation scope approval.

---

## Group F — ProductPage tablet two-column layout fix

**Affects:** D-07  
**File:** `src/pages/ProductPage.tsx` — the product detail grid  
**Current class:** `grid-cols-1 lg:grid-cols-2`  
**Proposed change:** `grid-cols-1 md:grid-cols-2`  

**Risk consideration:** This changes the breakpoint from 1024px to 768px. The app-wide `isDesktop` hook uses `matchMedia('(min-width: 1024px)')`, but that hook is for reactive state (FilterDrawer, mobile menu). The CSS-only grid breakpoint can differ from the JS breakpoint — Tailwind `md:` = 768px is correct for tablet product page layout per spec.  
**Effort:** Minimal — single class change.  
**Human approval required:** Yes — confirm that the product page should use a 768px two-column breakpoint while other components continue to use 1024px.

---

## Recommended correction sequence

| Priority | Group | Deviations | Approval needed | Effort |
|----------|-------|-----------|----------------|--------|
| 1 | C | D-04 | No | Minimal |
| 2 | A (NotFoundPage only) | D-01, D-02 | No | Minimal |
| 3 | B | D-03 | Yes | Small |
| 4 | D | D-05 | Yes | Minimal |
| 5 | F | D-07 | Yes | Minimal |
| 6 | A (ProductPage, CatalogPage) | IV-01 | Yes (after DevTools verify) | Minimal |
| 7 | E | D-06 | Yes | Medium |

---

## Decisions requiring project-owner response before Step 63

| Decision | Related deviation | Options |
|----------|-----------------|---------|
| Confirm Premium CTA is `primary` (dark fill), not `secondary` (outline) | D-05 | Approve fix → remove conditional; OR approve spec change |
| Confirm Gaming `uppercase` scope for NotFoundPage | D-03 | Approve B1 (conditional class) or B2 (CSS token) |
| Confirm ProductPage tablet breakpoint: `md:` (768px) vs `lg:` (1024px) | D-07 | Approve `md:grid-cols-2` or accept current behavior |
| Confirm SpecBadge implementation | D-06 | Approve implementation in Step 63 |
| Confirm DevTools verification of IV-01 (ProductPage, CatalogPage heading font family) | IV-01 | Accept finding or run Step 63 DevTools verification |
| Confirm `autoFocus` on Link is acceptable UX | ENV-02 | Accept or remove `autoFocus` |