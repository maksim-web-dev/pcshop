import { useState, useMemo, useCallback, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useQueries } from '@tanstack/react-query';
import { useThemeStore } from '../store/themeStore';
import { useCartStore } from '../store/cartStore';
import { useProductTypes } from '../hooks/useProductTypes';
import { useCategories, useCategory } from '../hooks/useCategories';
import { useProducts } from '../hooks/useProducts';
import { Breadcrumbs } from '../components/app-shell/Breadcrumbs';
import { FilterPanel } from '../components/domain/FilterPanel';
import { FilterDrawer } from '../components/domain/FilterDrawer';
import { SortSelect } from '../components/domain/SortSelect';
import { ResultsCount } from '../components/domain/ResultsCount';
import { ProductGrid } from '../components/domain/ProductGrid';
import { Pagination } from '../components/domain/Pagination';
import { EmptyState } from '../components/domain/EmptyState';
import { ErrorState } from '../components/domain/ErrorState';
import { Skeleton } from '../components/ui/Skeleton';
import { queryKeys } from '../services/queryKeys';
import { getCategoryParameterValues } from '../services/categoryService';
import { isValidUuid } from '../utils/isValidUuid';
import { parseCatalogUrl, serializeCatalogUrl, applyCatalogChange } from '../utils/catalogUrl';
import { mapProductToCard } from '../utils/mapProductToCard';
import type { CatalogState, FilterConfig, ActiveFilters } from '../types/catalog';

// ── Constants ─────────────────────────────────────────────────────────────────

const CATALOG_LIMIT = 12;
// CatalogPage default sort: Price High→Low (overrides API default createdAt/asc)
const CATALOG_DEFAULT_SORT_BY = 'price' as const;
const CATALOG_DEFAULT_SORT_DIR = 'desc' as const;

// Tab button class helper — explicit strings for Tailwind JIT safety
const TAB_BASE =
  'px-4 py-2 rounded-full text-body-sm font-body font-medium transition-colors duration-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring';
const TAB_ACTIVE = 'bg-action-primary text-action-fg';
const TAB_DEFAULT =
  'bg-bg-secondary text-text-primary hover:bg-bg-elevated border border-border-default';

const CAT_TAB_BASE =
  'px-3 py-1.5 rounded text-body-sm font-body transition-colors duration-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring';
const CAT_TAB_ACTIVE = 'bg-action-primary text-action-fg';
const CAT_TAB_DEFAULT = 'text-text-link hover:text-text-primary underline underline-offset-2';

// ── Helpers ───────────────────────────────────────────────────────────────────

function activeFiltersToParams(af: ActiveFilters): Record<string, string> {
  const params: Record<string, string> = {};
  for (const [k, v] of Object.entries(af)) {
    if (v !== null) params[k] = v;
  }
  return params;
}

// ── Component ─────────────────────────────────────────────────────────────────

