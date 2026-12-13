# Step 67 — Image Assets and Visual Completion — Result

**Prompt:** `prompt67.md`  
**Date:** 2026-12-13  
**Profile:** STANDARD — Full Stack  
**Status:** COMPLETE — awaiting project-owner review

---

## Summary

Step 67 addressed TD-16 (image assets) and the shared correction (ProductCard themeStore dependency).

**Image assets:** No licensed hero or category photography is available. The `frontend/public/images/hero/` and `frontend/public/images/categories/` directory structure has been created. `HeroBanner` now has an `onError` guard (hides broken images). An asset requirements manifest has been created at `structure/steps/phase06-ai-quality-assurance/artifacts/step67/asset-requirements.md` for owner review. TD-16 remains open — visual appearance is unchanged (text-only hero, letter-fallback category tiles).

**Shared correction:** `ProductCard` no longer depends on `useThemeStore`. CPU badge visibility is now theme-controlled via the `--spec-badge-cpu-display` CSS component token (professional: `inline-flex`, premium/gaming: `none`). `SpecBadge` renders all matching badges (GPU, RAM, CPU) in the DOM; CSS hides the CPU wrapper in premium and gaming themes. All three themes verified in browser.

---

## 1. Shared Correction — ProductCard / SpecBadge

### Problem

`ProductCard` imported `useThemeStore` to get the active theme, then passed it to `SpecBadge` as a prop. This made a pure display component (`domain/`) dependent on global UI state — a scope violation the prompt asked to resolve.

### Solution

**CSS token approach:** a new component token `--spec-badge-cpu-display` controls whether the CPU badge wrapper is visible. The token is set per-theme in `component-tokens.css`; the `.spec-badge-cpu` CSS utility class reads it. `SpecBadge` renders all GPU/RAM/CPU badges unconditionally; the CSS wrapper hides CPU in premium and gaming.

### `frontend/src/themes/component-tokens.css` — additions to SpecBadge section

```css
/* inside each per-theme SpecBadge block: */
:root, [data-theme="professional"] {
  --spec-badge-cpu-display: inline-flex;   /* CPU badge visible in professional */
}
[data-theme="premium"] {
  --spec-badge-cpu-display: none;          /* CPU badge hidden in premium */
}
[data-theme="gaming"] {
  --spec-badge-cpu-display: none;          /* CPU badge hidden in gaming */
}

.spec-badge-cpu {
  display: var(--spec-badge-cpu-display, inline-flex);
}
```

### `frontend/src/components/domain/SpecBadge.tsx` — new implementation

```typescript
const BADGE_KEYS = ['gpu', 'ram', 'cpu'];

export function SpecBadge({ parameters }: { parameters: ProductParameter[] }) {
  const badges = parameters.filter((p) => BADGE_KEYS.includes(p.key.toLowerCase()));

  if (badges.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {badges.map((p) => {
        const isCpu = p.key.toLowerCase() === 'cpu';
        return (
          <span key={p.key} className={isCpu ? 'spec-badge-cpu' : undefined}>
            <span className="inline-flex items-center font-body text-caption font-medium px-2 py-0.5 bg-spec-badge-bg text-spec-badge-text rounded-spec-badge">
              {p.unit ? `${p.name}: ${p.value} ${p.unit}` : `${p.name}: ${p.value}`}
            </span>
          </span>
        );
      })}
    </div>
  );
}
```

No `theme` prop. No `ThemeName` import.

### `frontend/src/components/domain/ProductCard.tsx` — changes

- Removed `import { useThemeStore } from '../../store/themeStore'`
- Removed `const theme = useThemeStore((s) => s.theme)`
- Updated: `<SpecBadge parameters={product.parameters} />` (no `theme` prop)
- `ProductParameter` import retained (used in `ProductCardData` interface)

### `frontend/src/pages/ProductPage.tsx` — changes

- Removed `theme={theme}` from `<SpecBadge parameters={product.parameters} />` call
- `useThemeStore` retained (still needed for themed headings in ProductPage)

### Browser verification

| Theme | GPU badge | RAM badge | CPU badge |
|-------|-----------|-----------|-----------|
| Professional | ✅ visible | ✅ visible | ✅ visible (inline-flex) |
| Premium | ✅ visible | ✅ visible | ✅ hidden (display: none) |
| Gaming | ✅ visible | ✅ visible | ✅ hidden (display: none) |

---

## 2. Image Assets

### Status: BLOCKER — no licensed assets available

No hero or category photography is available. The Stitch HTML exports reference `lh3.googleusercontent.com/aida/` mock images — these are Google AI mock images and are not licensable. No other local photography assets exist.

### Actions taken

1. Created `frontend/public/images/hero/` (empty directory)
2. Created `frontend/public/images/categories/` (empty directory)
3. Created asset requirements manifest: `structure/steps/phase06-ai-quality-assurance/artifacts/step67/asset-requirements.md`
4. Added `onError` guard to `HeroBanner.tsx` — broken images hide automatically (consistent with ProductCard pattern)

