/**
 * Breadcrumbs showcase scenarios.
 */

import { Breadcrumbs } from '../../components/app-shell/Breadcrumbs';
import type { ScenarioDef } from '../types';

export const breadcrumbsScenarios: ScenarioDef[] = [
  {
    id: 'catalog-path',
    label: 'Catalog path (3 items)',
    description: 'Standard three-level path: Home → Catalog → category name.',
    render: () => (
      <div style={{ padding: '1.5rem' }}>
        <Breadcrumbs items={[
          { label: 'Home', href: '/' },
          { label: 'Catalog', href: '/catalog' },
          { label: 'Graphics Cards' },
        ]} />
      </div>
    ),
    instructions: 'Home and Catalog are links. "Graphics Cards" is the current page (aria-current="page").',
  },
  {
    id: 'product-path',
    label: 'Product path (4 items)',
    description: 'Deep path: Home → Catalog → Category → Product name.',
    render: () => (
      <div style={{ padding: '1.5rem' }}>
        <Breadcrumbs items={[
          { label: 'Home', href: '/' },
          { label: 'Catalog', href: '/catalog' },
          { label: 'Graphics Cards', href: '/catalog?category=graphics-cards' },
          { label: 'NVIDIA GeForce RTX 4080 Super 16GB' },
        ]} />
      </div>
    ),
    instructions: 'Three links + current product page as final item. Product name truncates on mobile.',
  },
  {
    id: 'single-item',
    label: 'Single item (home only)',
    description: 'Single breadcrumb — the current page with no preceding trail.',
    render: () => (
      <div style={{ padding: '1.5rem' }}>
        <Breadcrumbs items={[{ label: 'Home' }]} />
      </div>
    ),
    instructions: 'No separator rendered. Single item has aria-current="page".',
  },
  {
    id: 'long-labels',
    label: 'Long labels',
    description: 'Very long label text — truncation behavior on narrow viewports.',
    render: () => (
      <div style={{ padding: '1.5rem', maxWidth: '400px' }}>
        <Breadcrumbs items={[
          { label: 'Home', href: '/' },
          { label: 'Ultra-High Performance Gaming Peripherals & Accessories', href: '/catalog' },
          { label: 'Corsair K100 RGB Optical-Mechanical Gaming Keyboard with Elgato Stream Deck Integration' },
        ]} />
      </div>
    ),
    instructions: 'Container is limited to 400px. Long labels are truncated with ellipsis.',
  },
];

export default breadcrumbsScenarios;