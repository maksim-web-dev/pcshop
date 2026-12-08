import { describe, it, expect } from 'vitest';
import {
  parseCatalogUrl,
  serializeCatalogUrl,
  buildProductQueryString,
  applyCatalogChange,
  DEFAULT_PAGE,
  DEFAULT_LIMIT,
} from '../utils/catalogUrl';
import type { CatalogState } from '../types/catalog';

// ── Helper ────────────────────────────────────────────────────────────────────

function sp(qs: string): URLSearchParams {
  return new URLSearchParams(qs);
}

function defaultState(overrides: Partial<CatalogState> = {}): CatalogState {
  return {
    page: DEFAULT_PAGE,
    limit: DEFAULT_LIMIT,
    params: {},
    ...overrides,
  };
}

// ── parseCatalogUrl ───────────────────────────────────────────────────────────

describe('parseCatalogUrl', () => {
  it('empty params → defaults (page=1, limit=20, params={})', () => {
    const result = parseCatalogUrl(sp(''));
    expect(result.page).toBe(1);
    expect(result.limit).toBe(20);
    expect(result.params).toEqual({});
    expect(result.productTypeId).toBeUndefined();
    expect(result.categoryId).toBeUndefined();
    expect(result.search).toBeUndefined();
    expect(result.sortBy).toBeUndefined();
    expect(result.sortDir).toBeUndefined();
  });

  it('parses valid productTypeId, categoryId, search', () => {
    const result = parseCatalogUrl(sp('productTypeId=pt-1&categoryId=cat-1&search=laptop'));
    expect(result.productTypeId).toBe('pt-1');
    expect(result.categoryId).toBe('cat-1');
    expect(result.search).toBe('laptop');
  });

  it('parses params.ram=16&params.storage=512 into params object', () => {
    const result = parseCatalogUrl(sp('params.ram=16&params.storage=512'));
    expect(result.params).toEqual({ ram: '16', storage: '512' });
  });

  it('invalid sortBy ("invalid") → undefined', () => {
    const result = parseCatalogUrl(sp('sortBy=invalid'));
    expect(result.sortBy).toBeUndefined();
  });

  it('valid sortBy values are accepted', () => {
    expect(parseCatalogUrl(sp('sortBy=price')).sortBy).toBe('price');
    expect(parseCatalogUrl(sp('sortBy=name')).sortBy).toBe('name');
    expect(parseCatalogUrl(sp('sortBy=createdAt')).sortBy).toBe('createdAt');
  });

  it('valid sortDir values are accepted', () => {
    expect(parseCatalogUrl(sp('sortDir=asc')).sortDir).toBe('asc');
    expect(parseCatalogUrl(sp('sortDir=desc')).sortDir).toBe('desc');
  });

  it('invalid sortDir → undefined', () => {
    const result = parseCatalogUrl(sp('sortDir=wrong'));
    expect(result.sortDir).toBeUndefined();
  });

  it('page=0 → page=1', () => {
    const result = parseCatalogUrl(sp('page=0'));
    expect(result.page).toBe(1);
  });

  it('page=-1 → page=1', () => {
    const result = parseCatalogUrl(sp('page=-1'));
    expect(result.page).toBe(1);
  });

  it('limit=200 → limit=20 (not in valid set {10,20,50,100})', () => {
    const result = parseCatalogUrl(sp('limit=200'));
    expect(result.limit).toBe(20);
  });

  it('limit=30 → limit=20 (not in valid set {10,20,50,100})', () => {
    const result = parseCatalogUrl(sp('limit=30'));
    expect(result.limit).toBe(20);
  });

  it('limit=0 → limit=20', () => {
    const result = parseCatalogUrl(sp('limit=0'));
    expect(result.limit).toBe(20);
  });

  it('valid page=3, limit=50', () => {
    const result = parseCatalogUrl(sp('page=3&limit=50'));
    expect(result.page).toBe(3);
    expect(result.limit).toBe(50);
  });

  it('limit=100 is accepted (at boundary)', () => {
    const result = parseCatalogUrl(sp('limit=100'));
    expect(result.limit).toBe(100);
  });

  it('ignores params. keys with empty value', () => {
    const result = parseCatalogUrl(sp('params.ram=&params.storage=512'));
    expect(result.params).toEqual({ storage: '512' });
  });
});

