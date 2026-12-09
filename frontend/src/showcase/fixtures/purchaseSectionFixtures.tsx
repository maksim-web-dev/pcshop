import { PurchaseSection } from '../../components/domain/PurchaseSection';
import type { ScenarioDef } from '../types';

const purchaseSectionScenarios: ScenarioDef[] = [
  {
    id: 'in-stock',
    label: 'In stock',
    description: 'Product available — quantity selector and enabled Add to Cart.',
    render: () => (
      <div className="p-6 max-w-sm">
        <PurchaseSection
          product={{
            id: 'prod-apex',
            name: 'APEX Gaming Laptop 15"',
            price: 1799,
            stockStatus: 'in_stock',
            stockCount: 5,
          }}
          onAddToCart={() => {}}
        />
      </div>
    ),
  },
  {
    id: 'out-of-stock',
    label: 'Out of stock',
    description: 'Product unavailable — no quantity selector, disabled CTA.',
    render: () => (
      <div className="p-6 max-w-sm">
        <PurchaseSection
          product={{
            id: 'prod-nova',
            name: 'NOVA Ultrabook 14"',
            price: 1199,
            stockStatus: 'out_of_stock',
          }}
          onAddToCart={() => {}}
        />
      </div>
    ),
  },
  {
    id: 'discontinued',
    label: 'Discontinued',
    description: 'Product discontinued — no quantity selector, disabled CTA with Discontinued label.',
    render: () => (
      <div className="p-6 max-w-sm">
        <PurchaseSection
          product={{
            id: 'prod-old',
            name: 'Legacy PC Tower',
            price: 1299,
            stockStatus: 'discontinued',
          }}
          onAddToCart={() => {}}
        />
      </div>
    ),
  },
  {
    id: 'loading',
    label: 'Loading',
    description: 'Loading skeleton — price, availability, quantity, and button placeholders.',
    render: () => (
      <div className="p-6 max-w-sm">
        <PurchaseSection
          product={{
            id: 'prod-loading',
            name: 'Loading Product',
            price: 0,
            stockStatus: 'in_stock',
          }}
          onAddToCart={() => {}}
          loading
        />
      </div>
    ),
  },
];

export default purchaseSectionScenarios;
