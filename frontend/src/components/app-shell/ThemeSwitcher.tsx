/**
 * ThemeSwitcher — theme selection control.
 *
 * ARIA pattern: listbox / option (spec component 18, correction I3).
 * "menu" is incorrect here because the selection is persistent state, not a transient action.
 *
 * Keyboard interaction (ARIA Listbox pattern):
 *   ArrowDown / ArrowUp — move focus between options
 *   Home / End          — jump to first / last option
 *   Enter / Space       — select focused option
 *   Escape              — close the popover (icon variant) without changing selection
 *   Tab                 — close and move focus to next focusable element
 *
 * Variants:
 *   'icon'  — compact trigger button showing current theme initial; used in Header
 *   'list'  — inline visible list; used in NavigationDrawer
 *
 * Styling uses semantic CSS tokens only — no hardcoded colors.
 */

import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { useThemeStore } from '../../store/themeStore';
import { THEME_NAMES, type ThemeName } from '../../types/theme';

// ── Types ─────────────────────────────────────────────────────────────────────

interface ThemeSwitcherProps {
  variant?: 'icon' | 'list';
  className?: string;
}

// ── Helpers ───────────────────────────────────────────────────────────────────

const THEME_LABELS: Record<ThemeName, string> = {
  professional: 'Professional',
  premium: 'Premium',
  gaming: 'Gaming',
};

// ── Component ─────────────────────────────────────────────────────────────────

