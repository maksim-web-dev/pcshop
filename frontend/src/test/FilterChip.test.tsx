import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FilterChip } from '../components/domain/FilterChip';

function renderChip(overrides: {
  label?: string;
  filterKey?: string;
  value?: string;
  onRemove?: (key: string, value: string) => void;
} = {}) {
  return render(
    <FilterChip
      label={overrides.label ?? 'DDR5'}
      filterKey={overrides.filterKey ?? 'memory-type'}
      value={overrides.value ?? 'ddr5'}
      onRemove={overrides.onRemove ?? vi.fn()}
    />,
  );
}

// ── Structure ─────────────────────────────────────────────────────────────────

describe('FilterChip — structure', () => {
  it('renders the label text', () => {
    renderChip();
    expect(screen.getByText('DDR5')).toBeInTheDocument();
  });

  it('renders a remove button', () => {
    renderChip();
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  it('remove button has accessible label "Remove filter: {label}"', () => {
    renderChip({ label: 'DDR5' });
    expect(
      screen.getByRole('button', { name: 'Remove filter: DDR5' }),
    ).toBeInTheDocument();
  });

  it('accessible label includes the chip label text', () => {
    renderChip({ label: '32 GB' });
    expect(screen.getByRole('button', { name: 'Remove filter: 32 GB' })).toBeInTheDocument();
  });
});

// ── Interaction ───────────────────────────────────────────────────────────────

describe('FilterChip — interaction', () => {
  it('calls onRemove with filterKey and value when remove button clicked', () => {
    const onRemove = vi.fn();
    renderChip({ filterKey: 'memory-type', value: 'ddr5', onRemove });
    fireEvent.click(screen.getByRole('button'));
    expect(onRemove).toHaveBeenCalledWith('memory-type', 'ddr5');
  });

  it('calls onRemove exactly once per click', () => {
    const onRemove = vi.fn();
    renderChip({ onRemove });
    fireEvent.click(screen.getByRole('button'));
    expect(onRemove).toHaveBeenCalledTimes(1);
  });

  it('passes filterKey and value correctly from props', () => {
    const onRemove = vi.fn();
    renderChip({ filterKey: 'capacity', value: '32gb', onRemove });
    fireEvent.click(screen.getByRole('button'));
    expect(onRemove).toHaveBeenCalledWith('capacity', '32gb');
  });
});

// ── Touch target ─────────────────────────────────────────────────────────────

describe('FilterChip — touch target', () => {
  it('remove button has min-h-[44px] class for 44px touch target', () => {
    renderChip();
    const btn = screen.getByRole('button');
    expect(btn.className).toContain('min-h-[44px]');
  });

  it('remove button has min-w-[44px] class for 44px touch target', () => {
    renderChip();
    const btn = screen.getByRole('button');
    expect(btn.className).toContain('min-w-[44px]');
  });
});

// ── Long label ────────────────────────────────────────────────────────────────

describe('FilterChip — long label', () => {
  it('renders long label text', () => {
    renderChip({ label: 'NVIDIA GeForce RTX 4080 Super 16GB GDDR6X' });
    expect(
      screen.getByText('NVIDIA GeForce RTX 4080 Super 16GB GDDR6X'),
    ).toBeInTheDocument();
  });

  it('remove button accessible label matches long label', () => {
    const longLabel = 'NVIDIA GeForce RTX 4080 Super';
    renderChip({ label: longLabel });
    expect(
      screen.getByRole('button', { name: `Remove filter: ${longLabel}` }),
    ).toBeInTheDocument();
  });
});