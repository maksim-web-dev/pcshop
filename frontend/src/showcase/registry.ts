/**
 * Component registry — authoritative 43-component catalog index.
 *
 * This registry is an IMPLEMENTATION INDEX, not a replacement for authoritative
 * component specifications (structure/design/components/).
 *
 * Adding a newly implemented component:
 *   1. Set status to 'implemented' (or 'partially-verified' / 'verified').
 *   2. Import and assign scenarios from a file in showcase/fixtures/.
 *   3. Set storeConnected: true if the component reads Zustand store or uses
 *      React Router hooks — isolated theme comparison will be disabled for it.
 *
 * Scenario definition format: see showcase/types.ts → ScenarioDef.
 * Screenshot naming convention: buildScreenshotName() in showcase/types.ts.
 */

import type { ComponentEntry, ComponentGroup } from './types';
import { themeSwitcherScenarios } from './fixtures/themeSwitcherFixtures';
import { spinnerScenarios } from './fixtures/spinnerFixtures';
import { buttonScenarios } from './fixtures/buttonFixtures';
import { iconButtonScenarios } from './fixtures/iconButtonFixtures';
import inputScenarios from './fixtures/inputFixtures';
import radioScenarios from './fixtures/radioFixtures';
import selectScenarios from './fixtures/selectFixtures';
import badgeScenarios from './fixtures/badgeFixtures';
import cardScenarios from './fixtures/cardFixtures';
import skeletonScenarios from './fixtures/skeletonFixtures';
import dialogScenarios from './fixtures/dialogFixtures';
import drawerScenarios from './fixtures/drawerFixtures';
import cartBadgeScenarios from './fixtures/cartBadgeFixtures';
import breadcrumbsScenarios from './fixtures/breadcrumbsFixtures';
import searchInputScenarios from './fixtures/searchInputFixtures';
import searchOverlayScenarios from './fixtures/searchOverlayFixtures';
import navigationScenarios from './fixtures/navigationFixtures';
import navigationDrawerScenarios from './fixtures/navigationDrawerFixtures';
import headerScenarios from './fixtures/headerFixtures';
import footerScenarios from './fixtures/footerFixtures';
import productPriceScenarios from './fixtures/productPriceFixtures';
import availabilityIndicatorScenarios from './fixtures/availabilityIndicatorFixtures';
import productCardScenarios from './fixtures/productCardFixtures';
import productGridScenarios from './fixtures/productGridFixtures';
import filterPanelScenarios from './fixtures/filterPanelFixtures';
import filterDrawerScenarios from './fixtures/filterDrawerFixtures';
import filterChipScenarios from './fixtures/filterChipFixtures';
import filterSectionScenarios from './fixtures/filterSectionFixtures';
import sortSelectScenarios from './fixtures/sortSelectFixtures';
import resultsCountScenarios from './fixtures/resultsCountFixtures';
import paginationScenarios from './fixtures/paginationFixtures';
import productGalleryScenarios from './fixtures/productGalleryFixtures';
import quantitySelectorScenarios from './fixtures/quantitySelectorFixtures';
import specificationTableScenarios from './fixtures/specificationTableFixtures';
import productDescriptionScenarios from './fixtures/productDescriptionFixtures';
import relatedProductsScenarios from './fixtures/relatedProductsFixtures';
import emptyStateScenarios from './fixtures/emptyStateFixtures';
import errorStateScenarios from './fixtures/errorStateFixtures';
import notFoundContentScenarios from './fixtures/notFoundContentFixtures';
import heroBannerScenarios from './fixtures/heroBannerFixtures';
import categoryGridScenarios from './fixtures/categoryGridFixtures';
import featuredProductsScenarios from './fixtures/featuredProductsFixtures';
import purchaseSectionScenarios from './fixtures/purchaseSectionFixtures';

// ── UI Primitives (#1–11) ─────────────────────────────────────────────────────

const PRIMITIVES_SPEC = 'structure/design/components/ui-primitives.md';