// ── serializeCatalogUrl ───────────────────────────────────────────────────────

describe('serializeCatalogUrl', () => {
  it('defaults (page=1, limit=20) → empty string (defaults omitted)', () => {
    const state = defaultState();
    const result = serializeCatalogUrl(state);
    expect(result.toString()).toBe('');
  });

  it('page=2 → includes page=2', () => {
    const state = defaultState({ page: 2 });
    const result = serializeCatalogUrl(state);
    expect(result.get('page')).toBe('2');
  });

  it('non-default limit → included', () => {
    const state = defaultState({ limit: 50 });
    const result = serializeCatalogUrl(state);
    expect(result.get('limit')).toBe('50');
  });

  it('params object → params.key=value format', () => {
    const state = defaultState({ params: { ram: '16' } });
    const result = serializeCatalogUrl(state);
    expect(result.get('params.ram')).toBe('16');
  });

  it('productTypeId, categoryId, search included when set', () => {
    const state = defaultState({ productTypeId: 'pt-1', categoryId: 'cat-1', search: 'laptop' });
    const result = serializeCatalogUrl(state);
    expect(result.get('productTypeId')).toBe('pt-1');
    expect(result.get('categoryId')).toBe('cat-1');
    expect(result.get('search')).toBe('laptop');
  });

  it('sortBy and sortDir included when set', () => {
    const state = defaultState({ sortBy: 'price', sortDir: 'asc' });
    const result = serializeCatalogUrl(state);
    expect(result.get('sortBy')).toBe('price');
    expect(result.get('sortDir')).toBe('asc');
  });

  it('round-trip: serialize then parse returns equivalent state', () => {
    const state = defaultState({
      productTypeId: 'pt-1',
      categoryId: 'cat-2',
      search: 'gpu',
      sortBy: 'price',
      sortDir: 'desc',
      page: 3,
      limit: 50,
      params: { ram: '16', storage: '512' },
    });
    const serialized = serializeCatalogUrl(state);
    const parsed = parseCatalogUrl(serialized);
    expect(parsed).toEqual(state);
  });
});

// ── buildProductQueryString ───────────────────────────────────────────────────

describe('buildProductQueryString', () => {
  it('always includes page and limit', () => {
    const qs = buildProductQueryString({ page: 1, limit: 20 });
    expect(qs).toContain('page=1');
    expect(qs).toContain('limit=20');
  });

  it('uses DEFAULT_PAGE and DEFAULT_LIMIT when not provided', () => {
    const qs = buildProductQueryString({});
    expect(qs).toContain(`page=${DEFAULT_PAGE}`);
    expect(qs).toContain(`limit=${DEFAULT_LIMIT}`);
  });

  it('params → dot notation in output', () => {
    const qs = buildProductQueryString({ page: 1, limit: 20, params: { ram: '16' } });
    expect(qs).toContain('params.ram=16');
  });

  it('no dynamic params → no params. keys in output', () => {
    const qs = buildProductQueryString({ page: 1, limit: 20 });
    expect(qs).not.toContain('params.');
  });

  it('special chars in search are URL-encoded', () => {
    const qs = buildProductQueryString({ search: 'hello world' });
    // URLSearchParams encodes space as + or %20
    expect(qs).toMatch(/search=hello[+%20]world/);
  });

  it('productTypeId and categoryId included when provided', () => {
    const ptId = '123e4567-e89b-12d3-a456-426614174000';
    const catId = '223e4567-e89b-12d3-a456-426614174001';
    const qs = buildProductQueryString({ productTypeId: ptId, categoryId: catId });
    expect(qs).toContain(`productTypeId=${ptId}`);
    expect(qs).toContain(`categoryId=${catId}`);
  });

  it('sortBy and sortDir included when provided', () => {
    const qs = buildProductQueryString({ sortBy: 'price', sortDir: 'desc' });
    expect(qs).toContain('sortBy=price');
    expect(qs).toContain('sortDir=desc');
  });

  it('ignores params entries with empty keys or values', () => {
    const qs = buildProductQueryString({ params: { ram: '16', '': 'ignored', storage: '' } });
    expect(qs).toContain('params.ram=16');
    expect(qs).not.toContain('params.=ignored');
    expect(qs).not.toContain('params.storage=');
  });
});

