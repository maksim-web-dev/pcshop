/**
 * NavigationDrawer — mobile/tablet slide-in navigation panel.
 *
 * Composes Drawer (ui/), Navigation, and ThemeSwitcher.
 * Controlled via open/onClose props from Header.
 * data-theme forwarded to Drawer for correct portal token scope.
 *
 * Desktop auto-close: when viewport reaches ≥1024px while open, calls onClose()
 * to prevent scroll lock and focus trapping from persisting on desktop.
 *
 * app-shell/ component — no router or API knowledge.
 * ThemeSwitcher reads themeStore directly (storeConnected).
 */

import { useEffect } from 'react';
import { Drawer } from '../ui/Drawer';
import { Navigation } from './Navigation';
import { ThemeSwitcher } from './ThemeSwitcher';
import type { ThemeName } from '../../types/theme';

// ── Types ─────────────────────────────────────────────────────────────────────

interface NavItem {
  label: string;
  href: string;
}

interface NavigationDrawerProps {
  open: boolean;
  onClose: () => void;
  items: NavItem[];
  currentPath: string;
  currentTheme: ThemeName;
  onThemeChange: (theme: ThemeName) => void;
  id?: string;
}

// ── Component ─────────────────────────────────────────────────────────────────

export function NavigationDrawer({
  open,
  onClose,
  items,
  currentPath,
  currentTheme,
  id,
}: NavigationDrawerProps) {
  // Auto-close when viewport expands to desktop (≥1024px)
  // Prevents Drawer's scroll lock + focus trap from remaining active on desktop
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    if (mq.matches && open) {
      onClose();
    }
    const handler = (e: MediaQueryListEvent) => {
      if (e.matches && open) onClose();
    };
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, [open, onClose]);

  return (
    <Drawer
      open={open}
      onClose={onClose}
      side="left"
      title="Menu"
      size="md"
      id={id}
      data-theme={currentTheme}
    >
      <div className="flex flex-col gap-6">
        <Navigation items={items} currentPath={currentPath} />
        <div className="border-t border-border-default pt-4">
          <p className="text-body-sm text-text-muted mb-2">Theme</p>
          <ThemeSwitcher variant="list" />
        </div>
      </div>
    </Drawer>
  );
}