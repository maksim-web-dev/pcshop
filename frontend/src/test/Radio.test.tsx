/**
 * Unit tests for Radio component.
 */

import { describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Radio } from '../components/ui/Radio';

describe('Radio — basic rendering', () => {
  it('renders a native radio input', () => {
    render(
      <Radio id="test" name="group" value="a" label="Option A" checked={false} onChange={() => undefined} />,
    );
    expect(screen.getByRole('radio')).toBeInTheDocument();
  });

  it('renders a <label> associated with the input', () => {
    render(
      <Radio id="my-radio" name="group" value="a" label="Option A" checked={false} onChange={() => undefined} />,
    );
    const label = screen.getByText('Option A').closest('label');
    expect(label).toHaveAttribute('for', 'my-radio');
  });

  it('label text is rendered', () => {
    render(
      <Radio id="test" name="group" value="a" label="Option A" checked={false} onChange={() => undefined} />,
    );
    expect(screen.getByText('Option A')).toBeInTheDocument();
  });

  it('id is applied to the input', () => {
    render(
      <Radio id="radio-1" name="group" value="a" label="Option A" checked={false} onChange={() => undefined} />,
    );
    expect(screen.getByRole('radio')).toHaveAttribute('id', 'radio-1');
  });

  it('name is applied to the input', () => {
    render(
      <Radio id="test" name="memory-group" value="16" label="16 GB" checked={false} onChange={() => undefined} />,
    );
    expect(screen.getByRole('radio')).toHaveAttribute('name', 'memory-group');
  });

  it('value is applied to the input', () => {
    render(
      <Radio id="test" name="group" value="option-value" label="Option" checked={false} onChange={() => undefined} />,
    );
    expect(screen.getByRole('radio')).toHaveAttribute('value', 'option-value');
  });
});

describe('Radio — checked state', () => {
  it('input is checked when checked=true', () => {
    render(
      <Radio id="test" name="group" value="a" label="Option A" checked={true} onChange={() => undefined} />,
    );
    expect(screen.getByRole('radio')).toBeChecked();
  });

  it('input is unchecked when checked=false', () => {
    render(
      <Radio id="test" name="group" value="a" label="Option A" checked={false} onChange={() => undefined} />,
    );
    expect(screen.getByRole('radio')).not.toBeChecked();
  });
});

describe('Radio — onChange', () => {
  it('calls onChange with the radio value when changed', () => {
    const handleChange = vi.fn();
    render(
      <Radio id="test" name="group" value="option-a" label="Option A" checked={false} onChange={handleChange} />,
    );
    fireEvent.click(screen.getByRole('radio'));
    expect(handleChange).toHaveBeenCalledWith('option-a');
  });
});

describe('Radio — disabled state', () => {
  it('native disabled attribute is set when disabled=true', () => {
    render(
      <Radio id="test" name="group" value="a" label="Option A" checked={false} onChange={() => undefined} disabled />,
    );
    expect(screen.getByRole('radio')).toBeDisabled();
  });

  it('onChange is not called when disabled (change event blocked by native disabled)', () => {
    const handleChange = vi.fn();
    render(
      <Radio
        id="test"
        name="group"
        value="a"
        label="Option A"
        checked={false}
        onChange={handleChange}
        disabled
      />,
    );
    // Use fireEvent.change — JSDOM respects native disabled for change events
    fireEvent.change(screen.getByRole('radio'), { target: { checked: true } });
    expect(handleChange).not.toHaveBeenCalled();
  });
});

describe('Radio — visual indicator', () => {
  it('visual indicator span is aria-hidden', () => {
    const { container } = render(
      <Radio id="test" name="group" value="a" label="Option A" checked={false} onChange={() => undefined} />,
    );
    // The visual indicator is a span with aria-hidden="true" (not the label)
    const visualSpan = container.querySelector('span[aria-hidden="true"]');
    expect(visualSpan).toBeInTheDocument();
  });

  it('native input is opacity-0 (visually hidden but accessible)', () => {
    render(
      <Radio id="test" name="group" value="a" label="Option A" checked={false} onChange={() => undefined} />,
    );
    const input = screen.getByRole('radio');
    expect(input.className).toContain('opacity-0');
  });
});

describe('Radio — touch target', () => {
  it('wrapper has min-h-[44px] for touch target', () => {
    const { container } = render(
      <Radio id="test" name="group" value="a" label="Option A" checked={false} onChange={() => undefined} />,
    );
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper.className).toContain('min-h-[44px]');
  });
});