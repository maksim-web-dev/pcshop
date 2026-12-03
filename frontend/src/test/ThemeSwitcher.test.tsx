/**
 * Unit tests for ThemeSwitcher component.
 * Verifies rendering, keyboard interaction, focus management, and store integration.
 */

import { beforeEach, describe, expect, it, vi } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { THEME_NAMES, THEME_STORAGE_KEY } from '../types/theme';

// Reset store state and localStorage before each test
beforeEach(() => {
  localStorage.clear();
  vi.resetModules();
  vi.restoreAllMocks();
});

async function renderSwitcher(variant: 'icon' | 'list' = 'list') {
  const { ThemeSwitcher } = await import('../components/app-shell/ThemeSwitcher');
  render(<ThemeSwitcher variant={variant} />);
}

// ── List variant ──────────────────────────────────────────────────────────────

describe('list variant — rendering', () => {
  it('renders a listbox with aria-label "Select theme"', async () => {
    await renderSwitcher('list');
    expect(screen.getByRole('listbox', { name: 'Select theme' })).toBeInTheDocument();
  });

  it('renders an option for each supported theme', async () => {
    await renderSwitcher('list');
    for (const t of THEME_NAMES) {
      expect(screen.getByRole('option', { name: new RegExp(t, 'i') })).toBeInTheDocument();
    }
  });

  it('marks the active theme option as aria-selected', async () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'gaming');
    await renderSwitcher('list');
    const gamingOption = screen.getByRole('option', { name: /gaming/i });
    expect(gamingOption).toHaveAttribute('aria-selected', 'true');
    const professionalOption = screen.getByRole('option', { name: /professional/i });
    expect(professionalOption).toHaveAttribute('aria-selected', 'false');
  });
});

describe('list variant — pointer interaction', () => {
  it('updates the store when a different theme option is clicked', async () => {
    const user = userEvent.setup();
    await renderSwitcher('list');
    const { useThemeStore } = await import('../store/themeStore');

    await user.click(screen.getByRole('option', { name: /premium/i }));
    expect(useThemeStore.getState().theme).toBe('premium');
  });

  it('renders the newly selected theme as active after click', async () => {
    const user = userEvent.setup();
    await renderSwitcher('list');

    await user.click(screen.getByRole('option', { name: /gaming/i }));
    expect(screen.getByRole('option', { name: /gaming/i })).toHaveAttribute('aria-selected', 'true');
  });
});

describe('list variant — keyboard interaction', () => {
  it('selects a theme on Enter key when option is focused', async () => {
    const user = userEvent.setup();
    await renderSwitcher('list');
    const { useThemeStore } = await import('../store/themeStore');

    const premiumOption = screen.getByRole('option', { name: /premium/i });
    act(() => { premiumOption.focus(); });
    await user.keyboard('{Enter}');
    expect(useThemeStore.getState().theme).toBe('premium');
  });

  it('selects a theme on Space key when option is focused', async () => {
    const user = userEvent.setup();
    await renderSwitcher('list');
    const { useThemeStore } = await import('../store/themeStore');

    const gamingOption = screen.getByRole('option', { name: /gaming/i });
    act(() => { gamingOption.focus(); });
    await user.keyboard(' ');
    expect(useThemeStore.getState().theme).toBe('gaming');
  });

  it('moves focus to the next option on ArrowDown', async () => {
    const user = userEvent.setup();
    await renderSwitcher('list');

    const options = screen.getAllByRole('option');
    act(() => { options[0].focus(); });
    await user.keyboard('{ArrowDown}');
    expect(options[1]).toHaveFocus();
  });

  it('moves focus to the previous option on ArrowUp', async () => {
    const user = userEvent.setup();
    await renderSwitcher('list');

    const options = screen.getAllByRole('option');
    act(() => { options[1].focus(); });
    await user.keyboard('{ArrowUp}');
    expect(options[0]).toHaveFocus();
  });

  it('wraps to last option on ArrowUp from first', async () => {
    const user = userEvent.setup();
    await renderSwitcher('list');

    const options = screen.getAllByRole('option');
    act(() => { options[0].focus(); });
    await user.keyboard('{ArrowUp}');
    expect(options[options.length - 1]).toHaveFocus();
  });

  it('jumps to first option on Home key', async () => {
    const user = userEvent.setup();
    await renderSwitcher('list');

    const options = screen.getAllByRole('option');
    act(() => { options[2].focus(); });
    await user.keyboard('{Home}');
    expect(options[0]).toHaveFocus();
  });

  it('jumps to last option on End key', async () => {
    const user = userEvent.setup();
    await renderSwitcher('list');

    const options = screen.getAllByRole('option');
    act(() => { options[0].focus(); });
    await user.keyboard('{End}');
    expect(options[options.length - 1]).toHaveFocus();
  });
});

// ── Icon variant ──────────────────────────────────────────────────────────────

describe('icon variant — rendering', () => {
  it('renders a trigger button with aria-label naming the current theme', async () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'professional');
    await renderSwitcher('icon');
    const trigger = screen.getByRole('button', { name: /theme.*professional/i });
    expect(trigger).toBeInTheDocument();
  });

  it('trigger has aria-haspopup="listbox"', async () => {
    await renderSwitcher('icon');
    const trigger = screen.getByRole('button', { name: /theme/i });
    expect(trigger).toHaveAttribute('aria-haspopup', 'listbox');
  });

  it('listbox is hidden before trigger is activated', async () => {
    await renderSwitcher('icon');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });
});

describe('icon variant — trigger behavior', () => {
  it('opens the listbox on click', async () => {
    const user = userEvent.setup();
    await renderSwitcher('icon');

    await user.click(screen.getByRole('button', { name: /theme/i }));
    expect(screen.getByRole('listbox', { name: 'Select theme' })).toBeInTheDocument();
  });

  it('closes the listbox on Escape and restores focus to trigger', async () => {
    const user = userEvent.setup();
    await renderSwitcher('icon');

    const trigger = screen.getByRole('button', { name: /theme/i });
    await user.click(trigger);
    expect(screen.getByRole('listbox', { name: 'Select theme' })).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it('closes and updates store when option is selected', async () => {
    const user = userEvent.setup();
    await renderSwitcher('icon');
    const { useThemeStore } = await import('../store/themeStore');

    await user.click(screen.getByRole('button', { name: /theme/i }));
    await user.click(screen.getByRole('option', { name: /gaming/i }));

    expect(useThemeStore.getState().theme).toBe('gaming');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });
});

// ── Store integration ─────────────────────────────────────────────────────────

describe('store integration', () => {
  it('ThemeSwitcher and themeStore share the same state', async () => {
    const user = userEvent.setup();
    await renderSwitcher('list');
    const { useThemeStore } = await import('../store/themeStore');

    // Store starts at professional (default)
    expect(useThemeStore.getState().theme).toBe('professional');

    await user.click(screen.getByRole('option', { name: /premium/i }));

    // Both store and UI reflect the change
    expect(useThemeStore.getState().theme).toBe('premium');
    expect(screen.getByRole('option', { name: /premium/i })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('option', { name: /professional/i })).toHaveAttribute('aria-selected', 'false');
  });
});