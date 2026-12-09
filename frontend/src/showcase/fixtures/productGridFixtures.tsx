/**
 * ProductGrid showcase scenarios.
 * Showcase app already provides BrowserRouter — no MemoryRouter wrapper needed.
 */

import { ProductGrid } from '../../components/domain/ProductGrid';
import type { ProductCardData } from '../../components/domain/ProductCard';
import type { ScenarioDef } from '../types';

const sampleProducts: ProductCardData[] = [
  {
    id: 'prod-1',
    name: 'NVIDIA GeForce RTX 4080 Super',
    slug: 'rtx-4080-super',
    price: 1199.99,
    categoryName: 'Graphics Cards',
    stockStatus: 'in_stock',
    stockCount: 8,
  },
  {
    id: 'prod-2',
    name: 'Intel Core i9-14900K',
    slug: 'i9-14900k',
    price: 549.99,
    categoryName: 'Processors',
    stockStatus: 'in_stock',
    stockCount: 12,
    isNew: true,
  },
  {
    id: 'prod-3',
    name: 'Corsair Vengeance DDR5-6000 32GB',
    slug: 'corsair-ddr5-6000',
    price: 189.99,
    categoryName: 'Memory',
    stockStatus: 'out_of_stock',
  },
  {
    id: 'prod-4',
    name: 'Samsung 990 Pro NVMe 2TB',
    slug: 'samsung-990-pro-2tb',
    price: 219.99,
    categoryName: 'Storage',
    stockStatus: 'in_stock',
    stockCount: 25,
  },
  {
    id: 'prod-5',
    name: 'ASUS ROG STRIX B760-F ATX',
    slug: 'asus-rog-strix-b760',
    price: 279.99,
    categoryName: 'Motherboards',
    stockStatus: 'in_stock',
    stockCount: 6,
  },
  {
    id: 'prod-6',
    name: 'be quiet! Dark Power 13 1000W',
    slug: 'be-quiet-dark-power-13-1000w',
    price: 299.99,
    categoryName: 'Power Supplies',
    stockStatus: 'in_stock',
    stockCount: 3,
  },
];

export const productGridScenarios: ScenarioDef[] = [
  {
    id: 'default-grid',
    label: 'Default 3-column grid',
    description: 'Six products at default 1/2/3 columns (mobile/tablet/desktop).',
    render: () => (
      <div style={{ padding: '1.5rem' }}>
        <ProductGrid products={sampleProducts} />
      </div>
    ),
    instructions: 'grid-cols-1 mobile, md:grid-cols-2, lg:grid-cols-3. gap-grid-gap between cards.',
  },
  {
    id: 'loading-skeleton',
    label: 'Loading skeletons',
    description: 'Grid in loading state — 6 skeleton cards.',
    render: () => (
      <div style={{ padding: '1.5rem' }}>
        <ProductGrid loading={true} skeletonCount={6} />
      </div>
    ),
    instructions: 'ul aria-busy="true". 6 skeleton article cards with shimmer animation.',
  },
  {
    id: 'two-col-mobile',
    label: '2-column mobile (Gaming/Professional)',
    description: 'Grid with 2 columns on mobile, 2 tablet, 3 desktop.',
    render: () => (
      <div style={{ padding: '1.5rem' }}>
        <ProductGrid
          products={sampleProducts}
          columns={{ mobile: 2, tablet: 2, desktop: 3 }}
        />
      </div>
    ),
    instructions: 'grid-cols-2 on mobile. Used for Gaming/Professional CatalogPage baseline.',
  },
];

export default productGridScenarios;