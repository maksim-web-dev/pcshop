/**
 * Header — fixed top navigation bar.
 *
 * Connected component: reads theme from themeStore, cart count from cartStore,
 * current path from useLocation. Uses useNavigate for search submission.
 *
 * Responsive layout:
 *   Mobile/tablet (<1024px): logo + search icon + cart + hamburger → NavigationDrawer
 *   Desktop (≥1024px): logo + Navigation + search + CartBadge + ThemeSwitcher
 *
 * Theme-specific search (desktop only):
 *   Gaming: search IconButton → SearchOverlay
 *   Premium/Professional: SearchInput inline
 *
 * app-shell/ component — reads themeStore and cartStore; uses router hooks.
 */

import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useThemeStore } from '../../store/themeStore';
import { useCartStore } from '../../store/cartStore';
import { Navigation } from './Navigation';
import { NavigationDrawer } from './NavigationDrawer';
import { SearchInput } from './SearchInput';
import { SearchOverlay } from './SearchOverlay';
import { CartBadge } from './CartBadge';
import { ThemeSwitcher } from './ThemeSwitcher';
import { IconButton } from '../ui/IconButton';
import { SearchIcon, MenuIcon } from '../ui/icons';

// ── Constants ─────────────────────────────────────────────────────────────────

const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'Catalog', href: '/catalog' },
];

const DRAWER_ID = 'navigation-drawer';

// ── Component ─────────────────────────────────────────────────────────────────

export function Header() {
  const theme = useThemeStore((s) => s.theme);
  const setTheme = useThemeStore((s) => s.setTheme);
  const cartCount = useCartStore((s) => s.count);
  const lastAdded = useCartStore((s) => s.lastAdded);
  const clearLastAdded = useCartStore((s) => s.clearLastAdded);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const isGaming = theme === 'gaming';

  // Clear the lastAdded announcement after screen readers have had time to read it.
  useEffect(() => {
    if (!lastAdded) return;
    const timer = setTimeout(clearLastAdded, 3000);
    return () => clearTimeout(timer);
  }, [lastAdded, clearLastAdded]);

  function handleSearchSubmit(query: string) {
    const trimmed = query.trim();
    if (trimmed) {
      const params = new URLSearchParams({ search: trimmed });
      navigate(`/catalog?${params.toString()}`);
    }
    setSearchOpen(false);
  }

  function handleCartClick() {
    // Cart page is out of scope; click is a no-op placeholder.
  }

  return (
    <header
      role="banner"
      className={[
        'fixed top-0 left-0 right-0 z-sticky',
        'bg-bg-primary border-b border-border-default',
        'h-[var(--header-height-mobile)] lg:h-[var(--header-height-desktop)]',
      ].join(' ')}
    >
      {/* Skip link — visually hidden until focused */}
      <a
        href="#main-content"
        className={[
          'sr-only focus:not-sr-only',
          'focus:absolute focus:top-2 focus:left-2 focus:z-toast',
          'focus:px-3 focus:py-1.5 focus:rounded-sm',
          'focus:bg-bg-elevated focus:text-text-primary focus:text-body-sm',
          'focus:shadow-card',
        ].join(' ')}
      >
        Skip to main content
      </a>

      <div className="max-w-page mx-auto px-gutter h-full flex items-center justify-between gap-4">
        {/* ── Left: mobile hamburger + logo ─────────────────────────────────── */}
        <div className="flex items-center gap-3">
          {/* Mobile/tablet hamburger — hidden on desktop */}
          <IconButton
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            aria-controls={DRAWER_ID}
            icon={<MenuIcon />}
            variant="ghost"
            onClick={() => setDrawerOpen(true)}
            className="lg:hidden"
          />

          {/* Logo */}
          <Link
            to="/"
            className={[
              'inline-flex items-center gap-1.5',
              'font-display font-heading text-heading-sm text-text-primary',
              'no-underline',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:rounded-sm',
            ].join(' ')}
            aria-label="PCShop — go to home page"
          >
            {isGaming && (
              <span aria-hidden="true" className="text-action-selected">⚡</span>
            )}
            PCShop
          </Link>
        </div>

        {/* ── Center: desktop navigation ────────────────────────────────────── */}
        <div className="hidden lg:flex flex-1 items-center gap-6 mx-6">
          <Navigation items={NAV_ITEMS} currentPath={pathname} />
        </div>

        {/* ── Right: search + cart + theme ──────────────────────────────────── */}
        <div className="flex items-center gap-1">
          {/* Premium/Professional desktop: inline SearchInput */}
          {!isGaming && (
            <div className="hidden lg:block w-56">
              <SearchInput
                value={searchQuery}
                onChange={setSearchQuery}
                onSubmit={handleSearchSubmit}
                onClear={() => setSearchQuery('')}
              />
            </div>
          )}

          {/* Gaming desktop + all mobile/tablet: search icon → SearchOverlay */}
          <IconButton
            aria-label="Open search"
            icon={<SearchIcon />}
            variant="ghost"
            onClick={() => setSearchOpen(true)}
            className={isGaming ? undefined : 'lg:hidden'}
          />

          <CartBadge count={cartCount} onClick={handleCartClick} />

          {/* Desktop only: ThemeSwitcher icon variant */}
          <div className="hidden lg:block">
            <ThemeSwitcher variant="icon" />
          </div>
        </div>
      </div>

      {/* NavigationDrawer — mobile/tablet only */}
      <NavigationDrawer
        id={DRAWER_ID}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        items={NAV_ITEMS}
        currentPath={pathname}
        currentTheme={theme}
        onThemeChange={setTheme}
      />

      {/* SearchOverlay — gaming desktop + all mobile/tablet */}
      <SearchOverlay
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSubmit={handleSearchSubmit}
        initialQuery={searchQuery}
        data-theme={theme}
      />

      {/* Screen-reader cart confirmation — always in DOM so live region is registered */}
      <span className="sr-only" aria-live="polite" aria-atomic="true">
        {lastAdded ? `${lastAdded} added to cart` : ''}
      </span>
    </header>
  );
}