import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SearchInput } from '../components/app-shell/SearchInput';

describe('SearchInput', () => {
  const defaultProps = {
    value: '',
    onChange: vi.fn(),
    onSubmit: vi.fn(),
  };

  it('renders a search form with role="search"', () => {
    render(<SearchInput {...defaultProps} />);
    expect(screen.getByRole('search')).toBeInTheDocument();
  });

  it('renders input with aria-label="Search products"', () => {
    render(<SearchInput {...defaultProps} />);
    expect(screen.getByRole('searchbox', { name: 'Search products' })).toBeInTheDocument();
  });

  it('renders search submit button with aria-label="Search"', () => {
    render(<SearchInput {...defaultProps} />);
    expect(screen.getByRole('button', { name: 'Search' })).toBeInTheDocument();
  });

  it('calls onChange when user types', async () => {
    const onChange = vi.fn();
    render(<SearchInput {...defaultProps} onChange={onChange} />);
    await userEvent.type(screen.getByRole('searchbox'), 'gpu');
    expect(onChange).toHaveBeenCalled();
  });

  it('calls onSubmit with trimmed value on form submit', () => {
    const onSubmit = vi.fn();
    render(<SearchInput {...defaultProps} value="  rtx  " onSubmit={onSubmit} />);
    fireEvent.submit(screen.getByRole('search'));
    expect(onSubmit).toHaveBeenCalledWith('rtx');
  });

  it('shows clear button when value is non-empty and onClear is provided', () => {
    render(<SearchInput {...defaultProps} value="gpu" onClear={vi.fn()} />);
    expect(screen.getByRole('button', { name: 'Clear search' })).toBeInTheDocument();
  });

  it('calls onClear when clear button is clicked', async () => {
    const onClear = vi.fn();
    render(<SearchInput {...defaultProps} value="gpu" onClear={onClear} />);
    await userEvent.click(screen.getByRole('button', { name: 'Clear search' }));
    expect(onClear).toHaveBeenCalledOnce();
  });

  it('does not show clear button when value is empty', () => {
    render(<SearchInput {...defaultProps} value="" onClear={vi.fn()} />);
    expect(screen.queryByRole('button', { name: 'Clear search' })).not.toBeInTheDocument();
  });

  it('does not show clear button when onClear is not provided', () => {
    render(<SearchInput {...defaultProps} value="gpu" />);
    expect(screen.queryByRole('button', { name: 'Clear search' })).not.toBeInTheDocument();
  });

  it('renders spinner and disables input when isLoading is true', () => {
    const { container } = render(<SearchInput {...defaultProps} isLoading={true} />);
    expect(screen.getByRole('searchbox')).toBeDisabled();
    expect(container.querySelector('[style*="pcshop-spin"]')).toBeInTheDocument();
  });

  it('disables search button when isLoading is true', () => {
    render(<SearchInput {...defaultProps} isLoading={true} />);
    expect(screen.getByRole('button', { name: 'Search' })).toBeDisabled();
  });

  it('renders with custom placeholder', () => {
    render(<SearchInput {...defaultProps} placeholder="Find anything…" />);
    expect(screen.getByPlaceholderText('Find anything…')).toBeInTheDocument();
  });

  it('does not call onSubmit when isLoading is true', () => {
    const onSubmit = vi.fn();
    render(<SearchInput {...defaultProps} value="gpu" onSubmit={onSubmit} isLoading={true} />);
    fireEvent.submit(screen.getByRole('search'));
    expect(onSubmit).not.toHaveBeenCalled();
  });
});

// ── 44px touch target regression ─────────────────────────────────────────────

describe('SearchInput — 44px touch targets', () => {
  const baseProps = { value: '', onChange: vi.fn(), onSubmit: vi.fn() };

  it('search input has h-11 class (44px height)', () => {
    const { container } = render(<SearchInput {...baseProps} />);
    const input = container.querySelector('input[type="search"]');
    expect(input?.className).toMatch(/\bh-11\b/);
  });

  it('search submit button has w-11 class (44px width)', () => {
    const { container } = render(<SearchInput {...baseProps} />);
    const submitBtn = container.querySelector('button[type="submit"]');
    expect(submitBtn?.className).toMatch(/\bw-11\b/);
  });

  it('right action span has w-11 class (44px width)', () => {
    const { container } = render(<SearchInput {...baseProps} value="gpu" onClear={vi.fn()} />);
    const rightSpan = container.querySelector('span.absolute.right-0');
    expect(rightSpan?.className).toMatch(/\bw-11\b/);
  });

  it('clear button fills right action area (w-full h-full)', () => {
    const { container } = render(<SearchInput {...baseProps} value="gpu" onClear={vi.fn()} />);
    const clearBtn = container.querySelector('button[aria-label="Clear search"]');
    expect(clearBtn?.className).toMatch(/\bw-full\b/);
    expect(clearBtn?.className).toMatch(/\bh-full\b/);
  });
});