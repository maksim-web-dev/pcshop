import { useId } from 'react';
import { ProductGrid } from './ProductGrid';
import type { ProductCardData } from './ProductCard';

// ── Types ─────────────────────────────────────────────────────────────────────

export interface FeaturedProductsProps {
  products: ProductCardData[];
  title?: string;
  loading?: boolean;
  onAddToCart?: (productId: string) => void;
  ctaVariant?: 'primary' | 'secondary';
  columns?: { mobile?: 1 | 2 | 3 | 4; tablet?: 1 | 2 | 3 | 4; desktop?: 1 | 2 | 3 | 4 };
}

// ── Component ─────────────────────────────────────────────────────────────────

export function FeaturedProducts({
  products,
  title = 'Featured Products',
  loading = false,
  onAddToCart,
  ctaVariant,
  columns,
}: FeaturedProductsProps) {
  const headingId = useId();
  if (!loading && products.length === 0) return null;

  return (
    <section aria-labelledby={headingId}>
      <h2
        id={headingId}
        className="font-display font-heading text-heading-lg text-text-heading mb-6"
      >
        {title}
      </h2>
      <ProductGrid
        products={products}
        loading={loading}
        skeletonCount={6}
        onAddToCart={onAddToCart}
        ctaVariant={ctaVariant}
        columns={columns}
      />
    </section>
  );
}
