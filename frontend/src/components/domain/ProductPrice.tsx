/**
 * ProductPrice — formatted price display.
 *
 * D8: USD, en-US locale, 2 decimal places via formatPrice() utility.
 * Accepts string (backend Decimal) or number — no coercion at the call site.
 * Out of scope: sale prices, strikethrough, discounts, currency conversion.
 *
 * domain/ component — no store, router, or API knowledge.
 */

import { formatPrice } from '../../utils/formatPrice';

// ── Types ─────────────────────────────────────────────────────────────────────

interface ProductPriceProps {
  price: string | number;
  size?: 'sm' | 'md' | 'lg';
  unavailable?: boolean;
}

// ── Constants ─────────────────────────────────────────────────────────────────

const SIZE_CLASSES: Record<NonNullable<ProductPriceProps['size']>, string> = {
  sm: 'text-body-base',
  md: 'text-price',
  lg: 'text-heading-md',
};

// ── Component ─────────────────────────────────────────────────────────────────

export function ProductPrice({ price, size = 'md', unavailable = false }: ProductPriceProps) {
  if (unavailable) {
    return (
      <span className={`${SIZE_CLASSES[size]} text-text-muted font-body`}>
        Unavailable
      </span>
    );
  }

  return (
    <span className={`${SIZE_CLASSES[size]} text-text-primary font-heading tabular-nums`}>
      {formatPrice(price)}
    </span>
  );
}