import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { AvailabilityIndicator } from '../components/domain/AvailabilityIndicator';

describe('AvailabilityIndicator — in_stock', () => {
  it('renders "In stock" without count', () => {
    render(<AvailabilityIndicator status="in_stock" />);
    expect(screen.getByText('In stock')).toBeInTheDocument();
  });

  it('renders count when provided ("10 in stock")', () => {
    render(<AvailabilityIndicator status="in_stock" count={10} />);
    expect(screen.getByText('10 in stock')).toBeInTheDocument();
  });

  it('renders colored dot (aria-hidden)', () => {
    const { container } = render(<AvailabilityIndicator status="in_stock" />);
    const dot = container.querySelector('[aria-hidden="true"]');
    expect(dot).toBeInTheDocument();
    expect(dot).toHaveClass('bg-status-instock-dot');
  });

  it('applies text-availability-instock-text to label', () => {
    render(<AvailabilityIndicator status="in_stock" />);
    const label = screen.getByText('In stock');
    expect(label).toHaveClass('text-availability-instock-text');
  });
});

describe('AvailabilityIndicator — out_of_stock', () => {
  it('renders "Out of stock"', () => {
    render(<AvailabilityIndicator status="out_of_stock" />);
    expect(screen.getByText('Out of stock')).toBeInTheDocument();
  });

  it('no dot rendered for out_of_stock', () => {
    const { container } = render(<AvailabilityIndicator status="out_of_stock" />);
    expect(container.querySelector('[aria-hidden="true"]')).not.toBeInTheDocument();
  });

  it('applies text-availability-outofstock-text to label', () => {
    render(<AvailabilityIndicator status="out_of_stock" />);
    expect(screen.getByText('Out of stock')).toHaveClass('text-availability-outofstock-text');
  });
});

describe('AvailabilityIndicator — discontinued', () => {
  it('renders "Discontinued"', () => {
    render(<AvailabilityIndicator status="discontinued" />);
    expect(screen.getByText('Discontinued')).toBeInTheDocument();
  });

  it('no dot rendered for discontinued', () => {
    const { container } = render(<AvailabilityIndicator status="discontinued" />);
    expect(container.querySelector('[aria-hidden="true"]')).not.toBeInTheDocument();
  });

  it('applies text-text-muted to discontinued label', () => {
    render(<AvailabilityIndicator status="discontinued" />);
    expect(screen.getByText('Discontinued')).toHaveClass('text-text-muted');
  });
});

describe('AvailabilityIndicator — sizes', () => {
  it('sm size applies text-body-sm class', () => {
    const { container } = render(<AvailabilityIndicator status="in_stock" size="sm" />);
    expect(container.firstChild).toHaveClass('text-body-sm');
  });

  it('md size applies text-body-base class (default)', () => {
    const { container } = render(<AvailabilityIndicator status="in_stock" />);
    expect(container.firstChild).toHaveClass('text-body-base');
  });
});