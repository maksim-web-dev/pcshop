import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Navigation } from '../components/app-shell/Navigation';

const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'Catalog', href: '/catalog' },
];

function renderNav(items = NAV_ITEMS, currentPath = '/') {
  return render(
    <MemoryRouter initialEntries={[currentPath]}>
      <Navigation items={items} currentPath={currentPath} />
    </MemoryRouter>,
  );
}

// ── Structure ─────────────────────────────────────────────────────────────────

describe('Navigation — structure', () => {
  it('renders a nav landmark with aria-label="Main navigation"', () => {
    renderNav();
    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeInTheDocument();
  });

  it('renders items as a list', () => {
    renderNav();
    expect(screen.getByRole('list')).toBeInTheDocument();
  });

  it('renders each item as a link', () => {
    renderNav();
    expect(screen.getAllByRole('link')).toHaveLength(2);
  });

  it('renders link labels', () => {
    renderNav();
    expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Catalog' })).toBeInTheDocument();
  });

  it('link href attributes match item href', () => {
    renderNav();
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: 'Catalog' })).toHaveAttribute('href', '/catalog');
  });

  it('renders empty list when items is empty', () => {
    renderNav([]);
    expect(screen.getByRole('list')).toBeInTheDocument();
    expect(screen.queryAllByRole('link')).toHaveLength(0);
  });
});

// ── Active state (aria-current) ───────────────────────────────────────────────

describe('Navigation — active state', () => {
  it('Home has aria-current="page" when currentPath="/"', () => {
    renderNav(NAV_ITEMS, '/');
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page');
  });

  it('Catalog does not have aria-current when currentPath="/"', () => {
    renderNav(NAV_ITEMS, '/');
    expect(screen.getByRole('link', { name: 'Catalog' })).not.toHaveAttribute('aria-current');
  });

  it('Catalog has aria-current="page" when currentPath="/catalog"', () => {
    renderNav(NAV_ITEMS, '/catalog');
    expect(screen.getByRole('link', { name: 'Catalog' })).toHaveAttribute('aria-current', 'page');
  });

  it('Home does not have aria-current when currentPath="/catalog"', () => {
    renderNav(NAV_ITEMS, '/catalog');
    expect(screen.getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current');
  });

  it('Catalog active on nested path "/catalog?category=gpu"', () => {
    renderNav(NAV_ITEMS, '/catalog?category=gpu');
    expect(screen.getByRole('link', { name: 'Catalog' })).toHaveAttribute('aria-current', 'page');
  });

  it('Home not active on "/catalog" (exact-only for root path)', () => {
    renderNav(NAV_ITEMS, '/catalog');
    expect(screen.getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current');
  });

  it('no item has aria-current on "/product/123"', () => {
    renderNav(NAV_ITEMS, '/product/123');
    screen.getAllByRole('link').forEach((link) => {
      expect(link).not.toHaveAttribute('aria-current');
    });
  });
});

// ── Multiple items ────────────────────────────────────────────────────────────

describe('Navigation — multiple items', () => {
  it('only the matching item gets aria-current', () => {
    const items = [
      { label: 'Home', href: '/' },
      { label: 'Catalog', href: '/catalog' },
      { label: 'About', href: '/about' },
    ];
    renderNav(items, '/about');
    const withCurrent = screen
      .getAllByRole('link')
      .filter((el) => el.getAttribute('aria-current') === 'page');
    expect(withCurrent).toHaveLength(1);
    expect(withCurrent[0]).toHaveTextContent('About');
  });
});