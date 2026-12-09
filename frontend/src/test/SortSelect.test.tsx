import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SortSelect, SORT_OPTIONS } from '../components/domain/SortSelect';

function renderSortSelect(overrides: {
  value?: string;
  onChange?: (v: string) => void;
  options?: Array<{ value: string; label: string }>;
  id?: string;
} = {}) {
  return render(
    <SortSelect
      value={overrides.value ?? 'name_asc'}
      onChange={overrides.onChange ?? vi.fn()}
      options={overrides.options}
      id={overrides.id}
    />,
  );
}

// ── Structure ─────────────────────────────────────────────────────────────────

describe('SortSelect — structure', () => {
  it('renders a combobox (native select)', () => {
    renderSortSelect();
    expect(screen.getByRole('combobox')).toBeInTheDocument();
  });

  it('select has accessible name "Sort products"', () => {
    renderSortSelect();
    expect(screen.getByRole('combobox', { name: 'Sort products' })).toBeInTheDocument();
  });

  it('renders "Sort by" visible label', () => {
    renderSortSelect();
    expect(screen.getByText('Sort by')).toBeInTheDocument();
  });
});

// ── SORT_OPTIONS constant ─────────────────────────────────────────────────────

describe('SortSelect — SORT_OPTIONS', () => {
  it('SORT_OPTIONS contains 6 entries', () => {
    expect(SORT_OPTIONS).toHaveLength(6);
  });

  it('SORT_OPTIONS first entry is createdAt_asc (API default)', () => {
    expect(SORT_OPTIONS[0].value).toBe('createdAt_asc');
  });

  it('all SORT_OPTIONS values match sortBy_sortDir pattern', () => {
    const valid = new Set(['price', 'name', 'createdAt']);
    const dirs = new Set(['asc', 'desc']);
    for (const opt of SORT_OPTIONS) {
      const [sortBy, sortDir] = opt.value.split('_');
      expect(valid.has(sortBy)).toBe(true);
      expect(dirs.has(sortDir)).toBe(true);
    }
  });

  it('renders all SORT_OPTIONS by default', () => {
    renderSortSelect({ value: 'name_asc' });
    for (const opt of SORT_OPTIONS) {
      expect(screen.getByRole('option', { name: opt.label })).toBeInTheDocument();
    }
  });
});

// ── Custom options ────────────────────────────────────────────────────────────

describe('SortSelect — custom options', () => {
  it('renders custom options when provided', () => {
    const opts = [
      { value: 'price_asc', label: 'Cheapest first' },
      { value: 'price_desc', label: 'Expensive first' },
    ];
    renderSortSelect({ value: 'price_asc', options: opts });
    expect(screen.getByRole('option', { name: 'Cheapest first' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Expensive first' })).toBeInTheDocument();
    expect(screen.queryByRole('option', { name: 'Name (A–Z)' })).not.toBeInTheDocument();
  });
});

// ── Interaction ───────────────────────────────────────────────────────────────

describe('SortSelect — interaction', () => {
  it('calls onChange with selected value', () => {
    const onChange = vi.fn();
    renderSortSelect({ onChange });
    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'price_desc' } });
    expect(onChange).toHaveBeenCalledWith('price_desc');
  });
});

// ── Custom id ─────────────────────────────────────────────────────────────────

describe('SortSelect — id prop', () => {
  it('label is associated with select via custom id', () => {
    renderSortSelect({ id: 'catalog-sort' });
    const select = screen.getByRole('combobox');
    expect(select).toHaveAttribute('id', 'catalog-sort');
  });
});