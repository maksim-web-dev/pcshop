import { describe, it, expect } from 'vitest';
import { queryKeys } from '../services/queryKeys';

// ── Helper ────────────────────────────────────────────────────────────────────

function key(arr: readonly unknown[]): string {
  return JSON.stringify(arr);
}

// ── productTypes ──────────────────────────────────────────────────────────────

describe('queryKeys.productTypes', () => {
  it('list() returns [productTypes, list]', () => {
    expect(key(queryKeys.productTypes.list())).toBe(JSON.stringify(['productTypes', 'list']));
  });

  it('list() is deterministic (same call twice → same key)', () => {
    expect(key(queryKeys.productTypes.list())).toBe(key(queryKeys.productTypes.list()));
  });

  it('all() returns [productTypes]', () => {
    expect(key(queryKeys.productTypes.all())).toBe(JSON.stringify(['productTypes']));
  });
});

// ── categories ────────────────────────────────────────────────────────────────

describe('queryKeys.categories', () => {
  it('list() without productTypeId → consistent key', () => {
    const k1 = key(queryKeys.categories.list());
    const k2 = key(queryKeys.categories.list(undefined));
    expect(k1).toBe(k2);
  });

  it('list(uuid-1) vs list(uuid-2) → different keys', () => {
    expect(key(queryKeys.categories.list('uuid-1'))).not.toBe(
      key(queryKeys.categories.list('uuid-2')),
    );
  });

  it('list() vs list(uuid) → different keys', () => {
    expect(key(queryKeys.categories.list())).not.toBe(
      key(queryKeys.categories.list('some-uuid')),
    );
  });

  it('detail(uuid-1) contains uuid-1', () => {
    const k = key(queryKeys.categories.detail('uuid-1'));
    expect(k).toContain('uuid-1');
  });

  it('detail(uuid-1) vs detail(uuid-2) → different keys', () => {
    expect(key(queryKeys.categories.detail('uuid-1'))).not.toBe(
      key(queryKeys.categories.detail('uuid-2')),
    );
  });

  it('parameterValues(cid, ram) contains both cid and ram', () => {
    const k = key(queryKeys.categories.parameterValues('cid', 'ram'));
    expect(k).toContain('cid');
    expect(k).toContain('ram');
  });

  it('parameterValues with different key → different result', () => {
    expect(
      key(queryKeys.categories.parameterValues('cid', 'ram')),
    ).not.toBe(
      key(queryKeys.categories.parameterValues('cid', 'storage')),
    );
  });
});

// ── products ──────────────────────────────────────────────────────────────────

describe('queryKeys.products', () => {
  it('list({page:1, limit:20}) is deterministic', () => {
    const k1 = key(queryKeys.products.list({ page: 1, limit: 20 }));
    const k2 = key(queryKeys.products.list({ page: 1, limit: 20 }));
    expect(k1).toBe(k2);
  });

  it('params normalized by sort: {ram,storage} === {storage,ram}', () => {
    const k1 = key(queryKeys.products.list({ page: 1, params: { ram: '16', storage: '512' } }));
    const k2 = key(queryKeys.products.list({ page: 1, params: { storage: '512', ram: '16' } }));
    expect(k1).toBe(k2);
  });

  it('list({page:1}) vs list({page:2}) → different keys', () => {
    expect(key(queryKeys.products.list({ page: 1 }))).not.toBe(
      key(queryKeys.products.list({ page: 2 })),
    );
  });

  it('detail(uuid-1) contains uuid-1', () => {
    const k = key(queryKeys.products.detail('uuid-1'));
    expect(k).toContain('uuid-1');
  });

  it('detail(uuid-1) vs detail(uuid-2) → different keys', () => {
    expect(key(queryKeys.products.detail('uuid-1'))).not.toBe(
      key(queryKeys.products.detail('uuid-2')),
    );
  });

  it('list with different productTypeId → different keys', () => {
    const ptId1 = '123e4567-e89b-12d3-a456-426614174000';
    const ptId2 = '223e4567-e89b-12d3-a456-426614174001';
    expect(
      key(queryKeys.products.list({ page: 1, productTypeId: ptId1 })),
    ).not.toBe(
      key(queryKeys.products.list({ page: 1, productTypeId: ptId2 })),
    );
  });

  it('all() returns [products]', () => {
    expect(key(queryKeys.products.all())).toBe(JSON.stringify(['products']));
  });

  // ── Cache identity regression ───────────────────────────────────────────────
  // Verifies that logically equivalent filter sets share the same cache key.

  it('list({}) and list({page:1, limit:20}) produce the same cache key', () => {
    expect(key(queryKeys.products.list({}))).toBe(
      key(queryKeys.products.list({ page: 1, limit: 20 })),
    );
  });

  it('list with explicit defaults equals list without them', () => {
    expect(
      key(queryKeys.products.list({ page: 1, limit: 20, sortBy: undefined, params: {} })),
    ).toBe(key(queryKeys.products.list({})));
  });

  it('list with empty params equals list with no params', () => {
    expect(key(queryKeys.products.list({ params: {} }))).toBe(
      key(queryKeys.products.list({})),
    );
  });

  it('list with empty-string optional fields equals list with undefined', () => {
    expect(key(queryKeys.products.list({ productTypeId: '' }))).toBe(
      key(queryKeys.products.list({})),
    );
  });
});