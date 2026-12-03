/**
 * ThemeSwitcher showcase scenarios.
 *
 * Uses the real production ThemeSwitcher implementation.
 * ThemeSwitcher is store-connected (Zustand themeStore) — these scenarios
 * use the global theme mode only. Isolated three-theme comparison is not
 * available for this component because it has a single shared theme state.
 */

import { ThemeSwitcher } from '../../components/app-shell/ThemeSwitcher';
import type { ScenarioDef } from '../types';

export const themeSwitcherScenarios: ScenarioDef[] = [
  {
    id: 'icon-variant',
    label: 'Icon variant',
    description:
      'Compact trigger button showing current theme label with popover. Used in the Header.',
    render: () => (
      <div style={{ padding: '2rem', display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
        <ThemeSwitcher variant="icon" />
      </div>
    ),
    instructions:
      'Click the button to open the theme listbox. Use ArrowUp/ArrowDown to navigate, Enter/Space to select, Escape to close.',
  },
  {
    id: 'list-variant',
    label: 'List variant',
    description:
      'Inline visible listbox, always expanded. Used in NavigationDrawer.',
    render: () => (
      <div style={{ padding: '2rem', maxWidth: '240px' }}>
        <ThemeSwitcher variant="list" />
      </div>
    ),
    instructions:
      'Use ArrowUp/ArrowDown to move between options, Enter/Space to select.',
  },
  {
    id: 'icon-open-state',
    label: 'Icon variant — open popover',
    description:
      'Shows the icon variant after the popover is opened. Interaction: click the button to open.',
    render: () => (
      <div style={{ padding: '2rem 2rem 8rem', display: 'flex', alignItems: 'flex-start' }}>
        <ThemeSwitcher variant="icon" />
        <span style={{ marginLeft: '1rem', fontSize: '0.875rem', color: 'var(--color-text-muted)', alignSelf: 'center' }}>
          ← click to open
        </span>
      </div>
    ),
    instructions:
      'Click the button. The listbox popover opens below. Navigate with arrow keys, confirm with Enter.',
  },
  {
    id: 'keyboard-navigation',
    label: 'Keyboard navigation',
    description:
      'Demonstrates roving tabindex and keyboard focus management in the list variant.',
    render: () => (
      <div style={{ padding: '2rem', maxWidth: '240px' }}>
        <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', marginBottom: '1rem' }}>
          Tab to focus the list, then use ArrowDown/Up.
        </p>
        <ThemeSwitcher variant="list" />
      </div>
    ),
    instructions:
      'Tab into the list. Press ArrowDown to move focus to the next option, ArrowUp to move back. Press Enter or Space to select. Focus ring should be visible on the focused option.',
  },
  {
    id: 'mobile-presentation',
    label: 'Mobile presentation',
    description:
      'List variant as rendered on mobile (narrow container). Set viewport to 375px to preview.',
    render: () => (
      <div style={{ padding: '1rem', background: 'var(--color-bg-elevated)', borderRadius: 'var(--radius-card)' }}>
        <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Theme
        </p>
        <ThemeSwitcher variant="list" />
      </div>
    ),
    instructions: 'Set the container preview to 375px to simulate mobile width.',
  },
];