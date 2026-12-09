import { useMemo } from 'react';
import { useThemeStore } from '../store/themeStore';
import { useCartStore } from '../store/cartStore';
import { useProductTypes } from '../hooks/useProductTypes';
import { useProducts } from '../hooks/useProducts';
import { HeroBanner } from '../components/domain/HeroBanner';
import { CategoryGrid } from '../components/domain/CategoryGrid';
import { FeaturedProducts } from '../components/domain/FeaturedProducts';
import { ErrorState } from '../components/domain/ErrorState';
import type { HeroBannerProps } from '../components/domain/HeroBanner';
import type { ThemeName } from '../types/theme';
import type { ProductCardData } from '../components/domain/ProductCard';
import type { Product, ProductType } from '../types/api';

// ── Theme-specific content ────────────────────────────────────────────────────

const HERO_CONFIGS: Record<ThemeName, HeroBannerProps> = {
  professional: {
    headline: 'Build Your Perfect PC',
    subheadline:
      'Laptops, components, and peripherals — hardware you can trust, clearly specified.',
    ctaLabel: 'Shop Now',
    ctaHref: '/catalog',
    secondaryCta: { label: 'Browse All Products', href: '/catalog' },
  },
  gaming: {
    headline: 'DOMINATE YOUR BUILD',
    subheadline: 'Next-gen gaming laptops. No compromises.',
    ctaLabel: 'SHOP LAPTOPS',
    ctaHref: '/catalog',
  },
  premium: {
    headline: 'Crafted for Performance',
    subheadline: 'Powerful hardware, carefully selected for performance-focused buyers.',
    ctaLabel: 'Shop Laptops',
    ctaHref: '/catalog',
  },
};

const CATEGORY_TITLES: Record<ThemeName, string> = {
  professional: 'Shop by Category',
  premium: 'Explore by Category',
  gaming: 'SHOP BY CATEGORY',
};

const FEATURED_TITLES: Record<ThemeName, string> = {
  professional: 'Featured Products',
  premium: 'Featured Products',
  gaming: 'FEATURED HARDWARE',
};

// ── Data mapping ──────────────────────────────────────────────────────────────

function mapProductToCardData(product: Product, productTypes: ProductType[]): ProductCardData {
  const typeName = productTypes.find((pt) => pt.id === product.productTypeId)?.name ?? '';
  const stockStatus = !product.isActive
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
    categoryName: typeName,
    stockStatus,
    stockCount: product.stock,
  };
}

// ── Component ─────────────────────────────────────────────────────────────────

export function HomePage() {
  const theme = useThemeStore((s) => s.theme);
  const addItem = useCartStore((s) => s.addItem);

  const { data: productTypesData, isLoading: typesLoading } = useProductTypes();
  const {
    data: productsData,
    isLoading: productsLoading,
    isError: productsError,
    refetch,
  } = useProducts({ limit: 6, sortBy: 'createdAt', sortDir: 'desc' });

  const categories = useMemo(
    () => (productTypesData ?? []).map((pt) => ({ id: pt.id, name: pt.name, slug: pt.slug })),
    [productTypesData],
  );

  const cardProducts = useMemo(() => {
    const ptypes = productTypesData ?? [];
    return (productsData?.data ?? []).map((p) => mapProductToCardData(p, ptypes));
  }, [productTypesData, productsData]);

  return (
    <main id="main-content">
      <HeroBanner {...HERO_CONFIGS[theme]} />
      <div className="max-w-page mx-auto px-4 md:px-gutter py-12 space-y-16">
        <CategoryGrid
          categories={categories}
          loading={typesLoading}
          title={CATEGORY_TITLES[theme]}
        />
        {productsError ? (
          <ErrorState
            message="Unable to load products"
            retry={() => {
              void refetch();
            }}
          />
        ) : (
          <FeaturedProducts
            products={cardProducts}
            loading={productsLoading}
            title={FEATURED_TITLES[theme]}
            onAddToCart={addItem}
          />
        )}
      </div>
    </main>
  );
}