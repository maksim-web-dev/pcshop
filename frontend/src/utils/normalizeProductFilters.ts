import type { ProductListFilters } from '../types/api';
import { isValidUuid } from './isValidUuid';

export const DEFAULT_PAGE = 1;
export const DEFAULT_LIMIT = 20;
// Backend default sort: createdAt ascending (matches Fastify /products implementation).
// Including these in normalization ensures that {} and {sortBy:'createdAt',sortDir:'asc'}
// produce identical cache keys and HTTP requests.
export const DEFAULT_SORT_BY = 'createdAt' as const;
export const DEFAULT_SORT_DIR = 'asc' as const;

// {6, 10, 20, 50, 100}: 6 is the homepage featured count; 10/20/50/100 are catalog page sizes.
// parseCatalogUrl enforces {10,20,50,100} for the catalog; homepage passes 6 directly.
const VALID_LIMITS = new Set([6, 10, 20, 50, 100]);
const VALID_SORT_BY = new Set(['price', 'name', 'createdAt']);
const VALID_SORT_DIR = new Set(['asc', 'desc']);

/**
 * Canonical normalization shared by queryKeys and the URL serializer.
 * Ensures that logically equivalent filter sets produce identical cache keys and
 * HTTP requests regardless of which defaults are stated explicitly.
 *
 * Rules applied:
 * - page defaults to 1; non-positive/non-integer values replaced with default
 * - limit defaults to 20; values not in {6,10,20,50,100} replaced with default
 * - empty string optional fields (productTypeId, categoryId, search) omitted
 * - productTypeId and categoryId must be valid UUIDs when present (backend Zod validation)
 * - sortBy defaults to 'createdAt' (backend default); invalid values replaced
 * - sortDir defaults to 'asc' (backend default); invalid values replaced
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

  const productTypeId = isValidUuid(filters.productTypeId) ? filters.productTypeId : undefined;
  const categoryId = isValidUuid(filters.categoryId) ? filters.categoryId : undefined;
  const search = filters.search || undefined;

  // Always include sort fields (using backend defaults when not specified) so that
  // {} and {sortBy:'createdAt',sortDir:'asc'} produce the same cache key.
  const sortBy: ProductListFilters['sortBy'] =
    filters.sortBy && VALID_SORT_BY.has(filters.sortBy)
      ? (filters.sortBy as ProductListFilters['sortBy'])
      : DEFAULT_SORT_BY;
  const sortDir: ProductListFilters['sortDir'] =
    filters.sortDir && VALID_SORT_DIR.has(filters.sortDir)
      ? (filters.sortDir as ProductListFilters['sortDir'])
      : DEFAULT_SORT_DIR;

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
    sortBy,
    sortDir,
    ...(productTypeId !== undefined && { productTypeId }),
    ...(categoryId !== undefined && { categoryId }),
    ...(search !== undefined && { search }),
    ...(params !== undefined && { params }),
  };
}