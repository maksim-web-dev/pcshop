import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ProductCard, type ProductCardData } from '../components/domain/ProductCard';

vi.mock('../store/themeStore', () => ({
  useThemeStore: vi.fn((selector: (s: { theme: 'professional'; setTheme: () => void }) => unknown) =>
    selector({ theme: 'professional', setTheme: vi.fn() }),
  ),
}));

const product: ProductCardData = {
  id: 'prod-1',
  name: 'GeForce RTX 4080',
  slug: 'geforce-rtx-4080',
  price: 1199.99,
  imageUrl: 'https://example.com/rtx4080.jpg',
  imageAlt: 'RTX 4080 graphics card',
  categoryName: 'Graphics Cards',
  stockStatus: 'in_stock',
  stockCount: 5,
};

function renderCard(overrides: {
  product?: ProductCardData;
  variant?: 'default' | 'compact';
  onAddToCart?: (id: string) => void;
  ctaVariant?: 'primary' | 'secondary';
} = {}) {
  return render(
    <MemoryRouter>
      <ProductCard
        loading={false}
        product={overrides.product ?? product}
        variant={overrides.variant}
        onAddToCart={overrides.onAddToCart}
        ctaVariant={overrides.ctaVariant}
      />
    </MemoryRouter>,
  );
}

// ── Loading skeleton ──────────────────────────────────────────────────────────

