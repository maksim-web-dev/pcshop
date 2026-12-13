import { useMemo, useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useProduct, useRelatedProducts } from '../hooks/useProducts';
import { useCategory } from '../hooks/useCategories';
import { useProductTypes } from '../hooks/useProductTypes';
import { useThemeStore } from '../store/themeStore';
import { useCartStore } from '../store/cartStore';
import { Breadcrumbs } from '../components/app-shell/Breadcrumbs';
import { ProductGallery } from '../components/domain/ProductGallery';
import { PurchaseSection } from '../components/domain/PurchaseSection';
import { ProductDescription } from '../components/domain/ProductDescription';
import { SpecificationTable } from '../components/domain/SpecificationTable';
import { RelatedProducts } from '../components/domain/RelatedProducts';
import { SpecBadge } from '../components/domain/SpecBadge';
import { ErrorState } from '../components/domain/ErrorState';
import { Skeleton } from '../components/ui/Skeleton';
import { isValidUuid } from '../utils/isValidUuid';
import { mapProductToCard } from '../utils/mapProductToCard';
import type { GalleryImage } from '../components/domain/ProductGallery';
import type { SpecRow } from '../components/domain/SpecificationTable';
import type { ThemeName } from '../types/theme';

// ── Constants ─────────────────────────────────────────────────────────────────

// Minimum related products to show the section (fewer than this → hide)
const MIN_RELATED = 2;

const DESCRIPTION_HEADINGS: Record<ThemeName, string> = {
  professional: 'About this product',
  gaming: 'ABOUT THIS PRODUCT',
  premium: 'About this product',
};

const SPECS_HEADINGS: Record<ThemeName, string> = {
  professional: 'Technical specifications',
  gaming: 'SPECIFICATIONS',
  premium: 'Specifications',
};

const RELATED_HEADINGS: Record<ThemeName, string> = {
  professional: 'Related products',
  gaming: 'YOU MAY ALSO LIKE',
  premium: 'You may also like',
};

// ── Loading skeleton ──────────────────────────────────────────────────────────

function ProductPageSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading product">
      <div className="mb-4">
        <Skeleton variant="text" width="60%" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start">
        <div className="space-y-3">
          <div style={{ aspectRatio: 'var(--gallery-image-aspect)' }}>
            <Skeleton variant="rectangular" width="100%" height="100%" />
          </div>
          <div className="flex gap-2">
            {[0, 1, 2].map((i) => (
              <Skeleton key={i} variant="rectangular" width="80px" height="80px" />
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <Skeleton variant="text" width="40%" />
          <Skeleton variant="text" width="80%" height="2.25rem" />
          <Skeleton variant="text" width="30%" height="2rem" />
          <Skeleton variant="text" width="50%" />
          <Skeleton variant="rectangular" width="120px" height="44px" />
          <Skeleton variant="rectangular" width="100%" height="48px" />
        </div>
      </div>
    </div>
  );
}

// ── Not found ─────────────────────────────────────────────────────────────────

function ProductNotFound() {
  return (
    <div className="flex flex-col items-center text-center py-16 px-4">
      <h1 className="text-heading-lg font-heading text-text-heading mb-3">
        Product not found
      </h1>
      <p className="text-body-base font-body text-text-secondary mb-6 max-w-sm">
        This product is no longer available or does not exist.
      </p>
      <Link
        to="/catalog"
        className={[
          'inline-flex items-center justify-center min-h-[44px] px-6',
          'rounded-button text-body-sm font-body font-medium',
          'btn-primary bg-action-primary text-action-fg',
          'hover:bg-action-primary-hover',
          'focus-visible:outline focus-visible:outline-2',
          'focus-visible:outline-focus-ring focus-visible:outline-offset-2',
          'transition-colors duration-base',
        ].join(' ')}
      >
        Browse all products
      </Link>
    </div>
  );
}

// ── Component ─────────────────────────────────────────────────────────────────

export function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const theme = useThemeStore((s) => s.theme);
  const items = useCartStore((s) => s.items);
  const addItem = useCartStore((s) => s.addItem);

  // ── API calls ──────────────────────────────────────────────────────────────

  const {
    data: product,
    isLoading: productLoading,
    isError: productError,
    error: productQueryError,
    refetch: refetchProduct,
  } = useProduct(id);

  const categoryId = product?.categoryId;

  const { data: category, isLoading: categoryLoading } = useCategory(categoryId);
  const { data: productTypesData } = useProductTypes();
  const { data: relatedData, isLoading: relatedLoading } = useRelatedProducts(categoryId);

  // ── Error analysis ─────────────────────────────────────────────────────────

  const isInvalidId = !isValidUuid(id);

  const is404 =
    productError &&
    axios.isAxiosError(productQueryError) &&
    productQueryError.response?.status === 404;

  const isInactiveProduct =
    !productLoading && !productError && product != null && !product.isActive;

  const showNotFound = isInvalidId || !!is404 || isInactiveProduct;
  const showError = productError && !is404;

  // ── Cart remaining capacity ────────────────────────────────────────────────

  const inCartQty = items.find((i) => i.productId === product?.id)?.quantity ?? 0;
  const remaining = product != null
    ? Math.max(0, Math.min(product.stock, 99) - inCartQty)
    : 0;

  // ── Purchase status ────────────────────────────────────────────────────────

  const purchaseStatus: 'in_stock' | 'out_of_stock' | 'discontinued' | 'cart_limit' =
    !product?.isActive ? 'discontinued'
    : product.stock === 0 ? 'out_of_stock'
    : remaining === 0 ? 'cart_limit'
    : 'in_stock';

  // ── Derived content ────────────────────────────────────────────────────────

  const productTypes = productTypesData ?? [];
  const productType = productTypes.find((pt) => pt.id === product?.productTypeId);

  const breadcrumbs = useMemo(() => {
    const crumbs: { label: string; href?: string }[] = [{ label: 'Home', href: '/' }];
    if (productType) {
      crumbs.push({
        label: productType.name,
        href: `/catalog?productTypeId=${productType.id}`,
      });
    }
    if (category) {
      crumbs.push({
        label: category.name,
        href: `/catalog?categoryId=${category.id}`,
      });
    }
    if (product) {
      crumbs.push({ label: product.name });
    }
    return crumbs;
  }, [productType, category, product]);

  const galleryImages: GalleryImage[] = useMemo(
    () => (product?.imageUrls ?? []).map((url) => ({ url, alt: product?.name ?? '' })),
    [product],
  );

  const specs: SpecRow[] = useMemo(
    () =>
      (product?.parameters ?? []).map((p) => ({
        label: p.name,
        value: p.unit ? `${p.value} ${p.unit}` : p.value,
      })),
    [product],
  );

  const categoryLabel = useMemo(() => {
    const typeName = productType?.name ?? '';
    const catName = category?.name ?? '';
    if (typeName && catName) return `${typeName} · ${catName}`;
    return typeName || catName;
  }, [productType, category]);

  const relatedCards = useMemo(() => {
    return (relatedData?.data ?? [])
      .filter((p) => p.id !== id && p.isActive)
      .map((p) =>
        mapProductToCard(p, { categories: category ? [category] : [] }),
      );
  }, [relatedData, id, category]);

  // Show section only when >= MIN_RELATED products available
  const relatedForSection = relatedCards.length >= MIN_RELATED ? relatedCards : [];

  // ── Add-to-cart feedback ───────────────────────────────────────────────────

  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (!addedFeedback) return;
    const t = setTimeout(() => setAddedFeedback(false), 2000);
    return () => clearTimeout(t);
  }, [addedFeedback]);

  const handleAddToCart = useCallback(
    (
      productId: string,
      name: string,
      price: string | number,
      qty: number,
      maxStock?: number,
    ) => {
      const added = addItem(productId, name, price, qty, maxStock);
      if (added > 0) setAddedFeedback(true);
    },
    [addItem],
  );

  const handleRelatedAddToCart = useCallback(
    (productId: string) => {
      const p = relatedData?.data.find((r) => r.id === productId);
      if (!p || !p.isActive || p.stock === 0) return;
      addItem(productId, p.name, p.price, 1, p.stock);
    },
    [relatedData, addItem],
  );

  // ── Theme-specific strings ─────────────────────────────────────────────────

  const ctaVariant = 'primary';
  const descriptionHeading = DESCRIPTION_HEADINGS[theme] ?? DESCRIPTION_HEADINGS.professional;
  const specsHeading = SPECS_HEADINGS[theme] ?? SPECS_HEADINGS.professional;
  const relatedHeading = RELATED_HEADINGS[theme] ?? RELATED_HEADINGS.professional;

  // ── Render ─────────────────────────────────────────────────────────────────

  return (
    <main id="main-content">
      <div className="max-w-page mx-auto px-4 md:px-gutter py-6">

        {/* Loading */}
        {productLoading && <ProductPageSkeleton />}

        {/* API error */}
        {showError && (
          <ErrorState
            title="Unable to load product"
            message="The product could not be loaded. Please try again."
            retry={() => { void refetchProduct(); }}
          />
        )}

        {/* Not found / inactive */}
        {showNotFound && <ProductNotFound />}

        {/* Product content */}
        {!productLoading && !showError && !showNotFound && product && (
          <>
            {/* Breadcrumbs */}
            <div className="mb-4">
              <Breadcrumbs items={breadcrumbs} />
            </div>

            {/* Two-column product layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start mb-10">
              {/* Gallery */}
              <ProductGallery images={galleryImages} productName={product.name} />

              {/* Product info */}
              <div className="space-y-4">
                {/* Category label — shown when available, hidden while loading */}
                {!categoryLoading && categoryLabel && (
                  <p className="text-body-sm font-body text-text-muted">
                    {categoryLabel}
                  </p>
                )}
                {categoryLoading && (
                  <Skeleton variant="text" width="45%" />
                )}

                {/* Product name */}
                <h1 className="text-heading-lg font-page-h1 font-heading text-text-heading leading-tight">
                  {product.name}
                </h1>

                {/* Spec badges */}
                <SpecBadge parameters={product.parameters} theme={theme} />

                {/* Purchase controls */}
                <PurchaseSection
                  product={{
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    stockStatus: purchaseStatus,
                    stockCount: remaining,
                    totalStock: product.stock,
                  }}
                  onAddToCart={handleAddToCart}
                  ctaVariant={ctaVariant}
                />

                {/* Add-to-cart confirmation */}
                {addedFeedback && (
                  <p
                    role="status"
                    className="text-body-sm font-body font-medium text-status-instock-fg"
                  >
                    Added to cart
                  </p>
                )}
              </div>
            </div>

            {/* Description */}
            {product.description !== null && (
              <section
                aria-labelledby="product-description-heading"
                className="mb-10 border-t border-border-default pt-8"
              >
                <h2
                  id="product-description-heading"
                  className="text-heading-md font-section-h2 font-heading text-text-heading mb-4 text-transform-display"
                >
                  {descriptionHeading}
                </h2>
                <div className="max-w-prose">
                  <ProductDescription content={product.description} />
                </div>
              </section>
            )}

            {/* Specifications */}
            {specs.length > 0 && (
              <section
                aria-labelledby="product-specs-heading"
                className="mb-10"
              >
                <h2
                  id="product-specs-heading"
                  className="text-heading-md font-section-h2 font-heading text-text-heading mb-4 text-transform-display"
                >
                  {specsHeading}
                </h2>
                <SpecificationTable specs={specs} />
              </section>
            )}

            {/* Related products */}
            {(relatedLoading || relatedForSection.length > 0) && (
              <div className="mb-10">
                <RelatedProducts
                  products={relatedForSection}
                  title={relatedHeading}
                  loading={relatedLoading}
                  onAddToCart={handleRelatedAddToCart}
                  ctaVariant={ctaVariant}
                />
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}