import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SpecificationTable } from '../components/domain/SpecificationTable';

const SAMPLE_SPECS = [
  { label: 'Memory Type', value: 'DDR5' },
  { label: 'Capacity', value: '32 GB' },
  { label: 'Clock Speed', value: '5200 MHz' },
];

// ── Rendering ─────────────────────────────────────────────────────────────────

describe('SpecificationTable — rendering', () => {
  it('renders a table element', () => {
    render(<SpecificationTable specs={SAMPLE_SPECS} />);
    expect(screen.getByRole('table')).toBeInTheDocument();
  });

  it('renders all spec rows', () => {
    render(<SpecificationTable specs={SAMPLE_SPECS} />);
    expect(screen.getByText('Memory Type')).toBeInTheDocument();
    expect(screen.getByText('DDR5')).toBeInTheDocument();
    expect(screen.getByText('Capacity')).toBeInTheDocument();
    expect(screen.getByText('32 GB')).toBeInTheDocument();
  });

  it('renders row headers with scope="row"', () => {
    render(<SpecificationTable specs={SAMPLE_SPECS} />);
    const headers = screen.getAllByRole('rowheader');
    expect(headers.length).toBe(SAMPLE_SPECS.length);
  });
});

// ── Caption ───────────────────────────────────────────────────────────────────

describe('SpecificationTable — caption', () => {
  it('renders caption when provided', () => {
    render(<SpecificationTable specs={SAMPLE_SPECS} caption="Technical Specifications" />);
    expect(screen.getByText('Technical Specifications')).toBeInTheDocument();
  });

  it('table is accessible via caption name', () => {
    render(<SpecificationTable specs={SAMPLE_SPECS} caption="Technical Specifications" />);
    expect(screen.getByRole('table', { name: 'Technical Specifications' })).toBeInTheDocument();
  });

  it('renders no caption when not provided', () => {
    render(<SpecificationTable specs={SAMPLE_SPECS} />);
    // No caption element — table accessible but not named via caption
    expect(screen.getByRole('table')).toBeInTheDocument();
    expect(screen.queryByText('Technical Specifications')).not.toBeInTheDocument();
  });
});

// ── Empty state ───────────────────────────────────────────────────────────────

describe('SpecificationTable — empty state', () => {
  it('renders nothing when specs is empty', () => {
    const { container } = render(<SpecificationTable specs={[]} />);
    expect(container.firstChild).toBeNull();
  });

  it('renders nothing when specs is empty even with caption', () => {
    const { container } = render(
      <SpecificationTable specs={[]} caption="Technical Specifications" />,
    );
    expect(container.firstChild).toBeNull();
  });
});

// ── Loading state ─────────────────────────────────────────────────────────────

describe('SpecificationTable — loading state', () => {
  it('renders a container with aria-busy="true" when loading=true', () => {
    const { container } = render(<SpecificationTable specs={[]} loading />);
    const busy = container.querySelector('[aria-busy="true"]');
    expect(busy).toBeInTheDocument();
  });

  it('renders skeleton items (not a table) when loading=true', () => {
    const { container } = render(<SpecificationTable specs={[]} loading />);
    expect(container.querySelector('table')).toBeNull();
    // Skeleton wrapper divs exist
    const inner = container.querySelectorAll('[aria-busy="true"] > div');
    expect(inner.length).toBeGreaterThan(0);
  });

  it('does not render spec data while loading', () => {
    render(<SpecificationTable specs={SAMPLE_SPECS} loading />);
    expect(screen.queryByText('Memory Type')).not.toBeInTheDocument();
  });
});

// ── Alternating row backgrounds ───────────────────────────────────────────────

describe('SpecificationTable — alternating rows', () => {
  it('odd-index rows (index % 2 === 1) have bg-bg-secondary class', () => {
    const { container } = render(<SpecificationTable specs={SAMPLE_SPECS} />);
    const rows = container.querySelectorAll('tbody tr');
    // index 0 → no bg class, index 1 → bg-bg-secondary
    expect(rows[1].className).toContain('bg-bg-secondary');
    expect(rows[0].className).not.toContain('bg-bg-secondary');
  });
});