const primitives: ComponentEntry[] = [
  { id: 'button', name: 'Button', catalogNumber: 1, group: 'primitives', specRef: PRIMITIVES_SPEC, status: 'implemented', scenarios: buttonScenarios },
  { id: 'icon-button', name: 'IconButton', catalogNumber: 2, group: 'primitives', specRef: PRIMITIVES_SPEC, status: 'implemented', scenarios: iconButtonScenarios },
  { id: 'input', name: 'Input', catalogNumber: 3, group: 'primitives', specRef: PRIMITIVES_SPEC, status: 'implemented', scenarios: inputScenarios },
  { id: 'radio', name: 'Radio', catalogNumber: 4, group: 'primitives', specRef: PRIMITIVES_SPEC, status: 'implemented', scenarios: radioScenarios },
  { id: 'select', name: 'Select', catalogNumber: 5, group: 'primitives', specRef: PRIMITIVES_SPEC, status: 'implemented', scenarios: selectScenarios },
  { id: 'badge', name: 'Badge', catalogNumber: 6, group: 'primitives', specRef: PRIMITIVES_SPEC, status: 'implemented', scenarios: badgeScenarios },
  { id: 'card', name: 'Card', catalogNumber: 7, group: 'primitives', specRef: PRIMITIVES_SPEC, status: 'implemented', scenarios: cardScenarios },
  { id: 'skeleton', name: 'Skeleton', catalogNumber: 8, group: 'primitives', specRef: PRIMITIVES_SPEC, status: 'implemented', scenarios: skeletonScenarios },
  { id: 'spinner', name: 'Spinner', catalogNumber: 9, group: 'primitives', specRef: PRIMITIVES_SPEC, status: 'implemented', scenarios: spinnerScenarios },
  { id: 'dialog', name: 'Dialog', catalogNumber: 10, group: 'primitives', specRef: PRIMITIVES_SPEC, status: 'implemented', scenarios: dialogScenarios },
  { id: 'drawer', name: 'Drawer', catalogNumber: 11, group: 'primitives', specRef: PRIMITIVES_SPEC, status: 'implemented', scenarios: drawerScenarios },
];

// ── Application Shell (#12–20) ────────────────────────────────────────────────

const SHELL_SPEC = 'structure/design/components/application-shell.md';

const shell: ComponentEntry[] = [
  {
    id: 'header',
    name: 'Header',
    catalogNumber: 12,
    group: 'shell',
    specRef: SHELL_SPEC,
    status: 'implemented',
    storeConnected: true,
    scenarios: headerScenarios,
  },
  { id: 'navigation', name: 'Navigation', catalogNumber: 13, group: 'shell', specRef: SHELL_SPEC, status: 'implemented', scenarios: navigationScenarios },
  {
    id: 'navigation-drawer',
    name: 'NavigationDrawer',
    catalogNumber: 14,
    group: 'shell',
    specRef: SHELL_SPEC,
    status: 'implemented',
    storeConnected: true,
    scenarios: navigationDrawerScenarios,
  },
  { id: 'footer', name: 'Footer', catalogNumber: 15, group: 'shell', specRef: SHELL_SPEC, status: 'implemented', scenarios: footerScenarios },
  { id: 'search-input', name: 'SearchInput', catalogNumber: 16, group: 'shell', specRef: SHELL_SPEC, status: 'implemented', scenarios: searchInputScenarios },
  { id: 'search-overlay', name: 'SearchOverlay', catalogNumber: 17, group: 'shell', specRef: SHELL_SPEC, status: 'implemented', scenarios: searchOverlayScenarios },
  {
    id: 'theme-switcher',
    name: 'ThemeSwitcher',
    catalogNumber: 18,
    group: 'shell',
    specRef: SHELL_SPEC,
    status: 'implemented',
    storeConnected: true,
    scenarios: themeSwitcherScenarios,
  },
  { id: 'cart-badge', name: 'CartBadge', catalogNumber: 19, group: 'shell', specRef: SHELL_SPEC, status: 'implemented', scenarios: cartBadgeScenarios },
  { id: 'breadcrumbs', name: 'Breadcrumbs', catalogNumber: 20, group: 'shell', specRef: SHELL_SPEC, status: 'implemented', scenarios: breadcrumbsScenarios },
];

// ── Product & Catalog (#21–36) ────────────────────────────────────────────────

const PRODUCT_SPEC = 'structure/design/components/product-and-catalog.md';

