# Result 50 — ProductGallery (#32) + QuantitySelector (#33)

**Date:** 2026-12-09
**Profile:** STANDARD (inline, no subagents)
**Registry before:** 31/43 → **after:** 33/43

---

## Deliverables

### New files
| File | Purpose |
|------|---------|
| `frontend/src/components/domain/ProductGallery.tsx` | Product image gallery (#32) |
| `frontend/src/components/domain/QuantitySelector.tsx` | Numeric quantity input (#33) |
| `frontend/src/test/ProductGallery.test.tsx` | 12 unit tests |
| `frontend/src/test/QuantitySelector.test.tsx` | 22 unit tests |
| `frontend/src/showcase/fixtures/productGalleryFixtures.tsx` | 4 showcase scenarios (data URI images) |
| `frontend/src/showcase/fixtures/quantitySelectorFixtures.tsx` | 4 showcase scenarios |

### Modified files
| File | Change |
|------|--------|
| `frontend/src/components/domain/ProductCard.tsx` | `price: string \| number`; imgError tracks errored URL not boolean |
| `frontend/src/components/domain/ProductPrice.tsx` | `price: string \| number` (accepts backend Decimal string) |
| `frontend/src/test/ProductCard.test.tsx` | Added: imgError reset test; string price test |
| `frontend/src/showcase/fixtures/filterPanelFixtures.tsx` | `useRef` during render → `useState` (lint fix from Step 49) |
| `frontend/src/showcase/registry.ts` | ProductGallery + QuantitySelector: `planned` → `implemented` |
| `frontend/e2e/showcase.spec.ts` | Planned-component tests moved to SpecificationTable; added ProductGallery (5) + QuantitySelector (5) E2E tests |

---

## Component contracts

### ProductGallery (#32)
```ts
interface ProductGalleryProps {
  images: GalleryImage[];    // { url: string; alt: string; }[]
  productName: string;
  loading?: boolean;
}
```
- Thumbnail strip hidden when `images.length <= 1`
- Selected index resets to 0 on `images` reference change (product change)
- Each thumbnail tracks its own error state independently
- Main image falls back to placeholder when empty or on load error
- Desktop/tablet: `flex-row` — thumbnails left (vertical), main right
- Mobile: `flex-col` — main top, thumbnails below (horizontal scroll)
- `--gallery-thumbnail-size` (72px), `--gallery-image-aspect` (1/1)
- `aria-pressed` on selected thumbnail; `aria-label="{productName} image N of M"`
- Hover zoom: `[@media(hover:hover)]:hover:scale-105` on main image (CSS transform, no modal)

### QuantitySelector (#33)
```ts
interface QuantitySelectorProps {
  value: number;
  min?: number;    // default: 1
  max?: number;    // from product.stockCount; default: Infinity
  onChange: (value: number) => void;
  disabled?: boolean;
}
```
- Input display syncs when `value` prop changes externally (setState-during-render pattern)
- Blur handler: parses → rounds → clamps → calls `onChange` only if changed
- Decrement disabled at `value <= min`; increment disabled at `value >= max`
- `aria-valuenow`, `aria-valuemin`, `aria-valuemax` on spinbutton input
- 44px interactive targets on both buttons

---

## Targeted corrections

### ProductCard image fallback reset
Previous: `imgError: boolean` + `useEffect(() => setImgError(false), [imageUrl])` — triggered lint error "setState in effect".

Fixed: `erroredUrl: string | undefined` tracks which URL errored. When `imageUrl` changes, `erroredUrl !== imageUrl` is immediately `true` → new image renders without any effect.

### ProductPrice + ProductCard price type
`price: number` → `price: string | number` on both `ProductPriceProps` and `ProductCardData`. Matches `Product.price: string` from `types/api.ts`. `formatPrice()` already handles both.

### ProductGrid responsive defaults
Defaults 1/2/3 (mobile/tablet/desktop) match catalog spec for Premium and Professional. Gaming 4-column option at ≥1280px requires explicit caller override (`columns={{ desktop: 4 }}`). No change needed.

### filterPanelFixtures.tsx lint fix (Step 49 regression)
`useRef` read/write during render → `useState` + conditional setState. Clears 2 pre-existing lint errors from Step 49.

---

## Lint correction applied

The pattern `useEffect(() => { setState(x); }, [dep])` triggers `react-compiler` lint rule "Calling setState synchronously within an effect". Replaced with React's recommended [setState-during-render](https://react.dev/learn/you-might-not-need-an-effect#adjusting-some-state-when-a-prop-changes) pattern across ProductGallery, QuantitySelector, and ProductCard.

---

## Validation

| Check | Result |
|-------|--------|
| `npx tsc --noEmit` | exit 0 |
| `npm run lint` | **0 errors** (75 pre-existing warnings) |
| `npm test` | **783/783 PASS** (45 test files) |
| `npm run test:e2e` | **252/252 PASS** |
| ProductGallery E2E (grep) | 5/5 PASS |
| QuantitySelector E2E (grep) | 5/5 PASS |

---

## Remaining issues

None introduced in this step. Pre-existing tech debt unchanged (TD-10, TD-13, TD-14, TD-15).

---

## Screenshots
- `step50-product-gallery-desktop.png` — ProductGallery default scenario (desktop 1280px)
- `step50-product-gallery-mobile.png` — ProductGallery mobile layout (390px)
- `step50-quantity-selector-desktop.png` — QuantitySelector all scenarios (desktop 1280px)
