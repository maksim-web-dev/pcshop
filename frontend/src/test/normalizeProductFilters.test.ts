import { describe, it, expect } from 'vitest';
import { normalizeProductFilters, DEFAULT_PAGE, DEFAULT_LIMIT } from '../utils/normalizeProductFilters';

// ── Cache identity regression ─────────────────────────────────────────────────
// These tests prove that logically equivalent requests share the same normalized
// representation, which is used as the TanStack Query cache key.

describe('normalizeProductFilters — cache identity regression', () => {
  it('empty object and explicit defaults produce identical output', () => {
    const a = normalizeProductFilters({});
    const b = normalizeProductFilters({ page: 1, limit: 20 });
    expect(a).toEqual(b);
  });

  it('explicit page:1 limit:20 is identical to no page/limit', () => {
    expect(normalizeProductFilters({ page: 1, limit: 20 })).toEqual(
      normalizeProductFilters({}),
    );
  });

  it('params in different key order produce identical output', () => {
    const a = normalizeProductFilters({ params: { ram: '16', storage: '512' } });
    const b = normalizeProductFilters({ params: { storage: '512', ram: '16' } });
    expect(a).toEqual(b);
  });

  it('empty params map and undefined params produce identical output', () => {
    expect(normalizeProductFilters({ params: {} })).toEqual(normalizeProductFilters({}));
  });

  it('params with empty-string values stripped identical to no params', () => {
    expect(normalizeProductFilters({ params: { ram: '' } })).toEqual(
      normalizeProductFilters({}),
    );
  });

  it('productTypeId empty string treated same as undefined', () => {
    expect(normalizeProductFilters({ productTypeId: '' })).toEqual(
      normalizeProductFilters({}),
    );
  });

  it('explicit backend sort defaults equal no sort specified', () => {
    expect(normalizeProductFilters({ sortBy: 'createdAt', sortDir: 'asc' })).toEqual(
      normalizeProductFilters({}),
    );
  });
});

// ── Default values ────────────────────────────────────────────────────────────

describe('normalizeProductFilters — defaults', () => {
  it('missing page defaults to 1', () => {
    expect(normalizeProductFilters({}).page).toBe(DEFAULT_PAGE);
  });

  it('missing limit defaults to 20', () => {
    expect(normalizeProductFilters({}).limit).toBe(DEFAULT_LIMIT);
  });

  it('page 0 replaced with default', () => {
    expect(normalizeProductFilters({ page: 0 }).page).toBe(DEFAULT_PAGE);
  });

  it('negative page replaced with default', () => {
    expect(normalizeProductFilters({ page: -1 }).page).toBe(DEFAULT_PAGE);
  });

  it('fractional page replaced with default', () => {
    expect(normalizeProductFilters({ page: 1.5 }).page).toBe(DEFAULT_PAGE);
  });

  it('limit not in valid set replaced with default', () => {
    expect(normalizeProductFilters({ limit: 7 }).limit).toBe(DEFAULT_LIMIT);
    expect(normalizeProductFilters({ limit: 999 }).limit).toBe(DEFAULT_LIMIT);
  });

  it('valid limits 4, 6, 10, 12, 50, 100 are preserved', () => {
    expect(normalizeProductFilters({ limit: 4 }).limit).toBe(4);
    expect(normalizeProductFilters({ limit: 6 }).limit).toBe(6);
    expect(normalizeProductFilters({ limit: 10 }).limit).toBe(10);
    expect(normalizeProductFilters({ limit: 12 }).limit).toBe(12);
    expect(normalizeProductFilters({ limit: 50 }).limit).toBe(50);
    expect(normalizeProductFilters({ limit: 100 }).limit).toBe(100);
  });
});

// ── Optional field handling ───────────────────────────────────────────────────

