/**
 * Navigation showcase scenarios.
 */

import { Navigation } from '../../components/app-shell/Navigation';
import type { ScenarioDef } from '../types';

const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'Catalog', href: '/catalog' },
];

export const navigationScenarios: ScenarioDef[] = [
  {
    id: 'home-active',
    label: 'Home active',
    description: 'Home link is active (currentPath="/").',
    render: () => (
      <div style={{ padding: '1.5rem' }}>
        <Navigation items={NAV_ITEMS} currentPath="/" />
      </div>
    ),
    instructions: 'Home link has aria-current="page" and active underline. Catalog link is inactive.',
  },
  {
    id: 'catalog-active',
    label: 'Catalog active',
    description: 'Catalog link is active (currentPath="/catalog").',
    render: () => (
      <div style={{ padding: '1.5rem' }}>
        <Navigation items={NAV_ITEMS} currentPath="/catalog" />
      </div>
    ),
    instructions: 'Catalog link has aria-current="page" and active underline. Home link is inactive.',
  },
  {
    id: 'catalog-nested-active',
    label: 'Catalog nested path active',
    description: 'currentPath="/catalog?category=gpu" — prefix match activates Catalog.',
    render: () => (
      <div style={{ padding: '1.5rem' }}>
        <Navigation items={NAV_ITEMS} currentPath="/catalog?category=gpu" />
      </div>
    ),
    instructions: 'Catalog link is active due to prefix match. Home is inactive.',
  },
  {
    id: 'no-active',
    label: 'No active item',
    description: 'currentPath="/product/123" — no nav item matches.',
    render: () => (
      <div style={{ padding: '1.5rem' }}>
        <Navigation items={NAV_ITEMS} currentPath="/product/123" />
      </div>
    ),
    instructions: 'Neither link has aria-current="page". Both links use inactive styling.',
  },
];

export default navigationScenarios;