/**
 * Header showcase scenarios.
 *
 * storeConnected: true — Header reads themeStore, cartStore, and uses
 * react-router hooks. Isolated theme comparison is disabled.
 * Header is fixed-positioned — it renders at the top of the viewport.
 */

import { Header } from '../../components/app-shell/Header';
import type { ScenarioDef } from '../types';

export const headerScenarios: ScenarioDef[] = [
  {
    id: 'default',
    label: 'Default',
    description: 'Header in its current theme and state (reads themeStore and cartStore).',
    render: () => (
      <div style={{ minHeight: '80px' }}>
        <Header />
      </div>
    ),
    instructions: 'Header is fixed to the top of the viewport. Switch theme via the ThemeSwitcher icon (desktop) or hamburger → drawer (mobile). Search icon opens SearchOverlay. Gaming theme shows ⚡ logo prefix and uses SearchOverlay instead of SearchInput.',
  },
];

export default headerScenarios;