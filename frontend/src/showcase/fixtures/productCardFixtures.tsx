/**
 * ProductCard showcase scenarios.
 * Showcase app already provides BrowserRouter — no MemoryRouter wrapper needed.
 */

import { ProductCard } from '../../components/domain/ProductCard';
import type { ProductCardData } from '../../components/domain/ProductCard';
import type { ScenarioDef } from '../types';

const inStockProduct: ProductCardData = {
  id: 'gpu-rtx4080',
  name: 'NVIDIA GeForce RTX 4080 Super 16GB',
  slug: 'nvidia-geforce-rtx-4080-super-16gb',
  price: 1199.99,
  imageUrl: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?w=400&h=300&fit=crop',
  imageAlt: 'NVIDIA RTX 4080 Super graphics card',
  categoryName: 'Graphics Cards',
  stockStatus: 'in_stock',
  stockCount: 8,
};

const outOfStockProduct: ProductCardData = {
  id: 'cpu-i9',
  name: 'Intel Core i9-14900K Processor',
  slug: 'intel-core-i9-14900k',
  price: 549.99,
  categoryName: 'Processors',
  stockStatus: 'out_of_stock',
};

const newProduct: ProductCardData = {
  id: 'ram-ddr5',
  name: 'Corsair Vengeance DDR5-6000 32GB',
  slug: 'corsair-vengeance-ddr5-6000-32gb',
  price: 189.99,
  categoryName: 'Memory',
  stockStatus: 'in_stock',
  stockCount: 15,
  isNew: true,
};

export const productCardScenarios: ScenarioDef[] = [
  {
    id: 'default-in-stock',
    label: 'Default — in stock',
    description: 'Standard card with image, price, availability, and active CTA.',
    render: () => (
      <div style={{ padding: '1.5rem', maxWidth: '280px' }}>
        <ProductCard product={inStockProduct} />
      </div>
    ),
    instructions: 'Card shadow. Image 4:3. Active "Add to cart" CTA.',
  },
  {
    id: 'out-of-stock',
    label: 'Out of stock',
    description: 'Card with disabled CTA and out-of-stock availability indicator.',
    render: () => (
      <div style={{ padding: '1.5rem', maxWidth: '280px' }}>
        <ProductCard product={outOfStockProduct} />
      </div>
    ),
    instructions: 'CTA aria-disabled="true". AvailabilityIndicator shows out-of-stock (red text).',
  },
  {
    id: 'new-badge',
    label: 'New badge',
    description: 'Card with "New" badge and secondary CTA (Premium theme variant).',
    render: () => (
      <div style={{ padding: '1.5rem', maxWidth: '280px' }}>
        <ProductCard product={newProduct} ctaVariant="secondary" />
      </div>
    ),
    instructions: '"New" badge top-left. Secondary (outline) CTA for Premium theme.',
  },
  {
    id: 'compact-variant',
    label: 'Compact variant',
    description: 'Compact layout with smaller padding — for dense grid layouts.',
    render: () => (
      <div style={{ padding: '1.5rem', maxWidth: '220px' }}>
        <ProductCard product={inStockProduct} variant="compact" />
      </div>
    ),
    instructions: 'Smaller padding, body-base heading. Same structure as default.',
  },
  {
    id: 'loading-skeleton',
    label: 'Loading skeleton',
    description: 'Skeleton mode while product data is being fetched.',
    render: () => (
      <div style={{ padding: '1.5rem', maxWidth: '280px' }}>
        <ProductCard loading={true} />
      </div>
    ),
    instructions: 'aria-busy="true". Shimmer skeletons for image, name, price, CTA.',
  },
  {
    id: 'image-fallback',
    label: 'Image fallback',
    description: 'Card without imageUrl — shows placeholder.',
    render: () => (
      <div style={{ padding: '1.5rem', maxWidth: '280px' }}>
        <ProductCard product={{ ...inStockProduct, imageUrl: undefined }} />
      </div>
    ),
    instructions: 'bg-bg-secondary placeholder with camera icon. No broken img element.',
  },
];

export default productCardScenarios;