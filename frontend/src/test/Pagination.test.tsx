import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Pagination } from '../components/domain/Pagination';

function renderPagination(overrides: {
  currentPage?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
  siblingCount?: number;
} = {}) {
  return render(
    <Pagination
      currentPage={overrides.currentPage ?? 1}
      totalPages={overrides.totalPages ?? 10}
      onPageChange={overrides.onPageChange ?? vi.fn()}
      siblingCount={overrides.siblingCount}
    />,
  );
}

// ── Null cases ────────────────────────────────────────────────────────────────

describe('Pagination — null cases', () => {
  it('renders nothing when totalPages=1', () => {
    const { container } = renderPagination({ totalPages: 1 });
    expect(container.firstChild).toBeNull();
  });

  it('renders nothing when totalPages=0', () => {
    const { container } = renderPagination({ totalPages: 0 });
    expect(container.firstChild).toBeNull();
  });
});

// ── Structure ─────────────────────────────────────────────────────────────────

describe('Pagination — structure', () => {
  it('renders a nav landmark', () => {
    renderPagination();
    expect(screen.getByRole('navigation')).toBeInTheDocument();
  });

  it('nav has aria-label "Pagination"', () => {
    renderPagination();
    expect(screen.getByRole('navigation', { name: 'Pagination' })).toBeInTheDocument();
  });

  it('renders Previous page button', () => {
    renderPagination();
    expect(screen.getByRole('button', { name: 'Previous page' })).toBeInTheDocument();
  });

  it('renders Next page button', () => {
    renderPagination();
    expect(screen.getByRole('button', { name: 'Next page' })).toBeInTheDocument();
  });
});

// ── Current page ──────────────────────────────────────────────────────────────

describe('Pagination — current page', () => {
  it('current page button has aria-current="page"', () => {
    renderPagination({ currentPage: 3, totalPages: 5 });
    expect(screen.getByRole('button', { name: 'Page 3' })).toHaveAttribute(
      'aria-current',
      'page',
    );
  });

  it('non-current page buttons do not have aria-current', () => {
    renderPagination({ currentPage: 3, totalPages: 5 });
    expect(screen.getByRole('button', { name: 'Page 1' })).not.toHaveAttribute('aria-current');
    expect(screen.getByRole('button', { name: 'Page 5' })).not.toHaveAttribute('aria-current');
  });
});

// ── Disabled states ───────────────────────────────────────────────────────────

describe('Pagination — disabled states', () => {
  it('Previous page is aria-disabled on page 1', () => {
    renderPagination({ currentPage: 1 });
    expect(screen.getByRole('button', { name: 'Previous page' })).toHaveAttribute(
      'aria-disabled',
      'true',
    );
  });

  it('Next page is aria-disabled on last page', () => {
    renderPagination({ currentPage: 10, totalPages: 10 });
    expect(screen.getByRole('button', { name: 'Next page' })).toHaveAttribute(
      'aria-disabled',
      'true',
    );
  });

  it('Previous page is NOT aria-disabled on page > 1', () => {
    renderPagination({ currentPage: 5 });
    expect(screen.getByRole('button', { name: 'Previous page' })).not.toHaveAttribute(
      'aria-disabled',
    );
  });

  it('Next page is NOT aria-disabled when not on last page', () => {
    renderPagination({ currentPage: 5, totalPages: 10 });
    expect(screen.getByRole('button', { name: 'Next page' })).not.toHaveAttribute('aria-disabled');
  });
});

// ── onPageChange ──────────────────────────────────────────────────────────────

describe('Pagination — onPageChange', () => {
  it('calls onPageChange with page number when page button clicked', () => {
    const onPageChange = vi.fn();
    renderPagination({ currentPage: 5, totalPages: 10, onPageChange });
    fireEvent.click(screen.getByRole('button', { name: 'Page 4' }));
    expect(onPageChange).toHaveBeenCalledWith(4);
  });

  it('calls onPageChange with currentPage-1 when Previous clicked', () => {
    const onPageChange = vi.fn();
    renderPagination({ currentPage: 5, totalPages: 10, onPageChange });
    fireEvent.click(screen.getByRole('button', { name: 'Previous page' }));
    expect(onPageChange).toHaveBeenCalledWith(4);
  });

  it('calls onPageChange with currentPage+1 when Next clicked', () => {
    const onPageChange = vi.fn();
    renderPagination({ currentPage: 5, totalPages: 10, onPageChange });
    fireEvent.click(screen.getByRole('button', { name: 'Next page' }));
    expect(onPageChange).toHaveBeenCalledWith(6);
  });

  it('does not call onPageChange when disabled Previous clicked', () => {
    const onPageChange = vi.fn();
    renderPagination({ currentPage: 1, onPageChange });
    fireEvent.click(screen.getByRole('button', { name: 'Previous page' }));
    expect(onPageChange).not.toHaveBeenCalled();
  });

  it('does not call onPageChange when disabled Next clicked', () => {
    const onPageChange = vi.fn();
    renderPagination({ currentPage: 10, totalPages: 10, onPageChange });
    fireEvent.click(screen.getByRole('button', { name: 'Next page' }));
    expect(onPageChange).not.toHaveBeenCalled();
  });

  it('does not call onPageChange when current page button clicked', () => {
    const onPageChange = vi.fn();
    renderPagination({ currentPage: 5, totalPages: 10, onPageChange });
    fireEvent.click(screen.getByRole('button', { name: 'Page 5' }));
    expect(onPageChange).not.toHaveBeenCalled();
  });
});

// ── Page range ────────────────────────────────────────────────────────────────

describe('Pagination — page range', () => {
  it('shows all pages when totalPages=4 (no ellipsis)', () => {
    renderPagination({ currentPage: 2, totalPages: 4 });
    expect(screen.getByRole('button', { name: 'Page 1' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Page 2' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Page 3' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Page 4' })).toBeInTheDocument();
  });

  it('shows ellipsis for large page range (page 5 of 10)', () => {
    const { container } = renderPagination({ currentPage: 5, totalPages: 10 });
    // aria-hidden ellipsis spans
    const ellipses = container.querySelectorAll('span[aria-hidden="true"]');
    expect(ellipses.length).toBeGreaterThanOrEqual(2);
  });

  it('shows only trailing ellipsis on first page', () => {
    renderPagination({ currentPage: 1, totalPages: 10 });
    expect(screen.getByRole('button', { name: 'Page 1' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Page 10' })).toBeInTheDocument();
    // Page 5 should not appear in the range
    expect(screen.queryByRole('button', { name: 'Page 5' })).not.toBeInTheDocument();
  });

  it('shows only leading ellipsis on last page', () => {
    renderPagination({ currentPage: 10, totalPages: 10 });
    expect(screen.getByRole('button', { name: 'Page 1' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Page 10' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Page 5' })).not.toBeInTheDocument();
  });

  it('siblingCount=0 reduces visible inner pages', () => {
    renderPagination({ currentPage: 5, totalPages: 10, siblingCount: 0 });
    // With siblingCount=0: pages set = {1, 5, 10} → 1 … 5 … 10
    expect(screen.getByRole('button', { name: 'Page 5' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Page 4' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Page 6' })).not.toBeInTheDocument();
  });
});