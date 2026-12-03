import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '../services/queryKeys';
import { getCategoryParameterValues } from '../services/categoryService';
import { isValidUuid } from '../utils/isValidUuid';

export function useCategoryParameterValues(
  categoryId: string | undefined,
  key: string | undefined,
) {
  return useQuery({
    queryKey: queryKeys.categories.parameterValues(categoryId ?? '', key ?? ''),
    queryFn: ({ signal }) => getCategoryParameterValues(categoryId!, key!, signal),
    enabled: isValidUuid(categoryId) && Boolean(key),
  });
}