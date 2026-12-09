/**
 * NavigationDrawer showcase scenarios.
 *
 * storeConnected: true — ThemeSwitcher reads themeStore; isolated theme
 * comparison is disabled for these scenarios.
 */

import React from 'react';
import { NavigationDrawer } from '../../components/app-shell/NavigationDrawer';
import type { ScenarioDef } from '../types';

const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'Catalog', href: '/catalog' },
];

function OpenDrawerScenario({ currentPath = '/' }: { currentPath?: string }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div style={{ padding: '1.5rem', minHeight: '200px', position: 'relative' }}>
      <button
        onClick={() => setOpen(true)}
        style={{ marginBottom: '0.75rem', padding: '0.5rem 1rem', cursor: 'pointer' }}
      >
        Open Drawer
      </button>
      <NavigationDrawer
        open={open}
        onClose={() => setOpen(false)}
        items={NAV_ITEMS}
        currentPath={currentPath}
        currentTheme="professional"
        onThemeChange={() => undefined}
      />
    </div>
  );
}

export const navigationDrawerScenarios: ScenarioDef[] = [
  {
    id: 'open-home',
    label: 'Open (home active)',
    description: 'NavigationDrawer open with Home as the active route.',
    render: () => <OpenDrawerScenario currentPath="/" />,
    instructions: 'Drawer slides in from left. Navigation shows Home as active. ThemeSwitcher list variant below separator. Close via × button, Escape, or backdrop.',
  },
  {
    id: 'open-catalog',
    label: 'Open (catalog active)',
    description: 'NavigationDrawer open with Catalog as the active route.',
    render: () => <OpenDrawerScenario currentPath="/catalog" />,
    instructions: 'Catalog link is active. Focus trapped within drawer. Escape closes and returns focus to trigger.',
  },
];

export default navigationDrawerScenarios;