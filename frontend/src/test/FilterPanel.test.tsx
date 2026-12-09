import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FilterPanel } from '../components/domain/FilterPanel';
import type { FilterConfig, ActiveFilters } from '../types/catalog';

const FILTERS: FilterConfig[] = [
  {
    key: 'memory',
    title: 'Memory Type',
    options: [
      { value: 'ddr4', label: 'DDR4', count: 12 },
      { value: 'ddr5', label: 'DDR5', count: 8 },
    ],
    defaultExpanded: true,
  },
  {
    key: 'capacity',
    title: 'Capacity',
    options: [
      { value: '8gb', label: '8 GB', count: 7 },
      { value: '16gb', label: '16 GB', count: 10 },
    ],
    defaultExpanded: true,
  },
];

const EMPTY_FILTERS: ActiveFilters = {};

function renderPanel(overrides: {
  filters?: FilterConfig[];
  activeFilters?: ActiveFilters;
  onFilterChange?: (f: ActiveFilters) => void;
  onClearAll?: () => void;
  loading?: boolean;
} = {}) {
  return render(
    <FilterPanel
      filters={overrides.filters ?? FILTERS}
      activeFilters={overrides.activeFilters ?? EMPTY_FILTERS}
      onFilterChange={overrides.onFilterChange ?? vi.fn()}
      onClearAll={overrides.onClearAll ?? vi.fn()}
      loading={overrides.loading}
    />,
  );
}

// ── Structure ─────────────────────────────────────────────────────────────────

describe('FilterPanel — structure', () => {
  it('renders an aside with aria-label="Product filters"', () => {
    renderPanel();
    expect(screen.getByRole('complementary', { name: 'Product filters' })).toBeInTheDocument();
  });

  it('renders a FilterSection per filter config', () => {
    renderPanel();
    // Each section's title appears in the DOM
    expect(screen.getAllByText('Memory Type').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('Capacity').length).toBeGreaterThanOrEqual(1);
  });

  it('renders all radio options', () => {
    renderPanel();
    expect(screen.getByRole('radio', { name: 'DDR4 (12)' })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'DDR5 (8)' })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: '8 GB (7)' })).toBeInTheDocument();
  });
});

// ── Active filters ────────────────────────────────────────────────────────────

describe('FilterPanel — active filters', () => {
  it('no chips section when activeFilters is empty', () => {
    renderPanel({ activeFilters: {} });
    expect(screen.queryByText('Active filters')).not.toBeInTheDocument();
  });

  it('shows chips section when filters are active', () => {
    renderPanel({ activeFilters: { memory: 'ddr5' } });
    expect(screen.getByText('Active filters')).toBeInTheDocument();
  });

  it('renders a chip for each active filter', () => {
    renderPanel({ activeFilters: { memory: 'ddr5', capacity: '16gb' } });
    expect(screen.getByRole('button', { name: /remove filter.*ddr5/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /remove filter.*16 gb/i })).toBeInTheDocument();
  });

  it('chip label includes section title and option label', () => {
    renderPanel({ activeFilters: { memory: 'ddr5' } });
    expect(screen.getByText('Memory Type: DDR5')).toBeInTheDocument();
  });

  it('shows "Clear all" button when filters are active', () => {
    renderPanel({ activeFilters: { memory: 'ddr4' } });
    expect(screen.getByRole('button', { name: /clear all/i })).toBeInTheDocument();
  });

  it('"Clear all" calls onClearAll', () => {
    const onClearAll = vi.fn();
    renderPanel({ activeFilters: { memory: 'ddr4' }, onClearAll });
    fireEvent.click(screen.getByRole('button', { name: /clear all/i }));
    expect(onClearAll).toHaveBeenCalledTimes(1);
  });
});

// ── Immediate mode (desktop) ──────────────────────────────────────────────────

describe('FilterPanel — immediate filter changes', () => {
  it('calls onFilterChange immediately when radio is clicked', () => {
    const onFilterChange = vi.fn();
    renderPanel({ onFilterChange });
    fireEvent.click(screen.getByRole('radio', { name: 'DDR5 (8)' }));
    expect(onFilterChange).toHaveBeenCalledTimes(1);
    expect(onFilterChange).toHaveBeenCalledWith(
      expect.objectContaining({ memory: 'ddr5' }),
    );
  });

  it('clicking chip × calls onFilterChange with null for that key', () => {
    const onFilterChange = vi.fn();
    renderPanel({
      activeFilters: { memory: 'ddr5' },
      onFilterChange,
    });
    const chip = screen.getByRole('button', { name: /remove filter.*ddr5/i });
    fireEvent.click(chip);
    expect(onFilterChange).toHaveBeenCalledWith(
      expect.objectContaining({ memory: null }),
    );
  });

  it('preserves other active filters when changing one', () => {
    const onFilterChange = vi.fn();
    renderPanel({
      activeFilters: { memory: 'ddr4', capacity: '16gb' },
      onFilterChange,
    });
    fireEvent.click(screen.getByRole('radio', { name: 'DDR5 (8)' }));
    expect(onFilterChange).toHaveBeenCalledWith(
      expect.objectContaining({ memory: 'ddr5', capacity: '16gb' }),
    );
  });
});

// ── Loading state ─────────────────────────────────────────────────────────────

describe('FilterPanel — loading', () => {
  it('shows aria-busy container when loading=true', () => {
    const { container } = renderPanel({ loading: true });
    expect(container.querySelector('[aria-busy="true"]')).toBeInTheDocument();
  });

  it('no radio inputs when loading=true', () => {
    renderPanel({ loading: true });
    expect(screen.queryAllByRole('radio')).toHaveLength(0);
  });
});

// ── Empty state ───────────────────────────────────────────────────────────────

describe('FilterPanel — empty', () => {
  it('shows "No filters available" when filters=[]', () => {
    renderPanel({ filters: [] });
    expect(screen.getByText('No filters available')).toBeInTheDocument();
  });
});