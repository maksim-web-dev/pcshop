/**
 * ProductCard — product tile for catalog and feature sections.
 *
 * Stretched link pattern: the product name <Link> has after:absolute after:inset-0
 * so the full card surface is clickable via the link. The CTA button is wrapped in
 * a relative z-raised div to sit above the pseudo-element (no nested interactive elements).
 *
 * ctaVariant: 'primary' (Gaming/Professional) | 'secondary' (Premium).
 * Caller decides which variant to pass based on the active theme.
 *
 * Loading skeleton mode: pass loading={true} without product prop.
 *
 * domain/ component — no store knowledge; uses React Router Link for SPA navigation.
 */

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';
import { Skeleton } from '../ui/Skeleton';
import { AvailabilityIndicator } from './AvailabilityIndicator';
import { ProductPrice } from './ProductPrice';
import { SpecBadge } from './SpecBadge';
import { useThemeStore } from '../../store/themeStore';
import type { ProductParameter } from '../../types/api';

// ── Types ─────────────────────────────────────────────────────────────────────

export interface ProductCardData {
  id: string;
  name: string;
  slug: string;
  price: string | number;
  imageUrl?: string;
  imageAlt?: string;
  categoryName: string;
  stockStatus: 'in_stock' | 'out_of_stock' | 'discontinued';
  stockCount?: number;
  parameters?: ProductParameter[];
}

type ProductCardProps =
  | {
      loading: true;
      product?: never;
      variant?: 'default' | 'compact';
      onAddToCart?: never;
      ctaVariant?: never;
    }
  | {
      loading?: false;
      product: ProductCardData;
      variant?: 'default' | 'compact';
      onAddToCart?: (productId: string) => void;
      ctaVariant?: 'primary' | 'secondary';
    };

// ── Loading skeleton ──────────────────────────────────────────────────────────

function ProductCardSkeleton({ compact }: { compact: boolean }) {
  const pad = compact ? 'p-3' : 'p-4';
  return (
    <article
      aria-busy="true"
      aria-label="Loading product"
      className="bg-bg-card rounded-card shadow-card overflow-hidden"
    >
      <div style={{ aspectRatio: 'var(--product-card-image-aspect)' }}>
        <Skeleton variant="rectangular" width="100%" height="100%" />
      </div>
      <div className={`${pad} flex flex-col gap-3`}>
        <Skeleton variant="text" width="45%" />
        <Skeleton variant="text" lines={2} />
        <Skeleton variant="text" width="55%" />
        <Skeleton variant="rectangular" height="2.75rem" />
      </div>
    </article>
  );
}

// ── Image placeholder ─────────────────────────────────────────────────────────

function ImagePlaceholder() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-bg-secondary">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-10 h-10 text-text-muted"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <polyline points="21 15 16 10 5 21" />
      </svg>
    </div>
  );
}

// ── Component ─────────────────────────────────────────────────────────────────

export function ProductCard(props: ProductCardProps) {
  const compact = props.variant === 'compact';
  const pad = compact ? 'p-3' : 'p-4';
  const theme = useThemeStore((s) => s.theme);

  // Track which URL errored so the error clears automatically when imageUrl changes
  const [erroredUrl, setErroredUrl] = useState<string | undefined>(undefined);

  if (props.loading) {
    return <ProductCardSkeleton compact={compact} />;
  }

  const { product, onAddToCart, ctaVariant = 'primary' } = props;
  const isUnavailable = product.stockStatus !== 'in_stock';

  return (
    <article
      aria-label={product.name}
      className={[
        'relative bg-bg-card rounded-card shadow-card overflow-hidden',
        'transition-shadow duration-base hover:shadow-card-hover',
        'focus-within:ring-2 focus-within:ring-inset focus-within:ring-focus-ring',
      ].join(' ')}
    >
      {/* Image */}
      <div
        className="overflow-hidden bg-bg-secondary"
        style={{ aspectRatio: 'var(--product-card-image-aspect)' }}
      >
        {product.imageUrl && erroredUrl !== product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.imageAlt ?? product.name}
            className="w-full h-full object-cover"
            onError={() => setErroredUrl(product.imageUrl)}
          />
        ) : (
          <ImagePlaceholder />
        )}
      </div>

      {/* Content */}
      <div className={`${pad} flex flex-col gap-2`}>
        <p className="text-body-sm text-text-secondary truncate">{product.categoryName}</p>

        <h2 className={`${compact ? 'text-body-base' : 'text-heading-sm'} text-text-heading font-heading`}>
          <Link
            to={`/product/${product.id}`}
            className="hover:underline focus-visible:outline-none after:absolute after:inset-0"
          >
            {product.name}
          </Link>
        </h2>

        {product.parameters && product.parameters.length > 0 && (
          <SpecBadge parameters={product.parameters} theme={theme} />
        )}

        <AvailabilityIndicator
          status={product.stockStatus}
          count={product.stockCount}
          size="sm"
        />

        <ProductPrice price={product.price} size="sm" />
      </div>

      {/* CTA — relative + z-raised to sit above stretched link pseudo-element */}
      <div className={`${pad} pt-0 relative z-raised`}>
        <Button
          variant={ctaVariant}
          size="sm"
          disabled={isUnavailable}
          onClick={() => onAddToCart?.(product.id)}
          aria-label={`Add ${product.name} to cart`}
          className="w-full"
        >
          Add to cart
        </Button>
      </div>
    </article>
  );
}