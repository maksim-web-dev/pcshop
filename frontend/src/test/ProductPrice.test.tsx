import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ProductPrice } from '../components/domain/ProductPrice';

describe('ProductPrice — rendering', () => {
  it('renders formatted USD price at md size (default)', () => {
    render(<ProductPrice price={1799.99} />);
    expect(screen.getByText('$1,799.99')).toBeInTheDocument();
  });

  it('renders "Unavailable" when unavailable=true', () => {
    render(<ProductPrice price={1799.99} unavailable />);
    expect(screen.getByText('Unavailable')).toBeInTheDocument();
  });

  it('does not render price text when unavailable', () => {
    render(<ProductPrice price={1799.99} unavailable />);
    expect(screen.queryByText('$1,799.99')).not.toBeInTheDocument();
  });
});

describe('ProductPrice — sizes', () => {
  it('sm size applies text-body-base class', () => {
    const { container } = render(<ProductPrice price={99} size="sm" />);
    expect(container.firstChild).toHaveClass('text-body-base');
  });

  it('md size applies text-price class (default)', () => {
    const { container } = render(<ProductPrice price={99} />);
    expect(container.firstChild).toHaveClass('text-price');
  });

  it('lg size applies text-heading-md class', () => {
    const { container } = render(<ProductPrice price={99} size="lg" />);
    expect(container.firstChild).toHaveClass('text-heading-md');
  });
});

describe('ProductPrice — tokens', () => {
  it('available price uses text-text-primary token', () => {
    const { container } = render(<ProductPrice price={99} />);
    expect(container.firstChild).toHaveClass('text-text-primary');
  });

  it('unavailable uses text-text-muted token', () => {
    const { container } = render(<ProductPrice price={99} unavailable />);
    expect(container.firstChild).toHaveClass('text-text-muted');
  });
});