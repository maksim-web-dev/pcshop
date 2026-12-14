import { useMemo, useCallback } from 'react';
import { useThemeStore } from '../store/themeStore';
import { useCartStore } from '../store/cartStore';
import { useProductTypes } from '../hooks/useProductTypes';
import { useProducts } from '../hooks/useProducts';
import { HeroBanner } from '../components/domain/HeroBanner';
import { CategoryGrid } from '../components/domain/CategoryGrid';
import { FeaturedProducts } from '../components/domain/FeaturedProducts';
import { ErrorState } from '../components/domain/ErrorState';
import { EmptyState } from '../components/domain/EmptyState';
import type { HeroBannerProps } from '../components/domain/HeroBanner';
import type { ThemeName } from '../types/theme';
import { mapProductToCard } from '../utils/mapProductToCard';

// ── Theme-specific content ────────────────────────────────────────────────────

// AI-generated assets — provenance recorded in structure/steps/phase06-ai-quality-assurance/artifacts/step67/asset-requirements.md
const CATEGORY_IMAGES: Record<string, string> = {
  keyboard: '/images/categories/keyboards.webp',
  laptop: '/images/categories/laptops.webp',
  monitor: '/images/categories/monitors.webp',
  mouse: '/images/categories/mice.webp',
  pc: '/images/categories/pcs.webp',
};

const HERO_CONFIGS: Record<ThemeName, HeroBannerProps> = {
  professional: {
    headline: 'Build Your Perfect PC',
    subheadline:
      'Laptops, components, and peripherals — hardware you can trust, clearly specified.',
    ctaLabel: 'Shop Now',
    ctaHref: '/catalog',
    secondaryCta: { label: 'Browse All Products', href: '/catalog' },
    backgroundImageUrl: '/images/hero/professional.webp',
    backgroundImageAlt: 'High-performance laptop and desktop setup',
    backgroundImageWidth: 1200,
    backgroundImageHeight: 720,
  },
  gaming: {
    headline: 'DOMINATE YOUR BUILD',
    subheadline: 'Next-gen gaming laptops. No compromises.',
    ctaLabel: 'SHOP LAPTOPS',
    ctaHref: '/catalog',
    backgroundImageUrl: '/images/hero/gaming.webp',
    backgroundImageAlt: 'Gaming laptop with RGB lighting',
    backgroundImageWidth: 1200,
    backgroundImageHeight: 870,
  },
  premium: {
    headline: 'Crafted for Performance',
    subheadline: 'Powerful hardware, carefully selected for performance-focused buyers.',
    ctaLabel: 'Shop Laptops',
    ctaHref: '/catalog',
    backgroundImageUrl: '/images/hero/premium.webp',
    backgroundImageAlt: 'Premium laptop on clean workspace',
    backgroundImageWidth: 1200,
    backgroundImageHeight: 780,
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

const FEATURED_COLUMNS: Record<
  ThemeName,
  { mobile: 1 | 2; tablet: 1 | 2 | 3 | 4; desktop: 1 | 2 | 3 | 4 }
> = {
  gaming: { mobile: 2, tablet: 2, desktop: 3 },
  professional: { mobile: 2, tablet: 2, desktop: 3 },
  premium: { mobile: 1, tablet: 2, desktop: 3 },
};

const CARD_CTA_VARIANT: Record<ThemeName, 'primary' | 'secondary'> = {
  professional: 'primary',
  gaming: 'primary',
  premium: 'secondary',
};

// ── Component ─────────────────────────────────────────────────────────────────

export function HomePage() {
  const theme = useThemeStore((s) => s.theme);
  const addItem = useCartStore((s) => s.addItem);

  const {
    data: productTypesData,
    isLoading: typesLoading,
    isError: typesError,
    refetch: refetchTypes,
  } = useProductTypes();
  const {
    data: productsData,
    isLoading: productsLoading,
    isError: productsError,
    refetch,
  } = useProducts({ limit: 6, sortBy: 'createdAt', sortDir: 'desc' });

  const categories = useMemo(
    () =>
      (productTypesData ?? []).map((pt) => ({
        id: pt.id,
        name: pt.name,
        slug: pt.slug,
        imageUrl: CATEGORY_IMAGES[pt.slug],
        imageAlt: `${pt.name} products`,
      })),
    [productTypesData],
  );

  const laptopTypeId = useMemo(
    () =>
      (productTypesData ?? []).find((pt) => pt.slug === 'laptop' || pt.slug === 'laptops')?.id ??
      null,
    [productTypesData],
  );

  const heroProps = useMemo((): HeroBannerProps => {
    const base = HERO_CONFIGS[theme];
    if ((theme === 'gaming' || theme === 'premium') && laptopTypeId) {
      return { ...base, ctaHref: `/catalog?productTypeId=${laptopTypeId}` };
    }
    return base;
  }, [theme, laptopTypeId]);

  const cardProducts = useMemo(() => {
    const ptypes = productTypesData ?? [];
    return (productsData?.data ?? []).map((p) => mapProductToCard(p, { productTypes: ptypes }));
  }, [productTypesData, productsData]);

  const handleAddToCart = useCallback(
    (productId: string) => {
      const p = cardProducts.find((c) => c.id === productId);
      if (p) addItem(productId, p.name, p.price, 1, p.stockCount);
    },
    [cardProducts, addItem],
  );

  return (
    <main id="main-content">
      <HeroBanner {...heroProps} />
      <div className="max-w-page mx-auto px-4 md:px-gutter py-12 space-y-16">
        {typesError ? (
          <ErrorState
            message="Unable to load categories"
            retry={() => {
              void refetchTypes();
            }}
          />
        ) : (
          <CategoryGrid
            categories={categories}
            loading={typesLoading}
            title={CATEGORY_TITLES[theme]}
          />
        )}
        {productsError ? (
          <ErrorState
            message="Unable to load products"
            retry={() => {
              void refetch();
            }}
          />
        ) : !productsLoading && productsData?.meta?.total === 0 ? (
          <EmptyState />
        ) : (
          <FeaturedProducts
            products={cardProducts}
            loading={productsLoading}
            title={FEATURED_TITLES[theme]}
            onAddToCart={handleAddToCart}
            columns={FEATURED_COLUMNS[theme]}
            ctaVariant={CARD_CTA_VARIANT[theme]}
          />
        )}
      </div>
    </main>
  );
}