export function CatalogPage() {
  const theme = useThemeStore((s) => s.theme);
  const addItem = useCartStore((s) => s.addItem);
  const [searchParams, setSearchParams] = useSearchParams();
  // Responsive drawer: matchMedia (not window.innerWidth) per responsive-design.md.
  // drawerIntentOpen holds the user's intent; drawerOpen derives the actual open state.
  // On mobile→desktop the drawer closes automatically (derived false). On desktop→mobile
  // it reopens if the user had opened it (drawerIntentOpen still true). No setState in
  // effects required, so no cascading-render lint error.
  const [isDesktop, setIsDesktop] = useState(
    () =>
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(min-width: 1024px)').matches,
  );
  const [drawerIntentOpen, setDrawerIntentOpen] = useState(false);
  const drawerOpen = drawerIntentOpen && !isDesktop;

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;
    const mql = window.matchMedia('(min-width: 1024px)');
    const handleChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mql.addEventListener('change', handleChange);
    return () => mql.removeEventListener('change', handleChange);
  }, []);

  const state = useMemo(() => parseCatalogUrl(searchParams, CATALOG_LIMIT), [searchParams]);

  // CatalogPage-level sort defaults
  const effectiveSortBy = state.sortBy ?? CATALOG_DEFAULT_SORT_BY;
  const effectiveSortDir = state.sortDir ?? CATALOG_DEFAULT_SORT_DIR;
  const sortKey = `${effectiveSortBy}_${effectiveSortDir}`;

  // ── API calls ──────────────────────────────────────────────────────────────

  const { data: productTypesData, isLoading: typesLoading } = useProductTypes();
  const { data: categoriesData, isLoading: categoriesLoading } = useCategories(
    state.productTypeId,
  );
  const { data: categoryDetail, isLoading: categoryParamsLoading } = useCategory(
    state.categoryId,
  );

  const {
    data: productsData,
    isLoading: productsLoading,
    isPlaceholderData,
    isError: productsError,
    refetch: refetchProducts,
  } = useProducts({
    productTypeId: state.productTypeId,
    categoryId: state.categoryId,
    search: state.search,
    params: state.params,
    sortBy: effectiveSortBy,
    sortDir: effectiveSortDir,
    page: state.page,
    limit: state.limit,
  });

  // Dynamic parameter values — one query per category parameter
  const parameters = useMemo(() => categoryDetail?.parameters ?? [], [categoryDetail]);

  const paramValueQueries = useQueries({
    queries: parameters.map((p) => ({
      queryKey: queryKeys.categories.parameterValues(state.categoryId ?? '', p.key),
      queryFn: ({ signal }: { signal?: AbortSignal }) =>
        getCategoryParameterValues(state.categoryId!, p.key, signal),
      enabled: isValidUuid(state.categoryId),
    })),
  });

  // filterConfigs derived inline — paramValueQueries is always a new array reference per render
  const filterConfigs: FilterConfig[] = parameters.map((p, i) => ({
    key: p.key,
    title: p.unit ? `${p.name} (${p.unit})` : p.name,
    options: (paramValueQueries[i]?.data ?? []).map((v) => ({ value: v, label: v })),
    defaultExpanded: i < 2,
  }));

  const filtersLoading =
    categoryParamsLoading || paramValueQueries.some((q) => q.isLoading);

  const paramValuesHasError = paramValueQueries.some((q) => q.isError);

  const refetchParamValues = useCallback(() => {
    paramValueQueries.forEach((q) => { void q.refetch(); });
  }, [paramValueQueries]);

  // ── Derived data ───────────────────────────────────────────────────────────

  const productTypes = productTypesData ?? [];
  const categories = categoriesData ?? [];

  const cardProducts = useMemo(
    () =>
      (productsData?.data ?? []).map((p) =>
        mapProductToCard(p, { productTypes, categories }),
      ),
    [productsData, productTypes, categories],
  );

  const activeFilters: ActiveFilters = useMemo(() => ({ ...state.params }), [state.params]);
  const activeFilterCount = Object.values(activeFilters).filter((v) => v !== null).length;

  const meta = productsData?.meta;

  // ── Out-of-range page correction ───────────────────────────────────────────

  useEffect(() => {
    if (productsLoading || isPlaceholderData || !meta || meta.totalPages === 0) return;
    if (state.page > meta.totalPages) {
      setSearchParams(
        serializeCatalogUrl({ ...state, page: meta.totalPages }, CATALOG_LIMIT),
        { replace: true },
      );
    }
  // Run only when loading/placeholder state, page, or totalPages change to avoid stale-closure loops
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productsLoading, isPlaceholderData, meta?.totalPages, state.page]);

  // ── Navigation helpers ─────────────────────────────────────────────────────

  const navigate = useCallback(
    (newState: CatalogState) => {
      setSearchParams(serializeCatalogUrl(newState, CATALOG_LIMIT));
    },
    [setSearchParams],
  );

  const handleProductTypeChange = useCallback(
    (typeId: string | undefined) => {
      navigate(
        applyCatalogChange(state, { productTypeId: typeId, categoryId: undefined, params: {} }),
      );
    },
    [state, navigate],
  );

  const handleCategoryChange = useCallback(
    (catId: string | undefined) => {
      navigate(applyCatalogChange(state, { categoryId: catId, params: {} }));
    },
    [state, navigate],
  );

  const handleFilterChange = useCallback(
    (newFilters: ActiveFilters) => {
      navigate(applyCatalogChange(state, { params: activeFiltersToParams(newFilters) }));
    },
    [state, navigate],
  );

  const handleClearAll = useCallback(() => {
    navigate(applyCatalogChange(state, { params: {} }));
  }, [state, navigate]);

  const handleSortChange = useCallback(
    (newSortKey: string) => {
      const [sortBy, sortDir] = newSortKey.split('_') as [
        CatalogState['sortBy'],
        CatalogState['sortDir'],
      ];
      navigate(applyCatalogChange(state, { sortBy, sortDir }));
    },
    [state, navigate],
  );

  const handlePageChange = useCallback(
    (page: number) => {
      navigate({ ...state, page });
    },
    [state, navigate],
  );

  const handleAddToCart = useCallback(
    (productId: string) => {
      const product = cardProducts.find((c) => c.id === productId);
      if (!product || product.stockStatus !== 'in_stock') return;
      addItem(productId, product.name, product.price, 1, product.stockCount);
    },
    [cardProducts, addItem],
  );

  // ── Breadcrumbs ────────────────────────────────────────────────────────────

  const breadcrumbs = useMemo(() => {
    const items: { label: string; href?: string }[] = [{ label: 'Home', href: '/' }];
    if (state.categoryId && categoryDetail) {
      const catalogHref = state.productTypeId
        ? `/catalog?productTypeId=${state.productTypeId}`
        : '/catalog';
      items.push({ label: 'Catalog', href: catalogHref });
      items.push({ label: categoryDetail.name });
    } else {
      items.push({ label: 'Catalog' });
    }
    return items;
  }, [state.categoryId, state.productTypeId, categoryDetail]);

  const ctaVariant = theme === 'premium' ? 'secondary' : 'primary';

  // ── Render ─────────────────────────────────────────────────────────────────

  return (
    <main id="main-content">
      <div className="max-w-page mx-auto px-4 md:px-gutter py-6">

        {/* Breadcrumbs */}
        <div className="mb-4">
          <Breadcrumbs items={breadcrumbs} />
        </div>

        <h1 className="text-heading-lg font-display font-heading text-text-heading mb-6 text-transform-display">
          {state.categoryId && categoryDetail ? categoryDetail.name : 'Catalog'}
        </h1>

        {/* Product type navigation */}
        <nav aria-label="Product type filter" className="mb-4">
          <ul className="flex flex-wrap gap-2">
            <li>
              <button
                type="button"
                aria-pressed={!state.productTypeId}
                onClick={() => handleProductTypeChange(undefined)}
                className={`${TAB_BASE} ${!state.productTypeId ? TAB_ACTIVE : TAB_DEFAULT}`}
              >
                All Products
              </button>
            </li>
            {typesLoading ? (
              <>
                <li><Skeleton variant="text" width="80px" /></li>
                <li><Skeleton variant="text" width="100px" /></li>
                <li><Skeleton variant="text" width="90px" /></li>
              </>
            ) : (
              productTypes.map((pt) => (
                <li key={pt.id}>
                  <button
                    type="button"
                    aria-pressed={state.productTypeId === pt.id}
                    onClick={() => handleProductTypeChange(pt.id)}
                    className={`${TAB_BASE} ${state.productTypeId === pt.id ? TAB_ACTIVE : TAB_DEFAULT}`}
                  >
                    {pt.name}
                  </button>
                </li>
              ))
            )}
          </ul>
        </nav>

        {/* Category sub-navigation — only when a product type is selected */}
        {state.productTypeId && !categoriesLoading && categories.length > 0 && (
          <nav aria-label="Category filter" className="mb-6">
            <ul className="flex flex-wrap gap-2">
              <li>
                <button
                  type="button"
                  aria-pressed={!state.categoryId}
                  onClick={() => handleCategoryChange(undefined)}
                  className={`${CAT_TAB_BASE} ${!state.categoryId ? CAT_TAB_ACTIVE : CAT_TAB_DEFAULT}`}
                >
                  All
                </button>
              </li>
              {categories.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    aria-pressed={state.categoryId === cat.id}
                    onClick={() => handleCategoryChange(cat.id)}
                    className={`${CAT_TAB_BASE} ${state.categoryId === cat.id ? CAT_TAB_ACTIVE : CAT_TAB_DEFAULT}`}
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {/* Main layout: sidebar + product section */}
        <div className="flex gap-8 items-start">

          {/* Desktop FilterPanel */}
          <div className="hidden lg:block flex-shrink-0">
            {paramValuesHasError && !filtersLoading ? (
              <ErrorState
                message="Unable to load filters"
                retry={refetchParamValues}
              />
            ) : (
              <FilterPanel
                filters={filterConfigs}
                activeFilters={activeFilters}
                onFilterChange={handleFilterChange}
                onClearAll={handleClearAll}
                loading={filtersLoading}
              />
            )}
          </div>

          {/* Product section */}
          <div className="flex-1 min-w-0">

            {/* Toolbar */}
            <div className="flex items-center gap-4 mb-6 flex-wrap">
              {/* Mobile/tablet filter trigger */}
              <button
                type="button"
                aria-expanded={drawerOpen}
                onClick={() => setDrawerIntentOpen(true)}
                className={[
                  'lg:hidden inline-flex items-center gap-2 px-4 min-h-[44px]',
                  'rounded-button text-body-sm font-body font-medium',
                  'border border-border-default bg-bg-elevated text-text-primary',
                  'hover:bg-bg-secondary',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring',
                ].join(' ')}
              >
                Filters
                {activeFilterCount > 0 && (
                  <span
                    aria-label={`${activeFilterCount} active`}
                    className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-action-primary text-action-fg text-body-xs"
                  >
                    {activeFilterCount}
                  </span>
                )}
              </button>
              {paramValuesHasError && !filtersLoading && (
                <button
                  type="button"
                  onClick={refetchParamValues}
                  className="lg:hidden text-body-sm font-body text-text-link underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring rounded"
                >
                  Reload filters
                </button>
              )}

              <div className="flex-1 flex items-center justify-between gap-4 flex-wrap min-w-0">
                <ResultsCount
                  total={meta?.total ?? 0}
                  showing={productsData?.data.length ?? 0}
                  query={state.search}
                  loading={productsLoading}
                />
                <SortSelect value={sortKey} onChange={handleSortChange} />
              </div>
            </div>

            {/* Product grid / states */}
            {productsError ? (
              <ErrorState
                message="Unable to load products"
                retry={() => { void refetchProducts(); }}
              />
            ) : meta?.total === 0 && !productsLoading ? (
              <EmptyState
                title="No products found"
                message={
                  state.search
                    ? `No results for "${state.search}"`
                    : activeFilterCount > 0
                      ? 'Try adjusting or clearing your filters.'
                      : undefined
                }
                action={
                  activeFilterCount > 0
                    ? { label: 'Clear filters', onClick: handleClearAll }
                    : undefined
                }
              />
            ) : (
              <ProductGrid
                products={cardProducts}
                loading={productsLoading}
                skeletonCount={state.limit}
                onAddToCart={handleAddToCart}
                columns={{ mobile: theme === 'premium' ? 1 : 2, tablet: 2, desktop: 3 }}
                ctaVariant={ctaVariant}
              />
            )}

            {/* Pagination */}
            {meta && meta.totalPages > 1 && (
              <div className="mt-8 flex justify-center">
                <Pagination
                  currentPage={state.page}
                  totalPages={meta.totalPages}
                  onPageChange={handlePageChange}
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile/tablet FilterDrawer */}
      <FilterDrawer
        open={drawerOpen}
        onClose={() => setDrawerIntentOpen(false)}
        filters={filterConfigs}
        activeFilters={activeFilters}
        onFilterChange={handleFilterChange}
        loading={filtersLoading}
      />
    </main>
  );
}