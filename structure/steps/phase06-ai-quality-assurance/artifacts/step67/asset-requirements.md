# PCShop — Image Asset Requirements Manifest

**Step:** 67 / 67b  
**Date:** 2026-12-14  
**Status:** RESOLVED — all 8 WebP assets integrated; TD-16 closed  
**Target path:** `frontend/public/images/`

---

## Hero Images

HeroBanner component accepts `backgroundImageUrl?: string`. When provided, the image renders in the right panel of the hero section. On load error, the image panel is hidden automatically (Step 67 — `onError` guard added). When absent, only the text section renders (current production behaviour).

Preferred format: **WebP** (lossy, quality 85, max 1600px wide).  
Fallback: JPEG.  
Dimensions: match hero aspect (see heights below).

| File path | Theme | Alt text | Photo direction | Min dimensions |
|-----------|-------|----------|-----------------|----------------|
| `public/images/hero/professional.webp` | Professional | "High-performance laptop and desktop setup" | Clean studio, light background, cool-toned, hardware clearly visible | 800×480 px |
| `public/images/hero/gaming.webp` | Gaming | "Gaming laptop with RGB lighting" | Dark atmospheric studio, neon accent light (purple/cyan), dramatic angle | 800×580 px |
| `public/images/hero/premium.webp` | Premium | "Premium laptop on clean workspace" | Warm off-white background, editorial still-life, natural light, single hero product | 800×520 px |

**Usage:** Add `backgroundImageUrl` and `backgroundImageAlt` to the matching `HERO_CONFIGS` entry in `frontend/src/pages/HomePage.tsx`:

```typescript
professional: {
  ...
  backgroundImageUrl: '/images/hero/professional.webp',
  backgroundImageAlt: 'High-performance laptop and desktop setup',
},
```

---

## Category Images

CategoryGrid component accepts `imageUrl?: string` per category item. Currently all categories render the letter-fallback (first character of category name). Static mapping by product type `slug` is needed.

Preferred format: **WebP** (lossy, quality 85, max 600px wide).  
Dimensions: 16:9 aspect ratio (displayed with `aspect-video object-cover`).

| File path | Product type slug | Alt text | Photo direction |
|-----------|-------------------|----------|-----------------|
| `public/images/categories/laptops.webp` | `laptops` / `laptop` | "Laptops" | Laptop open at angle, lifestyle or studio |
| `public/images/categories/pcs.webp` | `desktop-pcs` / `pc` / `pcs` | "Desktop PCs" | Tower PC or mini-PC, clean shot |
| `public/images/categories/monitors.webp` | `monitors` / `monitor` | "Monitors" | Monitor displaying vibrant content |
| `public/images/categories/peripherals.webp` | `peripherals` / `peripheral` | "Peripherals" | Keyboard + mouse combo on desk |

**Usage:** Extend the `categories` memo in `HomePage.tsx` to include `imageUrl`:

```typescript
const categories = useMemo(
  () => (productTypesData ?? []).map((pt) => ({
    id: pt.id,
    name: pt.name,
    slug: pt.slug,
    imageUrl: CATEGORY_IMAGES[pt.slug],
    imageAlt: `${pt.name} products`,
  })),
  [productTypesData],
);
```

Where `CATEGORY_IMAGES` is a constant mapping slug → `/images/categories/<name>.webp`.

---

## Licensing Requirements

- **All images must be owned or licensed** for use in this project.
- **Acceptable sources:** own photography, Unsplash (with attribution check), Pexels (CC0), or purchased stock.
- **Not acceptable:** Stitch-generated `lh3.googleusercontent.com/aida/` URLs — these are Google AI mock images, not licensable.
- **Not acceptable:** Any fabricated or hotlinked URL from a commercial CDN.

---

## Implementation Notes

- `frontend/public/images/hero/` — directory created (empty)
- `frontend/public/images/categories/` — directory created (empty)
- `HeroBanner.tsx` — `onError` guard added in Step 67; broken images hide automatically
- `CategoryGrid.tsx` — `imageUrl` already supported; letter fallback for missing images
- No backend media storage needed — these are static public assets

---

## Resolution Status (Step 67b — 2026-12-14)

TD-16 is **RESOLVED**. All 8 WebP assets were delivered and integrated:

- `frontend/public/images/hero/professional.webp` — 1200×720
- `frontend/public/images/hero/gaming.webp` — 1200×870
- `frontend/public/images/hero/premium.webp` — 1200×780
- `frontend/public/images/categories/keyboards.webp` — 800×450
- `frontend/public/images/categories/laptops.webp` — 800×450
- `frontend/public/images/categories/mice.webp` — 800×450
- `frontend/public/images/categories/monitors.webp` — 800×450
- `frontend/public/images/categories/pcs.webp` — 800×450

Hero images load correctly in all 3 themes (naturalWidth=1200 confirmed). Category images use `loading="lazy"`, `width/height` for CLS prevention, and `onError` → letter fallback. 9 updated visual candidates captured.