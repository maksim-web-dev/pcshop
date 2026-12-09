import { ProductGrid } from './ProductGrid';
import type { ProductCardData } from './ProductCard';

// ── Types ─────────────────────────────────────────────────────────────────────

export interface FeaturedProductsProps {
  products: ProductCardData[];
  title?: string;
  loading?: boolean;
  onAddToCart?: (productId: string) => void;
  ctaVariant?: 'primary' | 'secondary';
}

// ── Component ─────────────────────────────────────────────────────────────────

export function FeaturedProducts({
  products,
  title = 'Featured Products',
  loading = false,
  onAddToCart,
  ctaVariant,
}: FeaturedProductsProps) {
  if (!loading && products.length === 0) return null;

  return (
    <section aria-labelledby="featured-products-heading">
      <h2
        id="featured-products-heading"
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
      />
    </section>
  );
}
