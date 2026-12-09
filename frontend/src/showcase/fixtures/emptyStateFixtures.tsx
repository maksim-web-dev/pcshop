import { EmptyState } from '../../components/domain/EmptyState';
import type { ScenarioDef } from '../types';

const emptyStateScenarios: ScenarioDef[] = [
  {
    id: 'default',
    label: 'Default',
    description: 'Default empty state — no products found.',
    render: () => (
      <div className="p-4 max-w-lg">
        <EmptyState />
      </div>
    ),
  },
  {
    id: 'with-message',
    label: 'With message',
    description: 'Empty state with explanatory message.',
    render: () => (
      <div className="p-4 max-w-lg">
        <EmptyState
          title="No results found"
          message="Try adjusting your filters or search term to find what you're looking for."
        />
      </div>
    ),
  },
  {
    id: 'with-action',
    label: 'With action',
    description: 'Empty state with a clear filters action button.',
    render: () => (
      <div className="p-4 max-w-lg">
        <EmptyState
          title="No products match your filters"
          message="Try removing some filters to see more products."
          action={{ label: 'Clear all filters', onClick: () => {} }}
        />
      </div>
    ),
  },
  {
    id: 'custom-title',
    label: 'Custom title',
    description: 'Empty state with custom title only.',
    render: () => (
      <div className="p-4 max-w-lg">
        <EmptyState title="No categories available" />
      </div>
    ),
  },
];

export default emptyStateScenarios;
