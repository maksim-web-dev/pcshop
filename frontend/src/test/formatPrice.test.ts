import { describe, it, expect } from 'vitest';
import { formatPrice } from '../utils/formatPrice';

describe('formatPrice', () => {
  it('formats integer price as USD currency', () => {
    expect(formatPrice(1799)).toBe('$1,799.00');
  });

  it('formats decimal string from backend', () => {
    expect(formatPrice('1799.99')).toBe('$1,799.99');
  });

  it('formats number with 2 decimal places', () => {
    expect(formatPrice(9.5)).toBe('$9.50');
  });

  it('formats zero', () => {
    expect(formatPrice(0)).toBe('$0.00');
  });

  it('formats large price with thousands separator', () => {
    expect(formatPrice(12999.99)).toBe('$12,999.99');
  });

  it('returns "—" for NaN string', () => {
    expect(formatPrice('not-a-price')).toBe('—');
  });

  it('returns "—" for Infinity', () => {
    expect(formatPrice(Infinity)).toBe('—');
  });

  it('returns "—" for empty string', () => {
    expect(formatPrice('')).toBe('—');
  });

  it('returns "—" for whitespace-only string', () => {
    expect(formatPrice('  ')).toBe('—');
  });

  it('returns "—" for string with trailing non-numeric chars (strict Number)', () => {
    expect(formatPrice('1799abc')).toBe('—');
  });
});