import { ProductGrid } from './ProductGrid';
import type { ProductCardData } from './ProductCard';

// ── Types ─────────────────────────────────────────────────────────────────────

export interface RelatedProductsProps {
  products: ProductCardData[];
  title?: string;
  loading?: boolean;
  onAddToCart?: (productId: string) => void;
  ctaVariant?: 'primary' | 'secondary';
}

const MAX_RELATED = 3;

// Filtering responsibility: the caller (ProductPage) must exclude the current
// product from the array before passing it here. This component only takes the
// top MAX_RELATED items from whatever it receives.

// ── Component ─────────────────────────────────────────────────────────────────

export function RelatedProducts({
  products,
  title = 'Related Products',
  loading = false,
  onAddToCart,
  ctaVariant,
}: RelatedProductsProps) {
  const visible = products.slice(0, MAX_RELATED);

  if (!loading && visible.length === 0) return null;

  return (
    <section aria-label={title}>
      <h2 className="text-heading-md font-section-h2 font-heading text-text-heading mb-4 text-transform-display">
        {title}
      </h2>
      <ProductGrid
        products={visible}
        loading={loading}
        skeletonCount={MAX_RELATED}
        onAddToCart={onAddToCart}
        ctaVariant={ctaVariant}
        columns={{ mobile: 1, tablet: 2, desktop: 3 }}
      />
    </section>
  );
}
