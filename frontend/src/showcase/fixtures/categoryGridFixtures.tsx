import { CategoryGrid } from '../../components/domain/CategoryGrid';
import type { ScenarioDef } from '../types';

const SAMPLE_CATEGORIES = [
  { id: 'cat-1', name: 'Laptops', slug: 'laptops' },
  { id: 'cat-2', name: 'Desktop PCs', slug: 'desktop-pcs' },
  { id: 'cat-3', name: 'Monitors', slug: 'monitors' },
  { id: 'cat-4', name: 'Peripherals', slug: 'peripherals' },
];

const categoryGridScenarios: ScenarioDef[] = [
  {
    id: 'default',
    label: 'Default',
    description: 'Four category tiles without images — shows placeholder letters.',
    render: () => (
      <div className="p-6">
        <CategoryGrid categories={SAMPLE_CATEGORIES} />
      </div>
    ),
  },
  {
    id: 'loading',
    label: 'Loading',
    description: 'Loading skeleton — four shimmer tiles.',
    render: () => (
      <div className="p-6">
        <CategoryGrid categories={[]} loading />
      </div>
    ),
  },
  {
    id: 'two-categories',
    label: 'Two categories',
    description: 'Partial category list — two items in a 2-column grid.',
    render: () => (
      <div className="p-6">
        <CategoryGrid
          categories={[
            { id: 'cat-1', name: 'Laptops', slug: 'laptops' },
            { id: 'cat-3', name: 'Monitors', slug: 'monitors' },
          ]}
          title="Browse Categories"
        />
      </div>
    ),
  },
];

export default categoryGridScenarios;
