import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '../services/queryKeys';
import { getCategories, getCategory } from '../services/categoryService';
import { isValidUuid } from '../utils/isValidUuid';

export function useCategories(productTypeId?: string) {
  return useQuery({
    queryKey: queryKeys.categories.list(productTypeId),
    queryFn: ({ signal }) => getCategories(productTypeId, signal),
  });
}

export function useCategory(id: string | undefined) {
  return useQuery({
    queryKey: queryKeys.categories.detail(id ?? ''),
    queryFn: ({ signal }) => getCategory(id!, signal),
    enabled: isValidUuid(id),
  });
}