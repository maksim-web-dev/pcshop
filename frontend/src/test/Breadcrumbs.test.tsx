/**
 * Unit tests for Breadcrumbs component.
 */

import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Breadcrumbs } from '../components/app-shell/Breadcrumbs';

function renderBreadcrumbs(items: Parameters<typeof Breadcrumbs>[0]['items']) {
  return render(
    <MemoryRouter>
      <Breadcrumbs items={items} />
    </MemoryRouter>,
  );
}

const threeItems = [
  { label: 'Home', href: '/' },
  { label: 'Catalog', href: '/catalog' },
  { label: 'Product Name' },
];

// ── Rendering ─────────────────────────────────────────────────────────────────

describe('Breadcrumbs — empty state', () => {
  it('renders nothing for empty items array', () => {
    const { container } = render(<MemoryRouter><Breadcrumbs items={[]} /></MemoryRouter>);
    expect(container).toBeEmptyDOMElement();
  });
});

describe('Breadcrumbs — landmark', () => {
  it('renders a nav element with aria-label="Breadcrumb"', () => {
    renderBreadcrumbs(threeItems);
    expect(screen.getByRole('navigation', { name: 'Breadcrumb' })).toBeInTheDocument();
  });

  it('contains an ordered list', () => {
    renderBreadcrumbs(threeItems);
    expect(screen.getByRole('list')).toBeInTheDocument();
  });

  it('renders correct number of list items', () => {
    renderBreadcrumbs(threeItems);
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
  });
});

describe('Breadcrumbs — current page', () => {
  it('last item has aria-current="page"', () => {
    renderBreadcrumbs(threeItems);
    const current = screen.getByText('Product Name');
    expect(current).toHaveAttribute('aria-current', 'page');
  });

  it('last item without href renders without an anchor', () => {
    renderBreadcrumbs(threeItems);
    expect(screen.queryByRole('link', { name: 'Product Name' })).not.toBeInTheDocument();
  });

  it('single item renders as current page with aria-current="page"', () => {
    renderBreadcrumbs([{ label: 'Home' }]);
    expect(screen.getByText('Home')).toHaveAttribute('aria-current', 'page');
  });

  it('single item with no href has no anchor', () => {
    renderBreadcrumbs([{ label: 'Home' }]);
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });
});

describe('Breadcrumbs — linked items', () => {
  it('intermediate items render as anchors with correct href', () => {
    renderBreadcrumbs(threeItems);
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: 'Catalog' })).toHaveAttribute('href', '/catalog');
  });

  it('linked items do not have aria-current="page"', () => {
    renderBreadcrumbs(threeItems);
    const homeLink = screen.getByRole('link', { name: 'Home' });
    expect(homeLink).not.toHaveAttribute('aria-current');
  });
});

describe('Breadcrumbs — separators', () => {
  it('separators are aria-hidden', () => {
    renderBreadcrumbs(threeItems);
    const separators = document.querySelectorAll('[aria-hidden="true"]');
    expect(separators.length).toBe(2);
  });

  it('no separator before the first item', () => {
    renderBreadcrumbs([{ label: 'Home', href: '/' }, { label: 'Current' }]);
    const separators = document.querySelectorAll('[aria-hidden="true"]');
    expect(separators.length).toBe(1);
  });

  it('no separator for single-item breadcrumb', () => {
    renderBreadcrumbs([{ label: 'Home' }]);
    const separators = document.querySelectorAll('[aria-hidden="true"]');
    expect(separators.length).toBe(0);
  });
});