describe('ProductCard — loading skeleton', () => {
  it('renders article with aria-busy="true" when loading', () => {
    render(<MemoryRouter><ProductCard loading={true} /></MemoryRouter>);
    expect(screen.getByRole('article')).toHaveAttribute('aria-busy', 'true');
  });

  it('loading card has aria-label "Loading product"', () => {
    render(<MemoryRouter><ProductCard loading={true} /></MemoryRouter>);
    expect(screen.getByRole('article', { name: 'Loading product' })).toBeInTheDocument();
  });

  it('loading card renders skeleton elements (aria-hidden)', () => {
    const { container } = render(<MemoryRouter><ProductCard loading={true} /></MemoryRouter>);
    const skeletons = container.querySelectorAll('[aria-hidden="true"]');
    expect(skeletons.length).toBeGreaterThan(0);
  });

  it('loading card renders no product content', () => {
    render(<MemoryRouter><ProductCard loading={true} /></MemoryRouter>);
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});

// ── Structure ─────────────────────────────────────────────────────────────────

describe('ProductCard — structure', () => {
  it('renders an article landmark', () => {
    renderCard();
    expect(screen.getByRole('article')).toBeInTheDocument();
  });

  it('article has accessible name from product name', () => {
    renderCard();
    expect(screen.getByRole('article', { name: 'GeForce RTX 4080' })).toBeInTheDocument();
  });

  it('renders product name as a heading', () => {
    renderCard();
    expect(screen.getByRole('heading', { name: 'GeForce RTX 4080' })).toBeInTheDocument();
  });

  it('renders category name', () => {
    renderCard();
    expect(screen.getByText('Graphics Cards')).toBeInTheDocument();
  });

  it('renders product image with correct alt text', () => {
    renderCard();
    const img = screen.getByRole('img', { name: 'RTX 4080 graphics card' });
    expect(img).toBeInTheDocument();
  });

  it('uses product name as image alt when imageAlt is absent', () => {
    renderCard({ product: { ...product, imageAlt: undefined } });
    expect(screen.getByRole('img', { name: 'GeForce RTX 4080' })).toBeInTheDocument();
  });
});

// ── Navigation link ───────────────────────────────────────────────────────────

describe('ProductCard — navigation', () => {
  it('product name is a link', () => {
    renderCard();
    expect(screen.getByRole('link', { name: 'GeForce RTX 4080' })).toBeInTheDocument();
  });

  it('link href points to /product/{id}', () => {
    renderCard();
    expect(screen.getByRole('link', { name: 'GeForce RTX 4080' })).toHaveAttribute(
      'href',
      '/product/prod-1',
    );
  });
});

// ── Price and availability ────────────────────────────────────────────────────

describe('ProductCard — price and availability', () => {
  it('renders formatted price', () => {
    renderCard();
    expect(screen.getByText('$1,199.99')).toBeInTheDocument();
  });

  it('renders in-stock availability with count', () => {
    renderCard();
    expect(screen.getByText('5 in stock')).toBeInTheDocument();
  });

  it('renders out-of-stock availability', () => {
    renderCard({ product: { ...product, stockStatus: 'out_of_stock', stockCount: undefined } });
    expect(screen.getByText('Out of stock')).toBeInTheDocument();
  });
});

// ── CTA button ────────────────────────────────────────────────────────────────

describe('ProductCard — CTA button', () => {
  it('CTA button has correct aria-label', () => {
    renderCard();
    expect(
      screen.getByRole('button', { name: 'Add GeForce RTX 4080 to cart' }),
    ).toBeInTheDocument();
  });

  it('CTA is enabled when in_stock', () => {
    renderCard();
    const btn = screen.getByRole('button', { name: /Add GeForce RTX 4080 to cart/ });
    expect(btn).not.toHaveAttribute('aria-disabled', 'true');
  });

  it('CTA is disabled when out_of_stock', () => {
    renderCard({ product: { ...product, stockStatus: 'out_of_stock' } });
    const btn = screen.getByRole('button', { name: /Add.*to cart/ });
    expect(btn).toHaveAttribute('aria-disabled', 'true');
  });

  it('CTA is disabled when discontinued', () => {
    renderCard({ product: { ...product, stockStatus: 'discontinued' } });
    const btn = screen.getByRole('button', { name: /Add.*to cart/ });
    expect(btn).toHaveAttribute('aria-disabled', 'true');
  });

  it('calls onAddToCart with product id when clicked', () => {
    const onAddToCart = vi.fn();
    renderCard({ onAddToCart });
    fireEvent.click(screen.getByRole('button', { name: /Add.*to cart/ }));
    expect(onAddToCart).toHaveBeenCalledWith('prod-1');
  });

  it('does not call onAddToCart when disabled (out_of_stock)', () => {
    const onAddToCart = vi.fn();
    renderCard({ product: { ...product, stockStatus: 'out_of_stock' }, onAddToCart });
    fireEvent.click(screen.getByRole('button', { name: /Add.*to cart/ }));
    expect(onAddToCart).not.toHaveBeenCalled();
  });
});

// ── Image fallback ────────────────────────────────────────────────────────────

describe('ProductCard — image fallback', () => {
  it('renders placeholder when imageUrl is absent', () => {
    renderCard({ product: { ...product, imageUrl: undefined } });
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('renders placeholder when image fails to load', () => {
    renderCard();
    const img = screen.getByRole('img');
    fireEvent.error(img);
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('resets error state when imageUrl prop changes', () => {
    const { rerender } = renderCard();
    // Trigger error on first imageUrl
    fireEvent.error(screen.getByRole('img'));
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    // Change imageUrl — error should clear and new image renders
    rerender(
      <MemoryRouter>
        <ProductCard product={{ ...product, imageUrl: 'https://example.com/new.jpg' }} />
      </MemoryRouter>,
    );
    expect(screen.getByRole('img')).toBeInTheDocument();
  });

  it('accepts string price (backend Decimal)', () => {
    renderCard({ product: { ...product, price: '1799.99' } });
    expect(screen.getByText('$1,799.99')).toBeInTheDocument();
  });
});

// ── ctaVariant ────────────────────────────────────────────────────────────────

describe('ProductCard — ctaVariant', () => {
  it('uses primary variant by default', () => {
    renderCard();
    const btn = screen.getByRole('button', { name: /Add.*to cart/ });
    expect(btn.className).toMatch(/btn-primary/);
  });

  it('renders secondary CTA when ctaVariant="secondary"', () => {
    renderCard({ ctaVariant: 'secondary' });
    const btn = screen.getByRole('button', { name: /Add.*to cart/ });
    expect(btn.className).not.toMatch(/btn-primary/);
  });
});

// ── SpecBadge integration ─────────────────────────────────────────────────────

describe('ProductCard — SpecBadge', () => {
  it('renders no spec badges when parameters is absent', () => {
    renderCard();
    // professional theme shows GPU/RAM/CPU — none when no parameters
    expect(screen.queryByText(/GPU:|RAM:|CPU:/)).not.toBeInTheDocument();
  });

  it('renders no spec badges when parameters is empty', () => {
    renderCard({ product: { ...product, parameters: [] } });
    expect(screen.queryByText(/GPU:|RAM:|CPU:/)).not.toBeInTheDocument();
  });

  it('renders GPU badge for professional theme when gpu parameter present', () => {
    renderCard({
      product: {
        ...product,
        parameters: [{ key: 'gpu', name: 'GPU', unit: null, value: 'RTX 4080' }],
      },
    });
    expect(screen.getByText('GPU: RTX 4080')).toBeInTheDocument();
  });

  it('renders RAM badge with unit for professional theme', () => {
    renderCard({
      product: {
        ...product,
        parameters: [{ key: 'ram', name: 'RAM', unit: 'GB', value: '32' }],
      },
    });
    expect(screen.getByText('RAM: 32 GB')).toBeInTheDocument();
  });

  it('renders GPU, RAM, CPU badges for professional theme', () => {
    renderCard({
      product: {
        ...product,
        parameters: [
          { key: 'gpu', name: 'GPU', unit: null, value: 'RTX 4090' },
          { key: 'ram', name: 'RAM', unit: 'GB', value: '64' },
          { key: 'cpu', name: 'CPU', unit: null, value: 'i9-13900K' },
        ],
      },
    });
    expect(screen.getByText('GPU: RTX 4090')).toBeInTheDocument();
    expect(screen.getByText('RAM: 64 GB')).toBeInTheDocument();
    expect(screen.getByText('CPU: i9-13900K')).toBeInTheDocument();
  });

  it('ignores non-matching parameter keys', () => {
    renderCard({
      product: {
        ...product,
        parameters: [{ key: 'refresh', name: 'Refresh Rate', unit: 'Hz', value: '144' }],
      },
    });
    expect(screen.queryByText(/Refresh Rate/)).not.toBeInTheDocument();
  });
});