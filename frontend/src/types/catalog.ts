/**
 * Filter types for FilterPanel and FilterDrawer.
 *
 * Keys match CategoryParameter.key from the backend API.
 * ActiveFilters uses string | null values per TD-07: backend supports one selected
 * value per parameter. null means unselected (no filter applied for that key).
 */

export interface FilterOption {
  value: string;
  label: string;
  count?: number;
}

export interface FilterConfig {
  key: string;
  title: string;
  options: FilterOption[];
  defaultExpanded?: boolean;
}

export type ActiveFilters = Record<string, string | null>;

export interface CatalogState {
  productTypeId?: string;
  categoryId?: string;
  search?: string;
  params: Record<string, string>;
  sortBy?: 'price' | 'name' | 'createdAt';
  sortDir?: 'asc' | 'desc';
  page: number;
  limit: number;
}