describe('normalizeProductFilters — optional fields', () => {
  it('valid sortBy is preserved', () => {
    expect(normalizeProductFilters({ sortBy: 'price' }).sortBy).toBe('price');
    expect(normalizeProductFilters({ sortBy: 'name' }).sortBy).toBe('name');
    expect(normalizeProductFilters({ sortBy: 'createdAt' }).sortBy).toBe('createdAt');
  });

  it('invalid sortBy falls back to backend default (createdAt)', () => {
    expect(
      normalizeProductFilters({ sortBy: 'invalid' as never }).sortBy,
    ).toBe('createdAt');
  });

  it('valid sortDir is preserved', () => {
    expect(normalizeProductFilters({ sortDir: 'asc' }).sortDir).toBe('asc');
    expect(normalizeProductFilters({ sortDir: 'desc' }).sortDir).toBe('desc');
  });

  it('invalid sortDir falls back to backend default (asc)', () => {
    expect(
      normalizeProductFilters({ sortDir: 'ascending' as never }).sortDir,
    ).toBe('asc');
  });

  it('search is preserved when non-empty', () => {
    expect(normalizeProductFilters({ search: 'gpu' }).search).toBe('gpu');
  });

  it('empty search is omitted', () => {
    expect(normalizeProductFilters({ search: '' }).search).toBeUndefined();
  });
});

// ── UUID filter validation ────────────────────────────────────────────────────

describe('normalizeProductFilters — UUID validation', () => {
  const VALID_UUID = '123e4567-e89b-12d3-a456-426614174000';

  it('valid UUID productTypeId is preserved', () => {
    expect(normalizeProductFilters({ productTypeId: VALID_UUID }).productTypeId).toBe(VALID_UUID);
  });

  it('valid UUID categoryId is preserved', () => {
    expect(normalizeProductFilters({ categoryId: VALID_UUID }).categoryId).toBe(VALID_UUID);
  });

  it('non-UUID productTypeId is rejected (treated as undefined)', () => {
    expect(normalizeProductFilters({ productTypeId: 'not-a-uuid' }).productTypeId).toBeUndefined();
  });

  it('non-UUID categoryId is rejected (treated as undefined)', () => {
    expect(normalizeProductFilters({ categoryId: 'invalid-id-12345' }).categoryId).toBeUndefined();
  });

  it('empty-string productTypeId is rejected', () => {
    expect(normalizeProductFilters({ productTypeId: '' }).productTypeId).toBeUndefined();
  });

  it('malformed UUID (wrong version digit) is rejected', () => {
    expect(
      normalizeProductFilters({ productTypeId: '123e4567-e89b-99d3-a456-426614174000' }).productTypeId,
    ).toBeUndefined();
  });

  it('invalid UUID does not alter other filters', () => {
    const result = normalizeProductFilters({ productTypeId: 'bad', sortBy: 'price', page: 2 });
    expect(result.productTypeId).toBeUndefined();
    expect(result.sortBy).toBe('price');
    expect(result.page).toBe(2);
  });

  it('invalid productTypeId and valid categoryId: only categoryId preserved', () => {
    const result = normalizeProductFilters({ productTypeId: 'bad', categoryId: VALID_UUID });
    expect(result.productTypeId).toBeUndefined();
    expect(result.categoryId).toBe(VALID_UUID);
  });
});

// ── Params normalization ──────────────────────────────────────────────────────

describe('normalizeProductFilters — params', () => {
  it('params keys are sorted alphabetically', () => {
    const result = normalizeProductFilters({
      params: { z: '1', a: '2', m: '3' },
    });
    expect(Object.keys(result.params!)).toEqual(['a', 'm', 'z']);
  });

  it('params entries with empty values are stripped', () => {
    const result = normalizeProductFilters({
      params: { ram: '16', storage: '' },
    });
    expect(result.params).toEqual({ ram: '16' });
  });

  it('all-empty params produces undefined params field', () => {
    const result = normalizeProductFilters({ params: { a: '' } });
    expect(result.params).toBeUndefined();
  });
});