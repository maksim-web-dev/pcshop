import type { Product, ProductType, Category } from '../types/api';
import type { ProductCardData } from '../components/domain/ProductCard';

export function mapProductToCard(
  product: Product,
  options: { productTypes?: ProductType[]; categories?: Category[] } = {},
): ProductCardData {
  const categoryName =
    options.categories?.find((c) => c.id === product.categoryId)?.name ??
    options.productTypes?.find((pt) => pt.id === product.productTypeId)?.name ??
    '';

  const stockStatus: ProductCardData['stockStatus'] = !product.isActive
    ? 'discontinued'
    : product.stock > 0
      ? 'in_stock'
      : 'out_of_stock';

  return {
    id: product.id,
    name: product.name,
    slug: product.slug,
    price: product.price,
    imageUrl: product.imageUrls[0],
    imageAlt: product.name,
    categoryName,
    stockStatus,
    stockCount: product.stock,
    parameters: product.parameters,
  };
}