/**
 * ProductGrid — responsive CSS grid container for ProductCard tiles.
 *
 * Default columns: 1 mobile / 2 tablet / 3 desktop (all themes baseline).
 * Callers may override via the columns prop for context-specific layouts
 * (e.g., Premium CatalogPage mobile: 1 col; Gaming/Professional mobile: 2 col).
 *
 * Tailwind grid column classes are listed explicitly (not constructed dynamically)
 * so they survive production purging.
 *
 * Loading: renders skeletonCount ProductCard loading tiles.
 * Empty: renders an empty <ul> (parent decides whether to show EmptyState).
 *
 * domain/ component — no store or API knowledge.
 */

import { ProductCard, type ProductCardData } from './ProductCard';

// ── Types ─────────────────────────────────────────────────────────────────────

interface ColumnConfig {
  mobile?: 1 | 2 | 3 | 4;
  tablet?: 1 | 2 | 3 | 4;
  desktop?: 1 | 2 | 3 | 4;
}

interface ProductGridProps {
  products?: ProductCardData[];
  loading?: boolean;
  skeletonCount?: number;
  onAddToCart?: (productId: string) => void;
  columns?: ColumnConfig;
  ctaVariant?: 'primary' | 'secondary';
}

// ── Column class maps ─────────────────────────────────────────────────────────
// Explicit class strings — required for Tailwind JIT purge safety.

const MOBILE_COLS: Record<1 | 2 | 3 | 4, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-2',
  3: 'grid-cols-3',
  4: 'grid-cols-4',
};

const TABLET_COLS: Record<1 | 2 | 3 | 4, string> = {
  1: 'md:grid-cols-1',
  2: 'md:grid-cols-2',
  3: 'md:grid-cols-3',
  4: 'md:grid-cols-4',
};

const DESKTOP_COLS: Record<1 | 2 | 3 | 4, string> = {
  1: 'lg:grid-cols-1',
  2: 'lg:grid-cols-2',
  3: 'lg:grid-cols-3',
  4: 'lg:grid-cols-4',
};

// ── Component ─────────────────────────────────────────────────────────────────

export function ProductGrid({
  products = [],
  loading = false,
  skeletonCount = 6,
  onAddToCart,
  columns,
  ctaVariant,
}: ProductGridProps) {
  const mobileCols = MOBILE_COLS[columns?.mobile ?? 1];
  const tabletCols = TABLET_COLS[columns?.tablet ?? 2];
  const desktopCols = DESKTOP_COLS[columns?.desktop ?? 3];

  const gridClass = `grid gap-grid-gap ${mobileCols} ${tabletCols} ${desktopCols}`;

  if (loading) {
    return (
      <ul className={gridClass} aria-busy="true" aria-label="Loading products">
        {Array.from({ length: skeletonCount }).map((_, i) => (
          <li key={i}>
            <ProductCard loading={true} />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className={gridClass}>
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard
            product={product}
            onAddToCart={onAddToCart}
            ctaVariant={ctaVariant}
          />
        </li>
      ))}
    </ul>
  );
}