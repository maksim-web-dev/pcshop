import { FeaturedProducts } from '../../components/domain/FeaturedProducts';
import type { ProductCardData } from '../../components/domain/ProductCard';
import type { ScenarioDef } from '../types';

const sampleProducts: ProductCardData[] = [
  {
    id: 'prod-1',
    name: 'APEX Gaming Laptop 15"',
    slug: 'apex-gaming-laptop-15',
    price: 1799,
    categoryName: 'Laptops',
    stockStatus: 'in_stock',
    stockCount: 5,
  },
  {
    id: 'prod-2',
    name: 'NOVA Ultrabook 14"',
    slug: 'nova-ultrabook-14',
    price: 1199,
    categoryName: 'Laptops',
    stockStatus: 'in_stock',
    stockCount: 10,
  },
  {
    id: 'prod-3',
    name: 'TITAN PC Tower',
    slug: 'titan-pc-tower',
    price: 2499,
    categoryName: 'Desktop PCs',
    stockStatus: 'in_stock',
    stockCount: 3,
  },
  {
    id: 'prod-4',
    name: 'NEXUS Monitor 32"',
    slug: 'nexus-monitor-32',
    price: 799,
    categoryName: 'Monitors',
    stockStatus: 'in_stock',
    stockCount: 8,
  },
  {
    id: 'prod-5',
    name: 'STRIKER Keyboard PRO',
    slug: 'striker-keyboard-pro',
    price: 229,
    categoryName: 'Peripherals',
    stockStatus: 'in_stock',
    stockCount: 15,
  },
  {
    id: 'prod-6',
    name: 'SWIFT Mouse Pro',
    slug: 'swift-mouse-pro',
    price: 89,
    categoryName: 'Peripherals',
    stockStatus: 'in_stock',
    stockCount: 20,
  },
];

const featuredProductsScenarios: ScenarioDef[] = [
  {
    id: 'default',
    label: 'Default — 6 products',
    description: 'Featured products section with 6 products and default title.',
    render: () => (
      <div className="p-6">
        <FeaturedProducts products={sampleProducts} />
      </div>
    ),
  },
  {
    id: 'loading',
    label: 'Loading',
    description: 'Loading skeleton — 6 skeleton cards in a 3-column grid.',
    render: () => (
      <div className="p-6">
        <FeaturedProducts products={[]} loading />
      </div>
    ),
  },
  {
    id: 'custom-title',
    label: 'Custom title',
    description: 'Gaming-style section heading — caller passes uppercase title.',
    render: () => (
      <div className="p-6">
        <FeaturedProducts products={sampleProducts.slice(0, 3)} title="FEATURED HARDWARE" />
      </div>
    ),
  },
];

export default featuredProductsScenarios;
