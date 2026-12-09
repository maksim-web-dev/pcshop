import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SearchOverlay } from '../components/app-shell/SearchOverlay';

describe('SearchOverlay', () => {
  const defaultProps = {
    open: true,
    onClose: vi.fn(),
    onSubmit: vi.fn(),
  };

  it('renders nothing when open is false', () => {
    const { container } = render(<SearchOverlay {...defaultProps} open={false} />);
    expect(container).toBeEmptyDOMElement();
  });

  it('renders dialog when open is true', () => {
    render(<SearchOverlay {...defaultProps} />);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('dialog has aria-modal="true"', () => {
    render(<SearchOverlay {...defaultProps} />);
    expect(screen.getByRole('dialog')).toHaveAttribute('aria-modal', 'true');
  });

  it('dialog has aria-label="Search"', () => {
    render(<SearchOverlay {...defaultProps} />);
    expect(screen.getByRole('dialog', { name: 'Search' })).toBeInTheDocument();
  });

  it('inner form has role="search"', () => {
    render(<SearchOverlay {...defaultProps} />);
    expect(screen.getByRole('search')).toBeInTheDocument();
  });

  it('input has aria-label="Search products"', () => {
    render(<SearchOverlay {...defaultProps} />);
    expect(screen.getByRole('searchbox', { name: 'Search products' })).toBeInTheDocument();
  });

  it('calls onClose when Escape key is pressed', () => {
    const onClose = vi.fn();
    render(<SearchOverlay {...defaultProps} onClose={onClose} />);
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('calls onClose when backdrop is clicked', async () => {
    const onClose = vi.fn();
    render(<SearchOverlay {...defaultProps} onClose={onClose} />);
    // Portal renders into document.body — query there, not container
    const backdrop = document.body.querySelector('.fixed.inset-0');
    if (backdrop) await userEvent.click(backdrop);
    expect(onClose).toHaveBeenCalled();
  });

  it('does not call onClose when panel is clicked', async () => {
    const onClose = vi.fn();
    render(<SearchOverlay {...defaultProps} onClose={onClose} />);
    await userEvent.click(screen.getByRole('dialog'));
    expect(onClose).not.toHaveBeenCalled();
  });

  it('renders close button with aria-label="Close search"', () => {
    render(<SearchOverlay {...defaultProps} />);
    expect(screen.getByRole('button', { name: 'Close search' })).toBeInTheDocument();
  });

  it('calls onClose when close button is clicked', async () => {
    const onClose = vi.fn();
    render(<SearchOverlay {...defaultProps} onClose={onClose} />);
    await userEvent.click(screen.getByRole('button', { name: 'Close search' }));
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('initializes input with initialQuery', () => {
    render(<SearchOverlay {...defaultProps} initialQuery="RTX 4090" />);
    expect(screen.getByRole('searchbox')).toHaveValue('RTX 4090');
  });

  it('calls onSubmit and onClose when non-empty form is submitted', () => {
    const onSubmit = vi.fn();
    const onClose = vi.fn();
    render(<SearchOverlay {...defaultProps} onSubmit={onSubmit} onClose={onClose} initialQuery="gpu" />);
    fireEvent.submit(screen.getByRole('search'));
    expect(onSubmit).toHaveBeenCalledWith('gpu');
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('does not call onSubmit when query is empty', () => {
    const onSubmit = vi.fn();
    render(<SearchOverlay {...defaultProps} onSubmit={onSubmit} />);
    fireEvent.submit(screen.getByRole('search'));
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('updates query as user types', async () => {
    render(<SearchOverlay {...defaultProps} />);
    const input = screen.getByRole('searchbox');
    await userEvent.type(input, 'motherboard');
    expect(input).toHaveValue('motherboard');
  });

  it('removes keydown listener when closed', () => {
    const onClose = vi.fn();
    const { rerender } = render(<SearchOverlay {...defaultProps} onClose={onClose} open={true} />);
    rerender(<SearchOverlay {...defaultProps} onClose={onClose} open={false} />);
    act(() => { fireEvent.keyDown(document, { key: 'Escape' }); });
    expect(onClose).not.toHaveBeenCalled();
  });
});

// ── data-theme nested scope regression ───────────────────────────────────────

describe('SearchOverlay — data-theme', () => {
  const baseProps = { open: true, onClose: vi.fn(), onSubmit: vi.fn() };

  it('outer fixed div has no data-theme when prop is omitted', () => {
    render(<SearchOverlay {...baseProps} />);
    const outer = document.body.querySelector('.fixed.inset-0');
    expect(outer).not.toHaveAttribute('data-theme');
  });

  it('outer fixed div has data-theme when prop is provided', () => {
    render(<SearchOverlay {...baseProps} data-theme="gaming" />);
    const outer = document.body.querySelector('.fixed.inset-0');
    expect(outer).toHaveAttribute('data-theme', 'gaming');
  });

  it('applies premium data-theme correctly', () => {
    render(<SearchOverlay {...baseProps} data-theme="premium" />);
    const outer = document.body.querySelector('.fixed.inset-0');
    expect(outer).toHaveAttribute('data-theme', 'premium');
  });
});

// ── 44px close button regression ─────────────────────────────────────────────

describe('SearchOverlay — 44px close button', () => {
  const baseProps = { open: true, onClose: vi.fn(), onSubmit: vi.fn() };

  it('close button has w-11 class (44px width)', () => {
    render(<SearchOverlay {...baseProps} />);
    const closeBtn = screen.getByRole('button', { name: 'Close search' });
    expect(closeBtn.className).toMatch(/\bw-11\b/);
  });

  it('close button has h-11 class (44px height)', () => {
    render(<SearchOverlay {...baseProps} />);
    const closeBtn = screen.getByRole('button', { name: 'Close search' });
    expect(closeBtn.className).toMatch(/\bh-11\b/);
  });
});