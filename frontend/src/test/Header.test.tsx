import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Header } from '../components/app-shell/Header';
import { useThemeStore } from '../store/themeStore';
import { useCartStore } from '../store/cartStore';

// ── Setup ─────────────────────────────────────────────────────────────────────

beforeEach(() => {
  useThemeStore.setState({ theme: 'professional' });
  useCartStore.setState({ items: [], count: 0, lastAdded: null });
  window.matchMedia = vi.fn().mockReturnValue({
    matches: false,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  });
});

function renderHeader(path = '/') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Header />
    </MemoryRouter>,
  );
}

// ── Landmark ──────────────────────────────────────────────────────────────────

describe('Header — landmark', () => {
  it('renders header element with role="banner"', () => {
    renderHeader();
    expect(screen.getByRole('banner')).toBeInTheDocument();
  });

  it('has skip link "Skip to main content"', () => {
    renderHeader();
    expect(screen.getByText('Skip to main content')).toBeInTheDocument();
  });

  it('skip link points to #main-content', () => {
    renderHeader();
    expect(screen.getByText('Skip to main content')).toHaveAttribute('href', '#main-content');
  });
});

// ── Logo ──────────────────────────────────────────────────────────────────────

describe('Header — logo', () => {
  it('renders PCShop brand name', () => {
    renderHeader();
    expect(screen.getByText('PCShop')).toBeInTheDocument();
  });

  it('logo link has accessible label', () => {
    renderHeader();
    expect(
      screen.getByRole('link', { name: /PCShop.*go to home page/i }),
    ).toBeInTheDocument();
  });

  it('gaming theme: renders ⚡ icon', () => {
    useThemeStore.setState({ theme: 'gaming' });
    renderHeader();
    expect(screen.getByText('⚡')).toBeInTheDocument();
  });

  it('professional theme: no ⚡ icon', () => {
    renderHeader();
    expect(screen.queryByText('⚡')).not.toBeInTheDocument();
  });

  it('premium theme: no ⚡ icon', () => {
    useThemeStore.setState({ theme: 'premium' });
    renderHeader();
    expect(screen.queryByText('⚡')).not.toBeInTheDocument();
  });
});

// ── Mobile navigation ─────────────────────────────────────────────────────────

describe('Header — mobile navigation', () => {
  it('renders hamburger button', () => {
    renderHeader();
    expect(
      screen.getByRole('button', { name: 'Open navigation menu' }),
    ).toBeInTheDocument();
  });

  it('hamburger has aria-controls="navigation-drawer"', () => {
    renderHeader();
    expect(
      screen.getByRole('button', { name: 'Open navigation menu' }),
    ).toHaveAttribute('aria-controls', 'navigation-drawer');
  });

  it('hamburger aria-expanded is false initially', () => {
    renderHeader();
    expect(
      screen.getByRole('button', { name: 'Open navigation menu' }),
    ).toHaveAttribute('aria-expanded', 'false');
  });

  it('clicking hamburger opens NavigationDrawer (dialog appears)', () => {
    renderHeader();
    fireEvent.click(screen.getByRole('button', { name: 'Open navigation menu' }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('hamburger aria-expanded becomes true when drawer is open', () => {
    renderHeader();
    fireEvent.click(screen.getByRole('button', { name: 'Open navigation menu' }));
    expect(
      screen.getByRole('button', { name: 'Open navigation menu' }),
    ).toHaveAttribute('aria-expanded', 'true');
  });
});

// ── Desktop navigation ────────────────────────────────────────────────────────

describe('Header — desktop navigation', () => {
  it('renders desktop navigation with Home and Catalog links', () => {
    renderHeader();
    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Catalog' })).toBeInTheDocument();
  });

  it('home path: Home link has aria-current="page"', () => {
    renderHeader('/');
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page');
  });

  it('catalog path: Catalog link has aria-current="page"', () => {
    renderHeader('/catalog');
    expect(screen.getByRole('link', { name: 'Catalog' })).toHaveAttribute('aria-current', 'page');
  });
});

// ── Search ────────────────────────────────────────────────────────────────────

describe('Header — search', () => {
  it('search button is present', () => {
    renderHeader();
    expect(screen.getByRole('button', { name: 'Open search' })).toBeInTheDocument();
  });

  it('clicking search button opens SearchOverlay', () => {
    renderHeader();
    fireEvent.click(screen.getByRole('button', { name: 'Open search' }));
    expect(screen.getByRole('dialog', { name: 'Search' })).toBeInTheDocument();
  });

  it('professional theme: SearchInput rendered', () => {
    renderHeader();
    expect(screen.getByRole('search')).toBeInTheDocument();
  });

  it('gaming theme: SearchInput not rendered', () => {
    useThemeStore.setState({ theme: 'gaming' });
    renderHeader();
    expect(screen.queryByRole('search')).not.toBeInTheDocument();
  });
});

// ── Cart ──────────────────────────────────────────────────────────────────────

describe('Header — cart', () => {
  it('renders CartBadge button', () => {
    renderHeader();
    expect(screen.getByRole('button', { name: /cart/i })).toBeInTheDocument();
  });

  it('shows cart count badge when count > 0', () => {
    useCartStore.setState({ count: 3 });
    renderHeader();
    expect(screen.getByText('3')).toBeInTheDocument();
  });
});

// ── ThemeSwitcher ─────────────────────────────────────────────────────────────

describe('Header — ThemeSwitcher', () => {
  it('renders ThemeSwitcher trigger button (icon variant)', () => {
    renderHeader();
    // Icon variant renders a trigger button with aria-haspopup="listbox"
    expect(
      screen.getByRole('button', { name: /Theme:/i }),
    ).toBeInTheDocument();
  });

  it('ThemeSwitcher trigger has aria-haspopup="listbox"', () => {
    renderHeader();
    expect(
      screen.getByRole('button', { name: /Theme:/i }),
    ).toHaveAttribute('aria-haspopup', 'listbox');
  });
});