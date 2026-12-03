import type { ProductListFilters } from '../types/api';
import { normalizeProductFilters } from '../utils/normalizeProductFilters';

export const queryKeys = {
  productTypes: {
    all: () => ['productTypes'] as const,
    list: () => ['productTypes', 'list'] as const,
  },
  categories: {
    all: () => ['categories'] as const,
    list: (productTypeId?: string) =>
      ['categories', 'list', { productTypeId }] as const,
    detail: (id: string) => ['categories', 'detail', id] as const,
    parameterValues: (categoryId: string, key: string) =>
      ['categories', 'parameterValues', categoryId, key] as const,
  },
  products: {
    all: () => ['products'] as const,
    list: (filters: ProductListFilters) =>
      ['products', 'list', normalizeProductFilters(filters)] as const,
    detail: (id: string) => ['products', 'detail', id] as const,
  },
};