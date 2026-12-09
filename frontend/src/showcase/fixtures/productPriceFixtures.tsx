/**
 * ProductPrice showcase scenarios.
 * Demonstrates D8 USD formatting, sizes, and unavailable state.
 */

import { ProductPrice } from '../../components/domain/ProductPrice';
import type { ScenarioDef } from '../types';

export const productPriceScenarios: ScenarioDef[] = [
  {
    id: 'md-default',
    label: 'md (default)',
    description: 'Standard product price at md size.',
    render: () => (
      <div style={{ padding: '1.5rem' }}>
        <ProductPrice price={1799.99} />
      </div>
    ),
    instructions: 'D8: USD/en-US, 2 decimal places. text-price (24px), tabular-nums.',
  },
  {
    id: 'sm',
    label: 'sm',
    description: 'Compact price at sm size for use in product cards.',
    render: () => (
      <div style={{ padding: '1.5rem' }}>
        <ProductPrice price={99.00} size="sm" />
      </div>
    ),
    instructions: 'text-body-base. Used in compact ProductCard context.',
  },
  {
    id: 'lg',
    label: 'lg',
    description: 'Large price for PurchaseSection hero display.',
    render: () => (
      <div style={{ padding: '1.5rem' }}>
        <ProductPrice price={12999.00} size="lg" />
      </div>
    ),
    instructions: 'text-heading-md. Used in full product detail page.',
  },
  {
    id: 'unavailable',
    label: 'Unavailable',
    description: 'Price display when product is unavailable.',
    render: () => (
      <div style={{ padding: '1.5rem' }}>
        <ProductPrice price={0} unavailable />
      </div>
    ),
    instructions: 'Shows "Unavailable" in text-text-muted.',
  },
];

export default productPriceScenarios;