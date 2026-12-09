import { NotFoundContent } from '../../components/domain/NotFoundContent';
import type { ScenarioDef } from '../types';

const notFoundContentScenarios: ScenarioDef[] = [
  {
    id: 'default',
    label: 'Page not found',
    description: 'Default 404 — unknown route.',
    render: () => (
      <div className="p-4">
        <NotFoundContent />
      </div>
    ),
  },
  {
    id: 'product-not-found',
    label: 'Product not found',
    description: 'Product API returned 404.',
    render: () => (
      <div className="p-4">
        <NotFoundContent
          title="Product Not Found"
          message="This product is not available."
        />
      </div>
    ),
  },
  {
    id: 'product-inactive',
    label: 'Product unavailable',
    description: 'Product exists but is inactive.',
    render: () => (
      <div className="p-4">
        <NotFoundContent
          title="Product Not Available"
          message="This product is no longer available."
        />
      </div>
    ),
  },
];

export default notFoundContentScenarios;
