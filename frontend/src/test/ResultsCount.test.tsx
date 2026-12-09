import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ResultsCount } from '../components/domain/ResultsCount';

// ── Default display ───────────────────────────────────────────────────────────

describe('ResultsCount — default display', () => {
  it('renders "Showing N of M products"', () => {
    render(<ResultsCount total={124} showing={20} />);
    expect(screen.getByText('Showing 20 of 124 products')).toBeInTheDocument();
  });

  it('uses singular "product" when total=1', () => {
    render(<ResultsCount total={1} showing={1} />);
    expect(screen.getByText('Showing 1 of 1 product')).toBeInTheDocument();
  });

  it('has aria-live="polite"', () => {
    const { container } = render(<ResultsCount total={10} showing={10} />);
    expect(container.firstChild).toHaveAttribute('aria-live', 'polite');
  });
});

// ── With query ────────────────────────────────────────────────────────────────

describe('ResultsCount — with query', () => {
  it('renders "N results for query"', () => {
    render(<ResultsCount total={5} showing={5} query="RTX 4080" />);
    expect(screen.getByText('5 results for "RTX 4080"')).toBeInTheDocument();
  });

  it('uses singular "result" when total=1 with query', () => {
    render(<ResultsCount total={1} showing={1} query="i9" />);
    expect(screen.getByText('1 result for "i9"')).toBeInTheDocument();
  });
});

// ── Zero results ──────────────────────────────────────────────────────────────

describe('ResultsCount — zero results', () => {
  it('renders "No products found" when total=0 without query', () => {
    render(<ResultsCount total={0} showing={0} />);
    expect(screen.getByText('No products found')).toBeInTheDocument();
  });

  it('renders "No results for query" when total=0 with query', () => {
    render(<ResultsCount total={0} showing={0} query="nonexistent" />);
    expect(screen.getByText('No results for "nonexistent"')).toBeInTheDocument();
  });
});

// ── Loading ───────────────────────────────────────────────────────────────────

describe('ResultsCount — loading', () => {
  it('renders skeleton container with aria-busy when loading', () => {
    const { container } = render(<ResultsCount total={0} showing={0} loading={true} />);
    expect(container.firstChild).toHaveAttribute('aria-busy', 'true');
  });

  it('loading container still has aria-live="polite"', () => {
    const { container } = render(<ResultsCount total={0} showing={0} loading={true} />);
    expect(container.firstChild).toHaveAttribute('aria-live', 'polite');
  });

  it('does not render text content when loading', () => {
    render(<ResultsCount total={124} showing={20} loading={true} />);
    expect(screen.queryByText(/Showing/)).not.toBeInTheDocument();
  });
});