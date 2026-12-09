import { ErrorState } from '../../components/domain/ErrorState';
import type { ScenarioDef } from '../types';

const errorStateScenarios: ScenarioDef[] = [
  {
    id: 'default',
    label: 'Default',
    description: 'Default error state — no additional details.',
    render: () => (
      <div className="p-4 max-w-lg">
        <ErrorState />
      </div>
    ),
  },
  {
    id: 'with-message',
    label: 'With message',
    description: 'Error state with descriptive message.',
    render: () => (
      <div className="p-4 max-w-lg">
        <ErrorState
          title="Failed to load products"
          message="We could not connect to the server. Please check your connection and try again."
        />
      </div>
    ),
  },
  {
    id: 'with-retry',
    label: 'With retry',
    description: 'Error state with retry action button.',
    render: () => (
      <div className="p-4 max-w-lg">
        <ErrorState
          title="Failed to load products"
          message="Something went wrong while loading the catalog."
          retry={() => {}}
        />
      </div>
    ),
  },
];

export default errorStateScenarios;
