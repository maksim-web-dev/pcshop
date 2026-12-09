import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FilterSection } from '../components/domain/FilterSection';

const OPTIONS = [
  { value: 'ddr4', label: 'DDR4', count: 12 },
  { value: 'ddr5', label: 'DDR5', count: 8 },
  { value: 'lpddr5', label: 'LPDDR5' },
];

function renderSection(overrides: {
  title?: string;
  filterKey?: string;
  options?: typeof OPTIONS;
  selected?: string | null;
  onChange?: (key: string, value: string | null) => void;
  collapsible?: boolean;
  defaultExpanded?: boolean;
  loading?: boolean;
  disabled?: boolean;
} = {}) {
  return render(
    <FilterSection
      title={overrides.title ?? 'Memory Type'}
      filterKey={overrides.filterKey ?? 'memory-type'}
      options={overrides.options ?? OPTIONS}
      selected={overrides.selected ?? null}
      onChange={overrides.onChange ?? vi.fn()}
      collapsible={overrides.collapsible}
      defaultExpanded={overrides.defaultExpanded}
      loading={overrides.loading}
      disabled={overrides.disabled}
    />,
  );
}

// ── Structure ─────────────────────────────────────────────────────────────────

describe('FilterSection — structure', () => {
  it('renders the section title', () => {
    renderSection();
    // Both visible <p> and sr-only <legend> render the title
    expect(screen.getAllByText('Memory Type').length).toBeGreaterThanOrEqual(1);
  });

  it('renders a fieldset for the radio group', () => {
    const { container } = renderSection();
    expect(container.querySelector('fieldset')).toBeInTheDocument();
  });

  it('fieldset has a visually-hidden legend matching the title', () => {
    const { container } = renderSection();
    const legend = container.querySelector('legend');
    expect(legend).toBeInTheDocument();
    expect(legend?.textContent).toBe('Memory Type');
  });

  it('renders one radio per option', () => {
    renderSection();
    expect(screen.getAllByRole('radio')).toHaveLength(3);
  });

  it('renders option count in label when count is provided', () => {
    renderSection();
    expect(screen.getByRole('radio', { name: 'DDR4 (12)' })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'DDR5 (8)' })).toBeInTheDocument();
  });

  it('renders option label without count when count is absent', () => {
    renderSection();
    expect(screen.getByRole('radio', { name: 'LPDDR5' })).toBeInTheDocument();
  });
});

// ── Selection ─────────────────────────────────────────────────────────────────

describe('FilterSection — selection', () => {
  it('no radio is checked when selected=null', () => {
    renderSection({ selected: null });
    screen.getAllByRole('radio').forEach((r) => {
      expect(r).not.toBeChecked();
    });
  });

  it('correct radio is checked when selected matches option value', () => {
    renderSection({ selected: 'ddr5' });
    expect(screen.getByRole('radio', { name: 'DDR5 (8)' })).toBeChecked();
  });

  it('calls onChange with filterKey and value when radio is clicked', () => {
    const onChange = vi.fn();
    renderSection({ onChange });
    fireEvent.click(screen.getByRole('radio', { name: 'DDR4 (12)' }));
    expect(onChange).toHaveBeenCalledWith('memory-type', 'ddr4');
  });

  it('onChange passes correct filterKey from prop', () => {
    const onChange = vi.fn();
    renderSection({ filterKey: 'capacity', onChange });
    fireEvent.click(screen.getByRole('radio', { name: 'DDR5 (8)' }));
    expect(onChange).toHaveBeenCalledWith('capacity', 'ddr5');
  });

  it('all radios within one FilterSection share the same group name', () => {
    renderSection({ filterKey: 'memory-type' });
    const radios = screen.getAllByRole('radio');
    const names = radios.map((r) => r.getAttribute('name'));
    // All radios have the same name (useId-generated unique value)
    expect(new Set(names).size).toBe(1);
    expect(names[0]).toBeTruthy();
  });
});

// ── Collapsible ───────────────────────────────────────────────────────────────