export function ThemeSwitcher({ variant = 'icon', className = '' }: ThemeSwitcherProps) {
  const theme = useThemeStore((s) => s.theme);
  const setTheme = useThemeStore((s) => s.setTheme);

  const listboxId = useId();
  const [open, setOpen] = useState(false);

  // keyboardPos: active keyboard-navigation position within the listbox.
  // null = no keyboard navigation in progress; roving tabindex falls back to the
  // selected theme option. This avoids calling setState inside a useEffect to sync
  // with external store changes — when keyboardPos is null, focusedIndex is derived
  // directly from theme, so external setTheme calls are reflected automatically.
  const [keyboardPos, setKeyboardPos] = useState<number | null>(null);
  const focusedIndex = keyboardPos !== null ? keyboardPos : THEME_NAMES.indexOf(theme);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const listboxRef = useRef<HTMLUListElement>(null);
  const optionRefs = useRef<(HTMLLIElement | null)[]>([]);

  const closeAndRestoreFocus = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  // Focus the correct option when popover opens (icon variant).
  // setKeyboardPos is NOT called here — the onFocus handler on the option
  // updates it when .focus() triggers the focus event.
  useEffect(() => {
    if (open && variant === 'icon') {
      optionRefs.current[THEME_NAMES.indexOf(theme)]?.focus();
    }
  }, [open, theme, variant]);

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (
        listboxRef.current &&
        !listboxRef.current.contains(e.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  const selectTheme = useCallback(
    (next: ThemeName) => {
      setTheme(next);
      setKeyboardPos(null); // reset keyboard navigation state after selection
      if (variant === 'icon') closeAndRestoreFocus();
    },
    [setTheme, setKeyboardPos, variant, closeAndRestoreFocus]
  );

  const handleListboxKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      const count = THEME_NAMES.length;
      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          {
            const next = (focusedIndex + 1) % count;
            setKeyboardPos(next);
            optionRefs.current[next]?.focus();
          }
          break;
        case 'ArrowUp':
          e.preventDefault();
          {
            const prev = (focusedIndex - 1 + count) % count;
            setKeyboardPos(prev);
            optionRefs.current[prev]?.focus();
          }
          break;
        case 'Home':
          e.preventDefault();
          setKeyboardPos(0);
          optionRefs.current[0]?.focus();
          break;
        case 'End':
          e.preventDefault();
          setKeyboardPos(count - 1);
          optionRefs.current[count - 1]?.focus();
          break;
        case 'Enter':
        case ' ':
          e.preventDefault();
          selectTheme(THEME_NAMES[focusedIndex]);
          break;
        case 'Escape':
          e.preventDefault();
          if (variant === 'icon') closeAndRestoreFocus();
          break;
        case 'Tab':
          if (variant === 'icon') setOpen(false);
          break;
        default:
          break;
      }
    },
    [focusedIndex, selectTheme, variant, closeAndRestoreFocus]
  );

  // ── List variant (inline, always visible) ─────────────────────────────────

  if (variant === 'list') {
    return (
      <ul
        ref={listboxRef}
        role="listbox"
        aria-label="Select theme"
        className={`flex flex-col gap-1 ${className}`}
        onKeyDown={handleListboxKeyDown}
      >
        {THEME_NAMES.map((t, idx) => (
          <li
            key={t}
            ref={(el) => { optionRefs.current[idx] = el; }}
            role="option"
            aria-selected={theme === t}
            tabIndex={focusedIndex === idx ? 0 : -1}
            onFocus={() => setKeyboardPos(idx)}
            onClick={() => selectTheme(t)}
            className={[
              'px-3 py-2 rounded cursor-pointer text-body-base font-body',
              'focus-visible:outline-none focus-visible:ring-[length:var(--focus-ring-width)]',
              'focus-visible:ring-[color:var(--color-focus-ring)]',
              'focus-visible:ring-offset-[length:var(--focus-ring-offset)]',
              theme === t
                ? 'bg-action-primary text-[color:var(--color-action-primary-fg)]'
                : 'text-text-primary hover:bg-bg-secondary',
            ].join(' ')}
          >
            {THEME_LABELS[t]}
          </li>
        ))}
      </ul>
    );
  }

  // ── Icon variant (trigger + popover) ─────────────────────────────────────

  return (
    <div className={`relative inline-block ${className}`}>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-label={`Theme: ${THEME_LABELS[theme]}`}
        onClick={() => setOpen((v) => !v)}
        className={[
          'inline-flex items-center justify-center',
          'px-3 py-1.5 rounded text-body-sm font-body font-medium',
          'bg-bg-elevated border border-border-default text-text-primary',
          'hover:bg-bg-secondary',
          'focus-visible:outline-none focus-visible:ring-[length:var(--focus-ring-width)]',
          'focus-visible:ring-[color:var(--color-focus-ring)]',
          'focus-visible:ring-offset-[length:var(--focus-ring-offset)]',
          'transition-colors duration-fast',
        ].join(' ')}
      >
        {THEME_LABELS[theme]}
        <span
          aria-hidden="true"
          className={`ml-1 transition-transform duration-fast ${open ? 'rotate-180' : ''}`}
        >
          ▾
        </span>
      </button>

      {/* Always rendered so aria-controls always resolves; hidden attribute removes it from AT when closed */}
      <ul
        id={listboxId}
        ref={listboxRef}
        role="listbox"
        aria-label="Select theme"
        hidden={!open}
        className={[
          'absolute right-0 top-full mt-1 z-dropdown',
          'min-w-[9rem] py-1 rounded-card',
          'bg-bg-elevated border border-border-default shadow-card',
        ].join(' ')}
        onKeyDown={handleListboxKeyDown}
      >
        {THEME_NAMES.map((t, idx) => (
          <li
            key={t}
            ref={(el) => { optionRefs.current[idx] = el; }}
            role="option"
            aria-selected={theme === t}
            tabIndex={focusedIndex === idx ? 0 : -1}
            onFocus={() => setKeyboardPos(idx)}
            onClick={() => selectTheme(t)}
            className={[
              'px-4 py-2 cursor-pointer text-body-sm',
              'focus-visible:outline-none focus-visible:ring-[length:var(--focus-ring-width)]',
              'focus-visible:ring-[color:var(--color-focus-ring)]',
              'focus-visible:ring-offset-[length:var(--focus-ring-offset)]',
              theme === t
                ? 'bg-action-primary text-[color:var(--color-action-primary-fg)] font-medium'
                : 'text-text-primary hover:bg-bg-secondary',
            ].join(' ')}
          >
            {THEME_LABELS[t]}
          </li>
        ))}
      </ul>
    </div>
  );
}