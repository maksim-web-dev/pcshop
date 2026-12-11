import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FilterDrawer } from '../components/domain/FilterDrawer';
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

function renderDrawer(overrides: {
  open?: boolean;
  onClose?: () => void;
  filters?: FilterConfig[];
  activeFilters?: ActiveFilters;
  onFilterChange?: (f: ActiveFilters) => void;
  loading?: boolean;
} = {}) {
  return render(
    <FilterDrawer
      open={overrides.open ?? true}
      onClose={overrides.onClose ?? vi.fn()}
      filters={overrides.filters ?? FILTERS}
      activeFilters={overrides.activeFilters ?? {}}
      onFilterChange={overrides.onFilterChange ?? vi.fn()}
      loading={overrides.loading}
    />,
  );
}

// ── Structure ─────────────────────────────────────────────────────────────────

describe('FilterDrawer — structure', () => {
  it('renders nothing when open=false', () => {
    const { container } = renderDrawer({ open: false });
    expect(container).toBeEmptyDOMElement();
  });

  it('renders dialog with title "Filters" when open=true', () => {
    renderDrawer();
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Filters' })).toBeInTheDocument();
  });

  it('renders Apply button', () => {
    renderDrawer();
    expect(screen.getByRole('button', { name: /apply/i })).toBeInTheDocument();
  });

  it('renders Cancel button', () => {
    renderDrawer();
    expect(screen.getByRole('button', { name: /cancel/i })).toBeInTheDocument();
  });

  it('renders filter sections', () => {
    renderDrawer();
    expect(screen.getAllByText('Memory Type').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('Capacity').length).toBeGreaterThanOrEqual(1);
  });
});

// ── Draft behavior ────────────────────────────────────────────────────────────

describe('FilterDrawer — draft (staged) behavior', () => {
  it('initializes draft from activeFilters on open', () => {
    renderDrawer({ activeFilters: { memory: 'ddr4' } });
    // The checked radio reflects the initial active filter in the draft
    expect(screen.getByRole('radio', { name: 'DDR4 (12)' })).toBeChecked();
  });

  it('changing a radio updates the draft (chip appears) but does not call onFilterChange', () => {
    const onFilterChange = vi.fn();
    renderDrawer({ onFilterChange });
    fireEvent.click(screen.getByRole('radio', { name: 'DDR5 (8)' }));
    // onFilterChange not called yet (staged)
    expect(onFilterChange).not.toHaveBeenCalled();
    // Draft chip appears
    expect(screen.getByRole('button', { name: /remove filter.*ddr5/i })).toBeInTheDocument();
  });

  it('Apply button label shows active count when draft has selections', () => {
    renderDrawer({ activeFilters: { memory: 'ddr4' } });
    expect(screen.getByRole('button', { name: /apply \(1\)/i })).toBeInTheDocument();
  });

  it('Apply button shows "Apply" with no count when draft is empty', () => {
    renderDrawer({ activeFilters: {} });
    expect(screen.getByRole('button', { name: /^apply$/i })).toBeInTheDocument();
  });
});

// ── Apply ─────────────────────────────────────────────────────────────────────