const product: ComponentEntry[] = [
  { id: 'product-card', name: 'ProductCard', catalogNumber: 21, group: 'product', specRef: PRODUCT_SPEC, status: 'implemented', scenarios: productCardScenarios },
  { id: 'product-grid', name: 'ProductGrid', catalogNumber: 22, group: 'product', specRef: PRODUCT_SPEC, status: 'implemented', scenarios: productGridScenarios },
  { id: 'product-price', name: 'ProductPrice', catalogNumber: 23, group: 'product', specRef: PRODUCT_SPEC, status: 'implemented', scenarios: productPriceScenarios },
  { id: 'availability-indicator', name: 'AvailabilityIndicator', catalogNumber: 24, group: 'product', specRef: PRODUCT_SPEC, status: 'implemented', scenarios: availabilityIndicatorScenarios },
  { id: 'filter-panel', name: 'FilterPanel', catalogNumber: 25, group: 'product', specRef: PRODUCT_SPEC, status: 'implemented', scenarios: filterPanelScenarios },
  { id: 'filter-drawer', name: 'FilterDrawer', catalogNumber: 26, group: 'product', specRef: PRODUCT_SPEC, status: 'implemented', scenarios: filterDrawerScenarios },
  { id: 'filter-section', name: 'FilterSection', catalogNumber: 27, group: 'product', specRef: PRODUCT_SPEC, status: 'implemented', scenarios: filterSectionScenarios },
  { id: 'filter-chip', name: 'FilterChip', catalogNumber: 28, group: 'product', specRef: PRODUCT_SPEC, status: 'implemented', scenarios: filterChipScenarios },
  { id: 'sort-select', name: 'SortSelect', catalogNumber: 29, group: 'product', specRef: PRODUCT_SPEC, status: 'implemented', scenarios: sortSelectScenarios },
  { id: 'results-count', name: 'ResultsCount', catalogNumber: 30, group: 'product', specRef: PRODUCT_SPEC, status: 'implemented', scenarios: resultsCountScenarios },
  { id: 'pagination', name: 'Pagination', catalogNumber: 31, group: 'product', specRef: PRODUCT_SPEC, status: 'implemented', scenarios: paginationScenarios },
  { id: 'product-gallery', name: 'ProductGallery', catalogNumber: 32, group: 'product', specRef: PRODUCT_SPEC, status: 'implemented', scenarios: productGalleryScenarios },
  { id: 'quantity-selector', name: 'QuantitySelector', catalogNumber: 33, group: 'product', specRef: PRODUCT_SPEC, status: 'implemented', scenarios: quantitySelectorScenarios },
  { id: 'specification-table', name: 'SpecificationTable', catalogNumber: 34, group: 'product', specRef: PRODUCT_SPEC, status: 'implemented', scenarios: specificationTableScenarios },
  { id: 'product-description', name: 'ProductDescription', catalogNumber: 35, group: 'product', specRef: PRODUCT_SPEC, status: 'implemented', scenarios: productDescriptionScenarios },
  { id: 'related-products', name: 'RelatedProducts', catalogNumber: 36, group: 'product', specRef: PRODUCT_SPEC, status: 'implemented', scenarios: relatedProductsScenarios },
];

// ── Page Sections (#37–43) ────────────────────────────────────────────────────

const SECTIONS_SPEC = 'structure/design/components/page-sections.md';

const sections: ComponentEntry[] = [
  { id: 'hero-banner', name: 'HeroBanner', catalogNumber: 37, group: 'sections', specRef: SECTIONS_SPEC, status: 'implemented', scenarios: heroBannerScenarios },
  { id: 'category-grid', name: 'CategoryGrid', catalogNumber: 38, group: 'sections', specRef: SECTIONS_SPEC, status: 'implemented', scenarios: categoryGridScenarios },
  { id: 'featured-products', name: 'FeaturedProducts', catalogNumber: 39, group: 'sections', specRef: SECTIONS_SPEC, status: 'implemented', scenarios: featuredProductsScenarios },
  { id: 'purchase-section', name: 'PurchaseSection', catalogNumber: 40, group: 'sections', specRef: SECTIONS_SPEC, status: 'implemented', scenarios: purchaseSectionScenarios },
  { id: 'empty-state', name: 'EmptyState', catalogNumber: 41, group: 'sections', specRef: SECTIONS_SPEC, status: 'implemented', scenarios: emptyStateScenarios },
  { id: 'error-state', name: 'ErrorState', catalogNumber: 42, group: 'sections', specRef: SECTIONS_SPEC, status: 'implemented', scenarios: errorStateScenarios },
  { id: 'not-found-content', name: 'NotFoundContent', catalogNumber: 43, group: 'sections', specRef: SECTIONS_SPEC, status: 'implemented', scenarios: notFoundContentScenarios },
];

// ── Combined registry ─────────────────────────────────────────────────────────

export const REGISTRY: ComponentEntry[] = [...primitives, ...shell, ...product, ...sections];

export const REGISTRY_BY_GROUP: Record<ComponentGroup, ComponentEntry[]> = {
  primitives,
  shell,
  product,
  sections,
};

export const GROUP_LABELS: Record<ComponentGroup, string> = {
  primitives: 'UI Primitives',
  shell: 'Application Shell',
  product: 'Product & Catalog',
  sections: 'Page Sections',
};

export const ALL_GROUPS: ComponentGroup[] = ['primitives', 'shell', 'product', 'sections'];

/** Lookup a component entry by group + id. Returns undefined for unknown entries. */
export function findEntry(group: ComponentGroup, id: string): ComponentEntry | undefined {
  return REGISTRY_BY_GROUP[group]?.find((e) => e.id === id);
}

/** Filter registry entries by search query (case-insensitive match on name or id). */
export function filterRegistry(query: string): ComponentEntry[] {
  if (!query.trim()) return REGISTRY;
  const q = query.toLowerCase();
  return REGISTRY.filter(
    (e) => e.name.toLowerCase().includes(q) || e.id.includes(q),
  );
}