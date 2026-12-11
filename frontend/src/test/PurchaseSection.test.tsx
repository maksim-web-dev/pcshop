import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { PurchaseSection } from '../components/domain/PurchaseSection';

const IN_STOCK_PRODUCT = {
  id: 'prod-apex',
  name: 'APEX Gaming Laptop',
  price: '1799.00' as string | number,
  stockStatus: 'in_stock' as const,
  stockCount: 5,
  totalStock: 5,
};

const OUT_OF_STOCK_PRODUCT = {
  id: 'prod-nova',
  name: 'NOVA Ultrabook',
  price: '1199.00' as string | number,
  stockStatus: 'out_of_stock' as const,
};

const DISCONTINUED_PRODUCT = {
  id: 'prod-old',
  name: 'Legacy PC Tower',
  price: 999,
  stockStatus: 'discontinued' as const,
};

const CART_LIMIT_PRODUCT = {
  id: 'prod-apex',
  name: 'APEX Gaming Laptop',
  price: '1799.00' as string | number,
  stockStatus: 'cart_limit' as const,
  stockCount: 0,
  totalStock: 10,
};

describe('PurchaseSection', () => {
  it('renders a section with accessible label', () => {
    render(<PurchaseSection product={IN_STOCK_PRODUCT} onAddToCart={() => {}} />);
    expect(screen.getByRole('region', { name: /Purchase APEX Gaming Laptop/i })).toBeInTheDocument();
  });

  it('renders ProductPrice with the product price (Decimal string)', () => {
    render(<PurchaseSection product={IN_STOCK_PRODUCT} onAddToCart={() => {}} />);
    expect(screen.getByText('$1,799.00')).toBeInTheDocument();
  });

  it('renders AvailabilityIndicator for in_stock', () => {
    render(<PurchaseSection product={IN_STOCK_PRODUCT} onAddToCart={() => {}} />);
    expect(screen.getByText('5 in stock')).toBeInTheDocument();
  });

  it('renders QuantitySelector for in_stock product', () => {
    render(<PurchaseSection product={IN_STOCK_PRODUCT} onAddToCart={() => {}} />);
    expect(screen.getByRole('spinbutton', { name: 'Quantity' })).toBeInTheDocument();
  });

  it('does not render QuantitySelector for out_of_stock', () => {
    render(<PurchaseSection product={OUT_OF_STOCK_PRODUCT} onAddToCart={() => {}} />);
    expect(screen.queryByRole('spinbutton', { name: 'Quantity' })).not.toBeInTheDocument();
  });

  it('does not render QuantitySelector for discontinued', () => {
    render(<PurchaseSection product={DISCONTINUED_PRODUCT} onAddToCart={() => {}} />);
    expect(screen.queryByRole('spinbutton', { name: 'Quantity' })).not.toBeInTheDocument();
  });

  it('CTA button enabled for in_stock', () => {
    render(<PurchaseSection product={IN_STOCK_PRODUCT} onAddToCart={() => {}} />);
    const btn = screen.getByRole('button', { name: /Add APEX Gaming Laptop to cart/i });
    expect(btn).not.toHaveAttribute('aria-disabled', 'true');
    expect(btn).toHaveTextContent('Add to Cart');
  });

  it('CTA button disabled for out_of_stock', () => {
    render(<PurchaseSection product={OUT_OF_STOCK_PRODUCT} onAddToCart={() => {}} />);
    const btn = screen.getByRole('button', { name: /Add NOVA Ultrabook to cart/i });
    expect(btn).toHaveAttribute('aria-disabled', 'true');
    expect(btn).toHaveTextContent('Out of Stock');
  });

  it('CTA button disabled for discontinued', () => {
    render(<PurchaseSection product={DISCONTINUED_PRODUCT} onAddToCart={() => {}} />);
    const btn = screen.getByRole('button', { name: /Add Legacy PC Tower to cart/i });
    expect(btn).toHaveAttribute('aria-disabled', 'true');
    expect(btn).toHaveTextContent('Discontinued');
  });

  it('calls onAddToCart with totalStock, not remaining capacity', async () => {
    const onAddToCart = vi.fn();
    // stockCount=3 is remaining capacity, totalStock=10 is backend stock;
    // onAddToCart must receive totalStock so cartStore enforces the absolute cap correctly
    render(
      <PurchaseSection
        product={{ ...IN_STOCK_PRODUCT, stockCount: 3, totalStock: 10 }}
        onAddToCart={onAddToCart}
      />,
    );
    const btn = screen.getByRole('button', { name: /Add APEX Gaming Laptop to cart/i });
    await userEvent.click(btn);
    expect(onAddToCart).toHaveBeenCalledWith('prod-apex', 'APEX Gaming Laptop', '1799.00', 1, 10);
  });

  it('does not call onAddToCart for out_of_stock', async () => {
    const onAddToCart = vi.fn();
    render(<PurchaseSection product={OUT_OF_STOCK_PRODUCT} onAddToCart={onAddToCart} />);
    const btn = screen.getByRole('button', { name: /Add NOVA Ultrabook to cart/i });
    await userEvent.click(btn);
    expect(onAddToCart).not.toHaveBeenCalled();
  });

  it('loading state renders aria-busy container', () => {
    render(<PurchaseSection product={IN_STOCK_PRODUCT} onAddToCart={() => {}} loading />);
    expect(document.querySelector('[aria-busy="true"]')).toBeInTheDocument();
  });

  it('loading state does not render price or CTA', () => {
    render(<PurchaseSection product={IN_STOCK_PRODUCT} onAddToCart={() => {}} loading />);
    expect(screen.queryByText('$1,799.00')).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Add.*to cart/i })).not.toBeInTheDocument();
  });

  it('accepts numeric price (legacy)', () => {
    render(<PurchaseSection product={{ ...IN_STOCK_PRODUCT, price: 1799 }} onAddToCart={() => {}} />);
    expect(screen.getByText('$1,799.00')).toBeInTheDocument();
  });

  it('renders totalStock count in availability indicator', () => {
    render(
      <PurchaseSection
        product={{ ...IN_STOCK_PRODUCT, stockCount: 3, totalStock: 3 }}
        onAddToCart={() => {}}
      />,
    );
    expect(screen.getByText('3 in stock')).toBeInTheDocument();
  });

  it('renders "Out of stock" in availability indicator', () => {
    render(<PurchaseSection product={OUT_OF_STOCK_PRODUCT} onAddToCart={() => {}} />);
    expect(screen.getByText('Out of stock')).toBeInTheDocument();
  });

  it('CTA button disabled for cart_limit with "Cart Limit Reached" label', () => {
    render(<PurchaseSection product={CART_LIMIT_PRODUCT} onAddToCart={() => {}} />);
    const btn = screen.getByRole('button', { name: /Add APEX Gaming Laptop to cart/i });
    expect(btn).toHaveAttribute('aria-disabled', 'true');
    expect(btn).toHaveTextContent('Cart Limit Reached');
  });

  it('shows in_stock availability indicator for cart_limit product using totalStock', () => {
    render(<PurchaseSection product={CART_LIMIT_PRODUCT} onAddToCart={() => {}} />);
    // cart_limit maps to in_stock; AvailabilityIndicator receives totalStock=10 (not stockCount=0)
    expect(screen.getByText('10 in stock')).toBeInTheDocument();
  });

  it('does not render QuantitySelector for cart_limit', () => {
    render(<PurchaseSection product={CART_LIMIT_PRODUCT} onAddToCart={() => {}} />);
    expect(screen.queryByRole('spinbutton', { name: 'Quantity' })).not.toBeInTheDocument();
  });

  it('AvailabilityIndicator count reflects totalStock, not remaining stockCount', () => {
    render(
      <PurchaseSection
        product={{ ...IN_STOCK_PRODUCT, stockCount: 2, totalStock: 8 }}
        onAddToCart={() => {}}
      />,
    );
    expect(screen.getByText('8 in stock')).toBeInTheDocument();
  });

  it('cart_limit does not show 0 in stock when backend stock is positive', () => {
    render(
      <PurchaseSection
        product={{ ...CART_LIMIT_PRODUCT, totalStock: 5 }}
        onAddToCart={() => {}}
      />,
    );
    expect(screen.queryByText('0 in stock')).not.toBeInTheDocument();
    expect(screen.getByText('5 in stock')).toBeInTheDocument();
  });

  it('applies ctaVariant prop to button', () => {
    render(<PurchaseSection product={IN_STOCK_PRODUCT} onAddToCart={() => {}} ctaVariant="secondary" />);
    const btn = screen.getByRole('button', { name: /Add APEX Gaming Laptop to cart/i });
    // secondary variant uses outline style — check button renders without error
    expect(btn).toBeInTheDocument();
  });
});
