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