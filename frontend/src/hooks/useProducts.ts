import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { queryKeys } from '../services/queryKeys';
import { getProducts, getProduct } from '../services/productService';
import { isValidUuid } from '../utils/isValidUuid';
import type { ProductListFilters } from '../types/api';

export function useProducts(filters: ProductListFilters) {
  return useQuery({
    queryKey: queryKeys.products.list(filters),
    queryFn: ({ signal }) => getProducts(filters, signal),
    placeholderData: keepPreviousData,
  });
}

export function useProduct(id: string | undefined) {
  return useQuery({
    queryKey: queryKeys.products.detail(id ?? ''),
    queryFn: ({ signal }) => getProduct(id!, signal),
    enabled: isValidUuid(id),
  });
}

// Related products by category — only fires when categoryId is a valid UUID
export function useRelatedProducts(categoryId: string | undefined) {
  return useQuery({
    queryKey: queryKeys.products.list({ categoryId, limit: 4 }),
    queryFn: ({ signal }) => getProducts({ categoryId, limit: 4 }, signal),
    enabled: isValidUuid(categoryId),
  });
}