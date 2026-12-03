/**
 * Zustand theme store — single authoritative runtime theme state.
 *
 * Persistence format: raw string in localStorage (key: 'pcshop-theme').
 * This matches the inline bootstrap script in index.html. Do NOT use a JSON
 * envelope here — the bootstrap script reads the value directly with
 * localStorage.getItem() and compares it against the VALID array.
 *
 * DOM synchronization is performed in main.tsx via a subscription, not here.
 * This keeps the store free of DOM side-effects and testable in jsdom.
 */
import { create } from 'zustand';
import { type ThemeName, THEME_DEFAULT, THEME_NAMES, THEME_STORAGE_KEY, isThemeName } from '../types/theme';

// ── Safe storage utilities ────────────────────────────────────────────────────

function readPersistedTheme(): ThemeName {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    return isThemeName(stored) ? stored : THEME_DEFAULT;
  } catch {
    // localStorage unavailable (e.g. private browsing restriction, security policy)
    return THEME_DEFAULT;
  }
}

function writePersistedTheme(theme: ThemeName): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage write failure is non-fatal; in-memory state remains authoritative.
  }
}

// ── Store ─────────────────────────────────────────────────────────────────────

interface ThemeState {
  theme: ThemeName;
  setTheme: (next: ThemeName) => void;
}

export const useThemeStore = create<ThemeState>((set, get) => ({
  theme: readPersistedTheme(),

  setTheme(next: ThemeName) {
    if (!THEME_NAMES.includes(next)) return;
    if (get().theme === next) return; // idempotent — no unnecessary updates
    writePersistedTheme(next);
    set({ theme: next });
  },
}));

/** Read the current theme once without subscribing. */
export function getTheme(): ThemeName {
  return useThemeStore.getState().theme;
}