// ── applyCatalogChange ────────────────────────────────────────────────────────

describe('applyCatalogChange', () => {
  it('filter change (new categoryId) → page resets to 1', () => {
    const current = defaultState({ categoryId: 'old-cat', page: 3 });
    const result = applyCatalogChange(current, { categoryId: 'new-cat' });
    expect(result.categoryId).toBe('new-cat');
    expect(result.page).toBe(1);
  });

  it('filter change with explicit page → page not reset', () => {
    const current = defaultState({ categoryId: 'old-cat', page: 3 });
    const result = applyCatalogChange(current, { categoryId: 'new-cat', page: 5 });
    expect(result.categoryId).toBe('new-cat');
    expect(result.page).toBe(5);
  });

  it('page-only change → page changes, no reset', () => {
    const current = defaultState({ page: 1 });
    const result = applyCatalogChange(current, { page: 4 });
    expect(result.page).toBe(4);
  });

  it('productTypeId change → page resets to 1', () => {
    const current = defaultState({ productTypeId: 'pt-old', page: 2 });
    const result = applyCatalogChange(current, { productTypeId: 'pt-new' });
    expect(result.productTypeId).toBe('pt-new');
    expect(result.page).toBe(1);
  });

  it('search change → page resets to 1', () => {
    const current = defaultState({ search: 'old', page: 5 });
    const result = applyCatalogChange(current, { search: 'new' });
    expect(result.search).toBe('new');
    expect(result.page).toBe(1);
  });

  it('params change → page resets to 1', () => {
    const current = defaultState({ params: { ram: '8' }, page: 2 });
    const result = applyCatalogChange(current, { params: { ram: '16' } });
    expect(result.params).toEqual({ ram: '16' });
    expect(result.page).toBe(1);
  });

  it('same params in different key order → no page reset', () => {
    const current = defaultState({ params: { ram: '16', storage: '512' }, page: 2 });
    const result = applyCatalogChange(current, { params: { storage: '512', ram: '16' } });
    expect(result.page).toBe(2);
  });

  it('sortBy change → page resets to 1', () => {
    const current = defaultState({ sortBy: 'name', page: 3 });
    const result = applyCatalogChange(current, { sortBy: 'price' });
    expect(result.sortBy).toBe('price');
    expect(result.page).toBe(1);
  });

  it('sortDir change → page resets to 1', () => {
    const current = defaultState({ sortDir: 'asc', page: 3 });
    const result = applyCatalogChange(current, { sortDir: 'desc' });
    expect(result.sortDir).toBe('desc');
    expect(result.page).toBe(1);
  });

  it('unchanged filters → page not reset', () => {
    const current = defaultState({ categoryId: 'cat-1', page: 3 });
    const result = applyCatalogChange(current, { categoryId: 'cat-1' });
    expect(result.page).toBe(3);
  });

  it('limit-only change → no page reset', () => {
    const current = defaultState({ page: 2 });
    const result = applyCatalogChange(current, { limit: 50 });
    expect(result.limit).toBe(50);
    expect(result.page).toBe(2);
  });
});