### HeroBanner.tsx — onError guard

```typescript
const [erroredUrl, setErroredUrl] = useState<string | undefined>(undefined);

{backgroundImageUrl && erroredUrl !== backgroundImageUrl && (
  <div className="flex-1 w-full">
    <img
      src={backgroundImageUrl}
      alt={backgroundImageAlt ?? ''}
      className="w-full h-auto object-cover"
      onError={() => setErroredUrl(backgroundImageUrl)}
    />
  </div>
)}
```

### Asset requirements manifest summary

| Asset | Path | Status |
|-------|------|--------|
| Professional hero | `public/images/hero/professional.webp` | ❌ MISSING |
| Gaming hero | `public/images/hero/gaming.webp` | ❌ MISSING |
| Premium hero | `public/images/hero/premium.webp` | ❌ MISSING |
| Laptops category | `public/images/categories/laptops.webp` | ❌ MISSING |
| PCs category | `public/images/categories/pcs.webp` | ❌ MISSING |
| Monitors category | `public/images/categories/monitors.webp` | ❌ MISSING |
| Peripherals category | `public/images/categories/peripherals.webp` | ❌ MISSING |

**TD-16 remains OPEN.** Visual appearance is unchanged from pre-Step-67 baseline.

---

## 3. Test Changes

### SpecBadge.test.tsx — rewritten (10 → 10 tests, same count)

Previous tests verified JS-based theme filtering (`queryByText(/CPU/)` absent in premium/gaming). After CSS token approach, CPU is always in the DOM — tests updated to verify DOM structure and CSS class presence instead.

Key changes:
- Removed `theme` prop from all `render(<SpecBadge ...>)` calls
- Removed theme-specific `describe` blocks (no longer meaningful without JS filtering)
- Added: `'CPU badge wrapper has spec-badge-cpu class for CSS visibility control'`
- Added: `'GPU and RAM badges are not wrapped in spec-badge-cpu'`
- Retained: null/empty/case-insensitive edge cases

### ProductCard.test.tsx

- Removed `vi.mock('../store/themeStore', ...)` — no longer needed since `ProductCard` does not import `useThemeStore`
- 6 SpecBadge integration tests unchanged (all still pass; CPU badge in DOM regardless of mock theme)

---

## 4. Screenshots

| File | Description |
|------|-------------|
| `e2e/visual/step67-professional-catalog-specbadge.png` | Professional — GPU, RAM, CPU badges visible on ProductCard |
| `e2e/visual/step67-premium-catalog-specbadge.png` | Premium — GPU, RAM only; CPU wrapper CSS-hidden |

---

## 5. Validation Results

| Validator | Result |
|-----------|--------|
| `tsc --noEmit` | Exit 0 |
| `npm run lint` | 0 errors, 77 warnings |
| `npm test` (frontend) | 1045/1045 (60 files) — test count unchanged |
| Visual candidates recapture | 36/36 — all recaptured |
| `token_resolver.py` | Exit 0 (not affected) |
| `validate_contrast.py` | Exit 0 (not affected) |

---

## 6. Files Changed

| File | Change |
|------|--------|
| `frontend/src/themes/component-tokens.css` | Added `--spec-badge-cpu-display` token (per-theme) + `.spec-badge-cpu` CSS utility class |
| `frontend/src/components/domain/SpecBadge.tsx` | Removed `theme` prop; CSS wrapper for CPU badge; `BADGE_KEYS` constant |
| `frontend/src/components/domain/ProductCard.tsx` | Removed `useThemeStore` import + `theme` variable |
| `frontend/src/components/domain/HeroBanner.tsx` | Added `useState` + `onError` guard for `backgroundImageUrl` |
| `frontend/src/pages/ProductPage.tsx` | Removed `theme={theme}` from SpecBadge call |
| `frontend/src/test/SpecBadge.test.tsx` | Rewritten: removed theme prop, updated CPU assertions to test CSS class |
| `frontend/src/test/ProductCard.test.tsx` | Removed `vi.mock('../store/themeStore', ...)` |
| `frontend/public/images/hero/` | Created (empty) |
| `frontend/public/images/categories/` | Created (empty) |

### Documentation

| File | Change |
|------|--------|
| `structure/steps/phase06-ai-quality-assurance/artifacts/step67/asset-requirements.md` | Created — asset manifest for owner review |
| `structure/progress.md` | Task 6.10 added |
| `CLAUDE.md` | Phase header → Step 67, state block updated |

---

## 7. Open Issues

| ID | Description |
|----|-------------|
| TD-16 | Hero/category image assets absent — 7 WebP files required (see manifest). No backend media storage needed — static public assets only. |
| TD-06 | Gaming ProductGrid 3 vs 4 columns at ≥1280px |
| TD-10 | Self-hosted fonts deferred |
| TD-13 | react-router/vitest vulnerabilities — owner approval required |
| TD-15 | `--color-action-secondary-active` missing |
| TD-17 | Backend multi-file test conflict (prom-client registry) |