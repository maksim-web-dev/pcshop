/**
 * AvailabilityIndicator showcase scenarios.
 * Demonstrates all three statuses and both sizes.
 */

import { AvailabilityIndicator } from '../../components/domain/AvailabilityIndicator';
import type { ScenarioDef } from '../types';

export const availabilityIndicatorScenarios: ScenarioDef[] = [
  {
    id: 'in-stock',
    label: 'In stock',
    description: 'Product available with stock count.',
    render: () => (
      <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <AvailabilityIndicator status="in_stock" />
        <AvailabilityIndicator status="in_stock" count={42} />
      </div>
    ),
    instructions: 'Cyan/green dot (aria-hidden) + status text. With and without count.',
  },
  {
    id: 'out-of-stock',
    label: 'Out of stock',
    description: 'Product not available.',
    render: () => (
      <div style={{ padding: '1.5rem' }}>
        <AvailabilityIndicator status="out_of_stock" />
      </div>
    ),
    instructions: 'No dot. text-status-outofstock-fg (red).',
  },
  {
    id: 'discontinued',
    label: 'Discontinued',
    description: 'Product permanently removed (isActive=false).',
    render: () => (
      <div style={{ padding: '1.5rem' }}>
        <AvailabilityIndicator status="discontinued" />
      </div>
    ),
    instructions: 'No dot. text-text-muted (grey).',
  },
  {
    id: 'sizes',
    label: 'Sizes',
    description: 'sm and md size comparison.',
    render: () => (
      <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <AvailabilityIndicator status="in_stock" count={10} size="sm" />
        <AvailabilityIndicator status="in_stock" count={10} size="md" />
        <AvailabilityIndicator status="out_of_stock" size="sm" />
        <AvailabilityIndicator status="out_of_stock" size="md" />
      </div>
    ),
    instructions: 'sm: text-body-sm + w-1.5/h-1.5 dot. md: text-body-base + w-2/h-2 dot.',
  },
];

export default availabilityIndicatorScenarios;