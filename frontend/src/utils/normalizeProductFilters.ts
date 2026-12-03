import type { ProductListFilters } from '../types/api';

export const DEFAULT_PAGE = 1;
export const DEFAULT_LIMIT = 20;

const VALID_LIMITS = new Set([10, 20, 50, 100]);
const VALID_SORT_BY = new Set(['price', 'name', 'createdAt']);
const VALID_SORT_DIR = new Set(['asc', 'desc']);

/**
 * Canonical normalization shared by queryKeys and the URL serializer.
 * Ensures that logically equivalent filter sets produce identical cache keys and
 * HTTP requests regardless of which defaults are stated explicitly.
 *
 * Rules applied:
 * - page defaults to 1; non-positive/non-integer values replaced with default
 * - limit defaults to 20; values not in {10,20,50,100} replaced with default
 * - empty string optional fields (productTypeId, categoryId, search) omitted
 * - sortBy/sortDir values not in the allowed set omitted
 * - params keys with empty key or value stripped; remaining keys sorted
 * - empty params map omitted entirely
 */
export function normalizeProductFilters(filters: ProductListFilters): ProductListFilters {
  const page =
    filters.page != null && Number.isInteger(filters.page) && filters.page >= 1
      ? filters.page
      : DEFAULT_PAGE;

  const limit =
    filters.limit != null && VALID_LIMITS.has(filters.limit)
      ? filters.limit
      : DEFAULT_LIMIT;

  const productTypeId = filters.productTypeId || undefined;
  const categoryId = filters.categoryId || undefined;
  const search = filters.search || undefined;

  const sortBy =
    filters.sortBy && VALID_SORT_BY.has(filters.sortBy) ? filters.sortBy : undefined;
  const sortDir =
    filters.sortDir && VALID_SORT_DIR.has(filters.sortDir) ? filters.sortDir : undefined;

  const rawParams = filters.params ?? {};
  const sortedKeys = Object.keys(rawParams)
    .filter((k) => k && rawParams[k])
    .sort();
  const params =
    sortedKeys.length > 0
      ? Object.fromEntries(sortedKeys.map((k) => [k, rawParams[k]]))
      : undefined;

  return {
    page,
    limit,
    ...(productTypeId !== undefined && { productTypeId }),
    ...(categoryId !== undefined && { categoryId }),
    ...(search !== undefined && { search }),
    ...(sortBy !== undefined && { sortBy }),
    ...(sortDir !== undefined && { sortDir }),
    ...(params !== undefined && { params }),
  };
}