/**
 * Badge showcase scenarios.
 */

import { Badge } from '../../components/ui/Badge';
import type { ScenarioDef } from '../types';

function AllVariants() {
  return (
    <div style={{ padding: '2rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
      <Badge label="Default" variant="default" size="md" />
      <Badge label="Success" variant="success" size="md" />
      <Badge label="Warning" variant="warning" size="md" />
      <Badge label="Error" variant="error" size="md" />
      <Badge label="Info" variant="info" size="md" />
    </div>
  );
}

function AllSizes() {
  return (
    <div style={{ padding: '2rem', display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
      <Badge label="Small" variant="default" size="sm" />
      <Badge label="Medium" variant="default" size="md" />
    </div>
  );
}

function LongLabel() {
  return (
    <div style={{ padding: '2rem' }}>
      <Badge label="This badge has a very long label that exceeds forty characters" variant="info" size="md" />
    </div>
  );
}

function CategoryExamples() {
  const categories = ['CPUs', 'GPUs', 'Memory', 'Storage', 'Accessories'];
  return (
    <div style={{ padding: '2rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
      {categories.map((cat) => (
        <Badge key={cat} label={cat} variant="default" size="md" />
      ))}
    </div>
  );
}

function StatusExamples() {
  return (
    <div style={{ padding: '2rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
      <Badge label="In stock" variant="success" size="md" />
      <Badge label="Low stock" variant="warning" size="md" />
      <Badge label="Out of stock" variant="error" size="md" />
      <Badge label="New arrival" variant="info" size="md" />
      <Badge label="Info" variant="info" size="sm" />
    </div>
  );
}

function MultipleBadges() {
  return (
    <div style={{ padding: '2rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
      <Badge label="Default" variant="default" size="md" />
      <Badge label="Success" variant="success" size="md" />
      <Badge label="Warning" variant="warning" size="md" />
      <Badge label="Error" variant="error" size="md" />
      <Badge label="Info" variant="info" size="md" />
      <Badge label="Small default" variant="default" size="sm" />
      <Badge label="Small success" variant="success" size="sm" />
      <Badge label="Small warning" variant="warning" size="sm" />
      <Badge label="Small error" variant="error" size="sm" />
    </div>
  );
}

const badgeScenarios: ScenarioDef[] = [
  {
    id: 'all-variants',
    label: 'All variants',
    description: 'All 5 badge variants at medium size in a flex row.',
    render: () => <AllVariants />,
  },
  {
    id: 'all-sizes',
    label: 'All sizes',
    description: 'Default variant in small and medium sizes.',
    render: () => <AllSizes />,
  },
  {
    id: 'long-label',
    label: 'Long label',
    description: 'Badge with a 60+ character label — no clipping or truncation expected.',
    render: () => <LongLabel />,
  },
  {
    id: 'category-examples',
    label: 'Category examples',
    description: 'Badges representing product categories: CPUs, GPUs, Memory, Storage, Accessories.',
    render: () => <CategoryExamples />,
  },
  {
    id: 'status-examples',
    label: 'Status examples',
    description: 'Availability and status badges: In stock, Low stock, Out of stock, New arrival, Info.',
    render: () => <StatusExamples />,
  },
  {
    id: 'multiple-badges',
    label: 'Multiple badges',
    description: '9 badges of different variants and sizes rendered together.',
    render: () => <MultipleBadges />,
  },
];

export default badgeScenarios;