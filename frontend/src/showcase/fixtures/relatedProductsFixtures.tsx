import { RelatedProducts } from '../../components/domain/RelatedProducts';
import type { ScenarioDef } from '../types';
import type { ProductCardData } from '../../components/domain/ProductCard';

const PRODUCTS: ProductCardData[] = [
  {
    id: 'prod-1',
    name: 'Corsair Vengeance DDR5 32GB',
    slug: 'corsair-vengeance-ddr5-32gb',
    price: '159.99',
    categoryName: 'RAM',
    stockStatus: 'in_stock',
    stockCount: 10,
  },
  {
    id: 'prod-2',
    name: 'Kingston Fury Beast DDR5 16GB',
    slug: 'kingston-fury-beast-ddr5-16gb',
    price: '89.99',
    categoryName: 'RAM',
    stockStatus: 'in_stock',
    stockCount: 5,
  },
  {
    id: 'prod-3',
    name: 'G.Skill Trident Z5 DDR5 64GB',
    slug: 'gskill-trident-z5-ddr5-64gb',
    price: '299.99',
    categoryName: 'RAM',
    stockStatus: 'out_of_stock',
  },
];

const relatedProductsScenarios: ScenarioDef[] = [
  {
    id: 'default',
    label: 'Three products',
    description: 'Related products section with 3 cards (the maximum).',
    render: () => (
      <div className="p-4">
        <RelatedProducts products={PRODUCTS} />
      </div>
    ),
  },
  {
    id: 'one',
    label: 'One product',
    description: 'Single related product.',
    render: () => (
      <div className="p-4">
        <RelatedProducts products={[PRODUCTS[0]]} title="You may also like" />
      </div>
    ),
  },
  {
    id: 'loading',
    label: 'Loading',
    description: 'Skeleton cards while data loads.',
    render: () => (
      <div className="p-4">
        <RelatedProducts products={[]} loading />
      </div>
    ),
  },
  {
    id: 'empty',
    label: 'Empty (hidden)',
    description: 'No products — section renders nothing.',
    render: () => (
      <div className="p-4">
        <p className="text-body-sm text-text-secondary mb-2">(nothing rendered — no products)</p>
        <RelatedProducts products={[]} />
      </div>
    ),
  },
];

export default relatedProductsScenarios;
