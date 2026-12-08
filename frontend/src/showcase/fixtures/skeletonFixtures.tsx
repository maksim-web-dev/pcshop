/**
 * Skeleton showcase scenarios.
 */

import { Skeleton } from '../../components/ui/Skeleton';
import type { ScenarioDef } from '../types';

function SingleTextLine() {
  return (
    <div style={{ padding: '2rem', maxWidth: '400px' }}>
      <Skeleton variant="text" />
    </div>
  );
}

function MultipleTextLines() {
  return (
    <div style={{ padding: '2rem', maxWidth: '400px' }}>
      <Skeleton variant="text" lines={4} />
    </div>
  );
}

function Rectangular() {
  return (
    <div style={{ padding: '2rem', maxWidth: '400px' }}>
      <Skeleton variant="rectangular" height={120} />
    </div>
  );
}

function Circular() {
  return (
    <div style={{ padding: '2rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
      <Skeleton variant="circular" />
      <Skeleton variant="circular" width={48} height={48} />
      <Skeleton variant="circular" width={64} height={64} />
    </div>
  );
}

function CustomNumericDimensions() {
  return (
    <div style={{ padding: '2rem' }}>
      <Skeleton variant="rectangular" width={200} height={60} />
    </div>
  );
}

function CustomCssDimensions() {
  return (
    <div style={{ padding: '2rem' }}>
      <Skeleton variant="rectangular" width="80%" height="2rem" />
    </div>
  );
}

function NoAnimation() {
  return (
    <div style={{ padding: '2rem', maxWidth: '400px' }}>
      <Skeleton variant="text" animate={false} lines={3} />
    </div>
  );
}

function ProductLayoutLoading() {
  return (
    <div style={{ padding: '2rem', maxWidth: '320px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* Image block */}
      <Skeleton variant="rectangular" height={200} />

      {/* Avatar + title area */}
      <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
        <Skeleton variant="circular" width={40} height={40} />
        <div style={{ flex: 1 }}>
          <Skeleton variant="text" />
        </div>
      </div>

      {/* Description lines */}
      <Skeleton variant="text" lines={3} />

      {/* Price / CTA area */}
      <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', marginTop: '0.5rem' }}>
        <Skeleton variant="rectangular" width={80} height={28} />
        <Skeleton variant="rectangular" width={120} height={36} />
      </div>
    </div>
  );
}

const skeletonScenarios: ScenarioDef[] = [
  {
    id: 'single-text-line',
    label: 'Single text line',
    description: 'Skeleton variant="text" — single line, full width.',
    render: () => <SingleTextLine />,
  },
  {
    id: 'multiple-text-lines',
    label: 'Multiple text lines',
    description: 'Skeleton variant="text" with lines={4}. Last line is 75% width.',
    render: () => <MultipleTextLines />,
  },
  {
    id: 'rectangular',
    label: 'Rectangular',
    description: 'Skeleton variant="rectangular" with height={120}.',
    render: () => <Rectangular />,
  },
  {
    id: 'circular',
    label: 'Circular',
    description: 'Circular Skeletons at default size (40px), 48px, and 64px.',
    render: () => <Circular />,
  },
  {
    id: 'custom-numeric-dimensions',
    label: 'Custom numeric dimensions',
    description: 'Skeleton with numeric width={200} height={60} — converted to px.',
    render: () => <CustomNumericDimensions />,
  },
  {
    id: 'custom-css-dimensions',
    label: 'Custom CSS dimensions',
    description: 'Skeleton with string CSS dimensions: width="80%" height="2rem".',
    render: () => <CustomCssDimensions />,
  },
  {
    id: 'no-animation',
    label: 'No animation',
    description: 'Skeleton with animate={false} — static background, no shimmer.',
    render: () => <NoAnimation />,
  },
  {
    id: 'product-layout-loading',
    label: 'Product layout loading',
    description: 'Composition of Skeletons representing a product card in loading state.',
    render: () => <ProductLayoutLoading />,
  },
];

export default skeletonScenarios;