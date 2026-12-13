export type ParameterType = 'STRING' | 'NUMBER' | 'BOOLEAN' | 'ENUM';

export interface ProductType {
  id: string;
  name: string;
  slug: string;
  createdAt: string;
}

export interface CategoryParameter {
  id: string;
  categoryId: string;
  name: string;
  key: string;
  unit: string | null;
  type: ParameterType;
  options: string[];
  sortOrder: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  productTypeId: string;
  createdAt: string;
}

export interface CategoryDetail extends Category {
  parameters: CategoryParameter[];
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: string;
  stock: number;
  imageUrls: string[];
  productTypeId: string;
  categoryId: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  parameters: ProductParameter[];
}

export interface ProductParameter {
  key: string;
  name: string;
  unit: string | null;
  value: string;
}

export interface ProductDetail extends Product {
  parameters: ProductParameter[];
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}

export type PaginatedProducts = PaginatedResponse<Product>;

export interface ApiErrorBody {
  error: string;
  details?: unknown;
}

export interface ProductListFilters {
  productTypeId?: string;
  categoryId?: string;
  search?: string;
  params?: Record<string, string>;
  sortBy?: 'price' | 'name' | 'createdAt';
  sortDir?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}