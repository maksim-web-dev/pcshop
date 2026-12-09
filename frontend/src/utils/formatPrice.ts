/**
 * formatPrice — D8 currency formatting utility.
 *
 * D8 decision: USD, en-US locale, 2 decimal places (Intl.NumberFormat).
 * Accepts string (backend Decimal) or number. Invalid values return "—".
 * No currency conversion, no sale prices, no discounts.
 */

const priceFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatPrice(price: string | number): string {
  const value =
    typeof price === 'string'
      ? price.trim() === '' ? NaN : Number(price)
      : price;
  if (!Number.isFinite(value)) return '—';
  return priceFormatter.format(value);
}