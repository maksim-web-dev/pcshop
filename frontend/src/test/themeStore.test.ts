/**
 * Unit tests for themeStore.
 * Uses vi.resetModules() + dynamic import so each test block gets a fresh
 * store instance initialized from the current localStorage state.
 */

import { beforeEach, describe, expect, it, vi } from 'vitest';
import { THEME_STORAGE_KEY } from '../types/theme';

// Reset module registry and storage before every test
beforeEach(() => {
  localStorage.clear();
  vi.resetModules();
  vi.restoreAllMocks();
});

// Helper: fresh store after setting up localStorage
async function freshStore() {
  const mod = await import('../store/themeStore');
  return mod;
}

// ── Initial state ─────────────────────────────────────────────────────────────

describe('initial state', () => {
  it('defaults to professional when storage is empty', async () => {
    const { useThemeStore } = await freshStore();
    expect(useThemeStore.getState().theme).toBe('professional');
  });

  it('restores gaming from localStorage', async () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'gaming');
    const { useThemeStore } = await freshStore();
    expect(useThemeStore.getState().theme).toBe('gaming');
  });

  it('restores premium from localStorage', async () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'premium');
    const { useThemeStore } = await freshStore();
    expect(useThemeStore.getState().theme).toBe('premium');
  });

  it('falls back to professional for an unrecognized stored value', async () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'dark-mode');
    const { useThemeStore } = await freshStore();
    expect(useThemeStore.getState().theme).toBe('professional');
  });

  it('falls back to professional for empty string in storage', async () => {
    localStorage.setItem(THEME_STORAGE_KEY, '');
    const { useThemeStore } = await freshStore();
    expect(useThemeStore.getState().theme).toBe('professional');
  });

  it('falls back to professional when localStorage.getItem throws', async () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new DOMException('Forbidden', 'SecurityError');
    });
    const { useThemeStore } = await freshStore();
    expect(useThemeStore.getState().theme).toBe('professional');
  });
});

// ── setTheme ─────────────────────────────────────────────────────────────────

describe('setTheme', () => {
  it('updates the in-memory theme', async () => {
    const { useThemeStore } = await freshStore();
    useThemeStore.getState().setTheme('gaming');
    expect(useThemeStore.getState().theme).toBe('gaming');
  });

  it('persists the new theme to localStorage', async () => {
    const { useThemeStore } = await freshStore();
    useThemeStore.getState().setTheme('premium');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('premium');
  });

  it('is idempotent — repeated selection of the current theme does not notify subscribers', async () => {
    const { useThemeStore } = await freshStore();
    useThemeStore.getState().setTheme('professional'); // set initial state
    const listener = vi.fn();
    const unsub = useThemeStore.subscribe(listener);
    useThemeStore.getState().setTheme('professional'); // same theme again
    expect(listener).not.toHaveBeenCalled();
    unsub();
  });

  it('ignores unsupported theme values and leaves state unchanged', async () => {
    const { useThemeStore } = await freshStore();
    useThemeStore.getState().setTheme('gaming');
    // @ts-expect-error intentionally invalid value
    useThemeStore.getState().setTheme('unsupported');
    expect(useThemeStore.getState().theme).toBe('gaming');
  });
});

// ── Storage failure handling ───────────────────────────────────────────────────

describe('storage failure handling', () => {
  it('allows in-memory switching when localStorage.setItem throws', async () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('QuotaExceededError');
    });
    const { useThemeStore } = await freshStore();
    expect(() => useThemeStore.getState().setTheme('gaming')).not.toThrow();
    expect(useThemeStore.getState().theme).toBe('gaming');
  });
});