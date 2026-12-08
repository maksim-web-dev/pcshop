/**
 * Unit tests for Breadcrumbs component.
 */

import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Breadcrumbs } from '../components/app-shell/Breadcrumbs';

const threeItems = [
  { label: 'Home', href: '/' },
  { label: 'Catalog', href: '/catalog' },
  { label: 'Product Name' },
];

// ── Rendering ─────────────────────────────────────────────────────────────────

describe('Breadcrumbs — empty state', () => {
  it('renders nothing for empty items array', () => {
    const { container } = render(<Breadcrumbs items={[]} />);
    expect(container).toBeEmptyDOMElement();
  });
});

describe('Breadcrumbs — landmark', () => {
  it('renders a nav element with aria-label="Breadcrumb"', () => {
    render(<Breadcrumbs items={threeItems} />);
    expect(screen.getByRole('navigation', { name: 'Breadcrumb' })).toBeInTheDocument();
  });

  it('contains an ordered list', () => {
    render(<Breadcrumbs items={threeItems} />);
    expect(screen.getByRole('list')).toBeInTheDocument();
  });

  it('renders correct number of list items', () => {
    render(<Breadcrumbs items={threeItems} />);
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
  });
});

describe('Breadcrumbs — current page', () => {
  it('last item has aria-current="page"', () => {
    render(<Breadcrumbs items={threeItems} />);
    const current = screen.getByText('Product Name');
    expect(current).toHaveAttribute('aria-current', 'page');
  });

  it('last item without href renders without an anchor', () => {
    render(<Breadcrumbs items={threeItems} />);
    expect(screen.queryByRole('link', { name: 'Product Name' })).not.toBeInTheDocument();
  });

  it('single item renders as current page with aria-current="page"', () => {
    render(<Breadcrumbs items={[{ label: 'Home' }]} />);
    expect(screen.getByText('Home')).toHaveAttribute('aria-current', 'page');
  });

  it('single item with no href has no anchor', () => {
    render(<Breadcrumbs items={[{ label: 'Home' }]} />);
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });
});

describe('Breadcrumbs — linked items', () => {
  it('intermediate items render as anchors with correct href', () => {
    render(<Breadcrumbs items={threeItems} />);
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: 'Catalog' })).toHaveAttribute('href', '/catalog');
  });

  it('linked items do not have aria-current="page"', () => {
    render(<Breadcrumbs items={threeItems} />);
    const homeLink = screen.getByRole('link', { name: 'Home' });
    expect(homeLink).not.toHaveAttribute('aria-current');
  });
});

describe('Breadcrumbs — separators', () => {
  it('separators are aria-hidden', () => {
    render(<Breadcrumbs items={threeItems} />);
    const separators = document.querySelectorAll('[aria-hidden="true"]');
    expect(separators.length).toBe(2);
  });

  it('no separator before the first item', () => {
    render(<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Current' }]} />);
    const separators = document.querySelectorAll('[aria-hidden="true"]');
    expect(separators.length).toBe(1);
  });

  it('no separator for single-item breadcrumb', () => {
    render(<Breadcrumbs items={[{ label: 'Home' }]} />);
    const separators = document.querySelectorAll('[aria-hidden="true"]');
    expect(separators.length).toBe(0);
  });
});