describe('FilterDrawer — Apply', () => {
  it('Apply calls onFilterChange with the current draft', () => {
    const onFilterChange = vi.fn();
    renderDrawer({ activeFilters: { memory: 'ddr4' }, onFilterChange });
    fireEvent.click(screen.getByRole('button', { name: /apply/i }));
    expect(onFilterChange).toHaveBeenCalledTimes(1);
    expect(onFilterChange).toHaveBeenCalledWith(
      expect.objectContaining({ memory: 'ddr4' }),
    );
  });

  it('Apply calls onClose', () => {
    const onClose = vi.fn();
    renderDrawer({ onClose });
    fireEvent.click(screen.getByRole('button', { name: /^apply$/i }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('Apply with staged selection sends the staged value', () => {
    const onFilterChange = vi.fn();
    renderDrawer({ activeFilters: {}, onFilterChange });
    fireEvent.click(screen.getByRole('radio', { name: 'DDR5 (8)' }));
    fireEvent.click(screen.getByRole('button', { name: /apply/i }));
    expect(onFilterChange).toHaveBeenCalledWith(
      expect.objectContaining({ memory: 'ddr5' }),
    );
  });
});

// ── Cancel ────────────────────────────────────────────────────────────────────

describe('FilterDrawer — Cancel', () => {
  it('Cancel calls onClose', () => {
    const onClose = vi.fn();
    renderDrawer({ onClose });
    fireEvent.click(screen.getByRole('button', { name: /cancel/i }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('Cancel does NOT call onFilterChange', () => {
    const onFilterChange = vi.fn();
    renderDrawer({ activeFilters: { memory: 'ddr4' }, onFilterChange });
    fireEvent.click(screen.getByRole('button', { name: /cancel/i }));
    expect(onFilterChange).not.toHaveBeenCalled();
  });
});

// ── Clear all ─────────────────────────────────────────────────────────────────

describe('FilterDrawer — clear all draft', () => {
  it('"Clear all" button appears when draft has selections', () => {
    renderDrawer({ activeFilters: { memory: 'ddr4' } });
    expect(screen.getByRole('button', { name: /clear all/i })).toBeInTheDocument();
  });

  it('"Clear all" clears draft chips without calling onFilterChange', () => {
    const onFilterChange = vi.fn();
    renderDrawer({ activeFilters: { memory: 'ddr4' }, onFilterChange });
    fireEvent.click(screen.getByRole('button', { name: /clear all/i }));
    expect(onFilterChange).not.toHaveBeenCalled();
    // Chip is gone after clear
    expect(screen.queryByRole('button', { name: /remove filter/i })).not.toBeInTheDocument();
  });
});

// ── Draft lifecycle regressions ───────────────────────────────────────────────

describe('FilterDrawer — draft lifecycle', () => {
  it('reinitializes draft from applied filters on first open (desktop filter changed before drawer opened)', () => {
    // Scenario: user changes filters via desktop panel, then opens the mobile drawer.
    // The drawer was never opened before, so hasOpenedOnce=false.
    // The draft must reflect the current applied filters, not the initial empty state.
    const { rerender } = render(
      <FilterDrawer
        open={false}
        onClose={vi.fn()}
        filters={FILTERS}
        activeFilters={{}}
        onFilterChange={vi.fn()}
      />,
    );
    // Desktop filter changed: activeFilters updated (drawer still closed)
    rerender(
      <FilterDrawer
        open={false}
        onClose={vi.fn()}
        filters={FILTERS}
        activeFilters={{ memory: 'ddr4' }}
        onFilterChange={vi.fn()}
      />,
    );
    // Now user opens the drawer
    rerender(
      <FilterDrawer
        open={true}
        onClose={vi.fn()}
        filters={FILTERS}
        activeFilters={{ memory: 'ddr4' }}
        onFilterChange={vi.fn()}
      />,
    );
    expect(screen.getByRole('radio', { name: 'DDR4 (12)' })).toBeChecked();
  });

  it('preserves draft after external (resize/responsive) close — no Cancel/Apply called', () => {
    // Scenario: drawer opens, user changes draft, viewport resizes causing close (no handler),
    // then drawer reopens. Draft must be preserved.
    const onClose = vi.fn();
    const { rerender } = render(
      <FilterDrawer
        open={true}
        onClose={onClose}
        filters={FILTERS}
        activeFilters={{}}
        onFilterChange={vi.fn()}
      />,
    );
    // User changes draft (DDR5)
    fireEvent.click(screen.getByRole('radio', { name: 'DDR5 (8)' }));
    expect(screen.getByRole('radio', { name: 'DDR5 (8)' })).toBeChecked();

    // External close: open→false without calling any handler
    rerender(
      <FilterDrawer
        open={false}
        onClose={onClose}
        filters={FILTERS}
        activeFilters={{}}
        onFilterChange={vi.fn()}
      />,
    );
    // Reopen
    rerender(
      <FilterDrawer
        open={true}
        onClose={onClose}
        filters={FILTERS}
        activeFilters={{}}
        onFilterChange={vi.fn()}
      />,
    );
    // Draft must still be DDR5 (resize did not discard it)
    expect(screen.getByRole('radio', { name: 'DDR5 (8)' })).toBeChecked();
  });
});

// ── Loading state ─────────────────────────────────────────────────────────────

describe('FilterDrawer — loading', () => {
  it('shows aria-busy container when loading=true', () => {
    renderDrawer({ loading: true });
    // Drawer renders via portal to document.body — use document.querySelector
    expect(document.querySelector('[aria-busy="true"]')).toBeInTheDocument();
  });

  it('no radio inputs when loading=true', () => {
    renderDrawer({ loading: true });
    expect(screen.queryAllByRole('radio')).toHaveLength(0);
  });
});