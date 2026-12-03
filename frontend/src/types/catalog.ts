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