describe('FilterSection — collapsible', () => {
  it('no toggle button when collapsible=false', () => {
    renderSection({ collapsible: false });
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('renders toggle button when collapsible=true', () => {
    renderSection({ collapsible: true });
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  it('toggle button has aria-expanded="true" when defaultExpanded=true', () => {
    renderSection({ collapsible: true, defaultExpanded: true });
    expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'true');
  });

  it('toggle button has aria-expanded="false" when defaultExpanded=false', () => {
    renderSection({ collapsible: true, defaultExpanded: false });
    expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'false');
  });

  it('options are visible when expanded', () => {
    renderSection({ collapsible: true, defaultExpanded: true });
    expect(screen.getByRole('radio', { name: 'DDR4 (12)' })).toBeInTheDocument();
  });

  it('options are hidden when collapsed (defaultExpanded=false)', () => {
    renderSection({ collapsible: true, defaultExpanded: false });
    // Options are in DOM but hidden via HTML hidden attribute
    const radios = screen.queryAllByRole('radio');
    expect(radios).toHaveLength(0);
  });

  it('clicking toggle opens collapsed section', () => {
    renderSection({ collapsible: true, defaultExpanded: false });
    fireEvent.click(screen.getByRole('button'));
    expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('radio', { name: 'DDR4 (12)' })).toBeInTheDocument();
  });

  it('clicking toggle closes expanded section', () => {
    renderSection({ collapsible: true, defaultExpanded: true });
    fireEvent.click(screen.getByRole('button'));
    expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'false');
  });

  it('toggle button aria-controls points to an existing panel element', () => {
    const { container } = renderSection({ collapsible: true, filterKey: 'memory-type' });
    const btn = screen.getByRole('button', { name: /memory type/i });
    const panelId = btn.getAttribute('aria-controls');
    expect(panelId).toBeTruthy();
    expect(container.querySelector(`[id="${panelId}"]`)).toBeInTheDocument();
  });
});

// ── Loading ───────────────────────────────────────────────────────────────────

describe('FilterSection — loading', () => {
  it('shows no radio inputs when loading=true', () => {
    renderSection({ loading: true });
    expect(screen.queryAllByRole('radio')).toHaveLength(0);
  });

  it('shows no fieldset when loading=true', () => {
    const { container } = renderSection({ loading: true });
    expect(container.querySelector('fieldset')).not.toBeInTheDocument();
  });
});

// ── Empty options ─────────────────────────────────────────────────────────────

describe('FilterSection — empty', () => {
  it('shows "No options available" when options=[]', () => {
    renderSection({ options: [] });
    expect(screen.getByText('No options available')).toBeInTheDocument();
  });

  it('no fieldset rendered when options=[]', () => {
    const { container } = renderSection({ options: [] });
    expect(container.querySelector('fieldset')).not.toBeInTheDocument();
  });
});

// ── Disabled ──────────────────────────────────────────────────────────────────

describe('FilterSection — disabled', () => {
  it('all radio inputs are disabled when disabled=true', () => {
    renderSection({ disabled: true });
    screen.getAllByRole('radio').forEach((r) => {
      expect(r).toBeDisabled();
    });
  });
});

// ── useId independence ────────────────────────────────────────────────────────

describe('FilterSection — useId independence', () => {
  it('two instances with the same filterKey have different radio group names', () => {
    const { container: c1 } = render(
      <FilterSection
        title="Memory"
        filterKey="memory"
        options={OPTIONS}
        selected={null}
        onChange={vi.fn()}
      />,
    );
    const { container: c2 } = render(
      <FilterSection
        title="Memory"
        filterKey="memory"
        options={OPTIONS}
        selected={null}
        onChange={vi.fn()}
      />,
    );
    const name1 = c1.querySelector('[type="radio"]')?.getAttribute('name');
    const name2 = c2.querySelector('[type="radio"]')?.getAttribute('name');
    expect(name1).toBeTruthy();
    expect(name2).toBeTruthy();
    expect(name1).not.toBe(name2);
  });
});

// ── Clear selection ───────────────────────────────────────────────────────────

describe('FilterSection — clear selection', () => {
  it('shows Clear button when selected is non-null', () => {
    renderSection({ selected: 'ddr4' });
    expect(screen.getByRole('button', { name: /clear memory type filter/i })).toBeInTheDocument();
  });

  it('no Clear button when selected=null', () => {
    renderSection({ selected: null });
    expect(screen.queryByRole('button', { name: /clear/i })).not.toBeInTheDocument();
  });

  it('clicking Clear calls onChange with filterKey and null', () => {
    const onChange = vi.fn();
    renderSection({ selected: 'ddr4', onChange });
    fireEvent.click(screen.getByRole('button', { name: /clear memory type filter/i }));
    expect(onChange).toHaveBeenCalledWith('memory-type', null);
  });

  it('shows Clear button alongside collapsible toggle when selected', () => {
    renderSection({ collapsible: true, selected: 'ddr5' });
    // Should have both: toggle button and clear button
    const buttons = screen.getAllByRole('button');
    expect(buttons).toHaveLength(2);
  });
});