/**
 * Unit tests for Select component.
 */

import { describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Select } from '../components/ui/Select';

const defaultOptions = [
  { value: '', label: 'Pick one' },
  { value: 'cpu', label: 'CPU' },
  { value: 'gpu', label: 'GPU' },
];

describe('Select — basic rendering', () => {
  it('renders a <select> element', () => {
    render(
      <Select id="test" label="Category" value="" options={defaultOptions} onChange={() => undefined} />,
    );
    expect(screen.getByRole('combobox')).toBeInTheDocument();
  });

  it('renders a <label> element', () => {
    render(
      <Select id="test" label="Category" value="" options={defaultOptions} onChange={() => undefined} />,
    );
    expect(screen.getByText('Category')).toBeInTheDocument();
  });

  it('label is associated with select via htmlFor', () => {
    render(
      <Select id="my-select" label="Category" value="" options={defaultOptions} onChange={() => undefined} />,
    );
    const label = screen.getByText('Category').closest('label');
    expect(label).toHaveAttribute('for', 'my-select');
  });

  it('renders all options', () => {
    render(
      <Select id="test" label="Category" value="" options={defaultOptions} onChange={() => undefined} />,
    );
    expect(screen.getByRole('option', { name: 'Pick one' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'CPU' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'GPU' })).toBeInTheDocument();
  });

  it('selected value is reflected', () => {
    render(
      <Select id="test" label="Category" value="cpu" options={defaultOptions} onChange={() => undefined} />,
    );
    expect(screen.getByRole('combobox')).toHaveValue('cpu');
  });
});

describe('Select — onChange', () => {
  it('calls onChange with the new value on selection', () => {
    const handleChange = vi.fn();
    render(
      <Select id="test" label="Category" value="" options={defaultOptions} onChange={handleChange} />,
    );
    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'gpu' } });
    expect(handleChange).toHaveBeenCalledWith('gpu');
  });
});

describe('Select — disabled state', () => {
  it('native disabled attribute is set when disabled=true', () => {
    render(
      <Select id="test" label="Category" value="" options={defaultOptions} onChange={() => undefined} disabled />,
    );
    expect(screen.getByRole('combobox')).toBeDisabled();
  });
});

describe('Select — disabled option', () => {
  it('disabled option has the disabled attribute', () => {
    const opts = [
      { value: 'a', label: 'Option A' },
      { value: 'b', label: 'Option B (unavailable)', disabled: true },
    ];
    render(<Select id="test" label="Size" value="a" options={opts} onChange={() => undefined} />);
    const disabledOpt = screen.getByRole('option', { name: 'Option B (unavailable)' });
    expect(disabledOpt).toBeDisabled();
  });
});

describe('Select — helper text', () => {
  it('renders helper text when provided and no error', () => {
    render(
      <Select
        id="test"
        label="Sort by"
        value=""
        options={defaultOptions}
        onChange={() => undefined}
        helperText="Sort order applies immediately."
      />,
    );
    expect(screen.getByText('Sort order applies immediately.')).toBeInTheDocument();
  });

  it('helper text has correct id', () => {
    render(
      <Select
        id="my-select"
        label="Sort by"
        value=""
        options={defaultOptions}
        onChange={() => undefined}
        helperText="Helper"
      />,
    );
    expect(screen.getByText('Helper')).toHaveAttribute('id', 'my-select-helper');
  });

  it('select has aria-describedby pointing to helper id', () => {
    render(
      <Select
        id="my-select"
        label="Sort by"
        value=""
        options={defaultOptions}
        onChange={() => undefined}
        helperText="Helper"
      />,
    );
    expect(screen.getByRole('combobox')).toHaveAttribute('aria-describedby', 'my-select-helper');
  });

  it('helper text is hidden when error is present', () => {
    render(
      <Select
        id="test"
        label="Category"
        value=""
        options={defaultOptions}
        onChange={() => undefined}
        helperText="Helper"
        error="Please select a category."
      />,
    );
    expect(screen.queryByText('Helper')).not.toBeInTheDocument();
  });
});

describe('Select — error state', () => {
  it('renders error message when error prop is set', () => {
    render(
      <Select
        id="test"
        label="Category"
        value=""
        options={defaultOptions}
        onChange={() => undefined}
        error="Please select a category."
      />,
    );
    expect(screen.getByText('Please select a category.')).toBeInTheDocument();
  });

  it('error element has role="alert"', () => {
    render(
      <Select
        id="test"
        label="Category"
        value=""
        options={defaultOptions}
        onChange={() => undefined}
        error="Required"
      />,
    );
    expect(screen.getByRole('alert')).toHaveTextContent('Required');
  });

  it('error element has correct id', () => {
    render(
      <Select
        id="my-select"
        label="Category"
        value=""
        options={defaultOptions}
        onChange={() => undefined}
        error="Required"
      />,
    );
    expect(screen.getByRole('alert')).toHaveAttribute('id', 'my-select-error');
  });

  it('select has aria-invalid="true" when error is set', () => {
    render(
      <Select
        id="test"
        label="Category"
        value=""
        options={defaultOptions}
        onChange={() => undefined}
        error="Required"
      />,
    );
    expect(screen.getByRole('combobox')).toHaveAttribute('aria-invalid', 'true');
  });

  it('select does not have aria-invalid when no error', () => {
    render(
      <Select id="test" label="Category" value="" options={defaultOptions} onChange={() => undefined} />,
    );
    expect(screen.getByRole('combobox')).not.toHaveAttribute('aria-invalid');
  });

  it('select aria-describedby points to error id when error is set', () => {
    render(
      <Select
        id="my-select"
        label="Category"
        value=""
        options={defaultOptions}
        onChange={() => undefined}
        error="Required"
      />,
    );
    expect(screen.getByRole('combobox')).toHaveAttribute('aria-describedby', 'my-select-error');
  });
});

describe('Select — decorative chevron', () => {
  it('decorative chevron SVG is aria-hidden', () => {
    const { container } = render(
      <Select id="test" label="Category" value="" options={defaultOptions} onChange={() => undefined} />,
    );
    const chevronWrapper = container.querySelector('span[aria-hidden="true"]');
    expect(chevronWrapper).toBeInTheDocument();
    expect(chevronWrapper?.querySelector('svg')).toBeInTheDocument();
  });
});

describe('Select — aria-label override', () => {
  it('aria-label prop is applied to the select element', () => {
    render(
      <Select
        id="test"
        label="Category"
        value=""
        options={defaultOptions}
        onChange={() => undefined}
        aria-label="Filter by category"
      />,
    );
    expect(screen.getByRole('combobox')).toHaveAttribute('aria-label', 'Filter by category');
  });
});