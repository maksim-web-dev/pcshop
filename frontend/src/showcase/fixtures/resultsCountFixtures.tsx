/**
 * ResultsCount showcase scenarios.
 */

import { ResultsCount } from '../../components/domain/ResultsCount';
import type { ScenarioDef } from '../types';

export const resultsCountScenarios: ScenarioDef[] = [
  {
    id: 'default-showing',
    label: 'Showing N of M',
    description: 'Standard result count without search query.',
    render: () => (
      <div style={{ padding: '1.5rem' }}>
        <ResultsCount total={124} showing={20} />
      </div>
    ),
    instructions: '"Showing 20 of 124 products". aria-live="polite".',
  },
  {
    id: 'with-query',
    label: 'With search query',
    description: 'Result count for a filtered search.',
    render: () => (
      <div style={{ padding: '1.5rem' }}>
        <ResultsCount total={5} showing={5} query="RTX 4080" />
      </div>
    ),
    instructions: '"5 results for \'RTX 4080\'".',
  },
  {
    id: 'zero-results',
    label: 'Zero results',
    description: 'No products found — empty catalog.',
    render: () => (
      <div style={{ padding: '1.5rem' }}>
        <ResultsCount total={0} showing={0} />
      </div>
    ),
    instructions: '"No products found".',
  },
  {
    id: 'zero-results-query',
    label: 'Zero results with query',
    description: 'No results for the user\'s search term.',
    render: () => (
      <div style={{ padding: '1.5rem' }}>
        <ResultsCount total={0} showing={0} query="nonexistent gpu" />
      </div>
    ),
    instructions: '"No results for \'nonexistent gpu\'".',
  },
  {
    id: 'loading',
    label: 'Loading skeleton',
    description: 'Skeleton shown while results are being fetched.',
    render: () => (
      <div style={{ padding: '1.5rem' }}>
        <ResultsCount total={0} showing={0} loading={true} />
      </div>
    ),
    instructions: 'aria-busy="true". Skeleton text placeholder.',
  },
];

export default resultsCountScenarios;