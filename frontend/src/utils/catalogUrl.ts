import type { CatalogState } from '../types/catalog';
import type { ProductListFilters } from '../types/api';
import { normalizeProductFilters, DEFAULT_PAGE, DEFAULT_LIMIT } from './normalizeProductFilters';

export { DEFAULT_PAGE, DEFAULT_LIMIT };

const VALID_SORT_BY = ['price', 'name', 'createdAt'] as const;
const VALID_SORT_DIR = ['asc', 'desc'] as const;
// Catalog URL accepts 10/12/20/50/100 as user-selectable limits.
// 4 and 6 are intentionally excluded — they are for internal queries (related, homepage) only.
const VALID_LIMITS = new Set([10, 12, 20, 50, 100]);

export function parseCatalogUrl(
  searchParams: URLSearchParams,
  defaultLimit: number = DEFAULT_LIMIT,
): CatalogState {
  const productTypeId = searchParams.get('productTypeId') || undefined;
  const categoryId = searchParams.get('categoryId') || undefined;
  const search = searchParams.get('search') || undefined;

  const sortByRaw = searchParams.get('sortBy');
  const sortBy = VALID_SORT_BY.includes(sortByRaw as typeof VALID_SORT_BY[number])
    ? (sortByRaw as CatalogState['sortBy'])
    : undefined;

  const sortDirRaw = searchParams.get('sortDir');
  const sortDir = VALID_SORT_DIR.includes(sortDirRaw as typeof VALID_SORT_DIR[number])
    ? (sortDirRaw as CatalogState['sortDir'])
    : undefined;

  const pageRaw = Number(searchParams.get('page'));
  const page = Number.isInteger(pageRaw) && pageRaw >= 1 ? pageRaw : DEFAULT_PAGE;

  const limitRaw = Number(searchParams.get('limit'));
  const limit = VALID_LIMITS.has(limitRaw) ? limitRaw : defaultLimit;

  const params: Record<string, string> = {};
  for (const [key, value] of searchParams.entries()) {
    if (key.startsWith('params.')) {
      const paramKey = key.slice(7);
      if (paramKey && value) params[paramKey] = value;
    }
  }

  return { productTypeId, categoryId, search, params, sortBy, sortDir, page, limit };
}

export function serializeCatalogUrl(
  state: CatalogState,
  defaultLimit: number = DEFAULT_LIMIT,
): URLSearchParams {
  const sp = new URLSearchParams();
  if (state.productTypeId) sp.set('productTypeId', state.productTypeId);
  if (state.categoryId) sp.set('categoryId', state.categoryId);
  if (state.search) sp.set('search', state.search);
  if (state.sortBy) sp.set('sortBy', state.sortBy);
  if (state.sortDir) sp.set('sortDir', state.sortDir);
  if (state.page !== DEFAULT_PAGE) sp.set('page', String(state.page));
  if (state.limit !== defaultLimit) sp.set('limit', String(state.limit));
  for (const [key, value] of Object.entries(state.params)) {
    if (key && value) sp.set(`params.${key}`, value);
  }
  return sp;
}

export function buildProductQueryString(filters: ProductListFilters): string {
  const f = normalizeProductFilters(filters);
  const sp = new URLSearchParams();
  if (f.productTypeId) sp.set('productTypeId', f.productTypeId);
  if (f.categoryId) sp.set('categoryId', f.categoryId);
  if (f.search) sp.set('search', f.search);
  if (f.sortBy) sp.set('sortBy', f.sortBy);
  if (f.sortDir) sp.set('sortDir', f.sortDir);
  sp.set('page', String(f.page));
  sp.set('limit', String(f.limit));
  if (f.params) {
    for (const [key, value] of Object.entries(f.params)) {
      sp.set(`params.${key}`, value);
    }
  }
  return sp.toString();
}

function paramsEqual(a: Record<string, string>, b: Record<string, string>): boolean {
  const aKeys = Object.keys(a).sort();
  const bKeys = Object.keys(b).sort();
  if (aKeys.length !== bKeys.length) return false;
  return aKeys.every((k, i) => bKeys[i] === k && a[k] === b[k]);
}

export function shouldResetPage(
  prev: CatalogState,
  next: Omit<CatalogState, 'page'>,
): boolean {
  return (
    prev.productTypeId !== next.productTypeId ||
    prev.categoryId !== next.categoryId ||
    prev.search !== next.search ||
    !paramsEqual(prev.params, next.params) ||
    prev.sortBy !== next.sortBy ||
    prev.sortDir !== next.sortDir
  );
}

export function applyCatalogChange(
  current: CatalogState,
  change: Partial<CatalogState>,
): CatalogState {
  const next = { ...current, ...change };
  if (shouldResetPage(current, next) && change.page === undefined) {
    next.page = DEFAULT_PAGE;
  }
  return next;
}