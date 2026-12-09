import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { EmptyState } from '../components/domain/EmptyState';

// ── Default rendering ─────────────────────────────────────────────────────────

describe('EmptyState — default', () => {
  it('renders default title "No products found"', () => {
    render(<EmptyState />);
    expect(screen.getByRole('heading', { name: 'No products found' })).toBeInTheDocument();
  });

  it('container has aria-live="polite"', () => {
    const { container } = render(<EmptyState />);
    const live = container.querySelector('[aria-live="polite"]');
    expect(live).toBeInTheDocument();
  });

  it('renders no message by default', () => {
    const { container } = render(<EmptyState />);
    const p = container.querySelector('p');
    expect(p).toBeNull();
  });

  it('renders no action button by default', () => {
    render(<EmptyState />);
    expect(screen.queryByRole('button')).toBeNull();
  });
});

// ── Custom title ──────────────────────────────────────────────────────────────

describe('EmptyState — custom title', () => {
  it('renders custom title', () => {
    render(<EmptyState title="No categories available" />);
    expect(screen.getByRole('heading', { name: 'No categories available' })).toBeInTheDocument();
  });
});

// ── Message ───────────────────────────────────────────────────────────────────

describe('EmptyState — message', () => {
  it('renders message when provided', () => {
    render(<EmptyState message="Try adjusting your filters." />);
    expect(screen.getByText('Try adjusting your filters.')).toBeInTheDocument();
  });

  it('does not render message element when not provided', () => {
    const { container } = render(<EmptyState />);
    expect(container.querySelector('p')).toBeNull();
  });
});

// ── Action ────────────────────────────────────────────────────────────────────

describe('EmptyState — action', () => {
  it('renders action button with correct label', () => {
    render(<EmptyState action={{ label: 'Clear all filters', onClick: vi.fn() }} />);
    expect(screen.getByRole('button', { name: 'Clear all filters' })).toBeInTheDocument();
  });

  it('calls action.onClick when button is clicked', () => {
    const onClick = vi.fn();
    render(<EmptyState action={{ label: 'Clear all filters', onClick }} />);
    fireEvent.click(screen.getByRole('button', { name: 'Clear all filters' }));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('does not render button when action is not provided', () => {
    render(<EmptyState />);
    expect(screen.queryByRole('button')).toBeNull();
  });
});

// ── Icon ──────────────────────────────────────────────────────────────────────

describe('EmptyState — icon', () => {
  it('renders icon when provided', () => {
    render(<EmptyState icon={<span data-testid="test-icon" />} />);
    expect(screen.getByTestId('test-icon')).toBeInTheDocument();
  });

  it('does not render icon wrapper when icon is not provided', () => {
    const { container } = render(<EmptyState />);
    // Icon wrapper is the first div inside the aria-live container
    const live = container.querySelector('[aria-live="polite"]');
    expect(live?.querySelector('div')).toBeNull();
  });
});
