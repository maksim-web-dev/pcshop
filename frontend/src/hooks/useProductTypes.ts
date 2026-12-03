import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '../services/queryKeys';
import { getProductTypes } from '../services/productTypeService';

export function useProductTypes() {
  return useQuery({
    queryKey: queryKeys.productTypes.list(),
    queryFn: ({ signal }) => getProductTypes(signal),
  });
}