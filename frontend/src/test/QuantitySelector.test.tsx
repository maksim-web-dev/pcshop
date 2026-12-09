import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { QuantitySelector } from '../components/domain/QuantitySelector';

function renderQty(overrides: Partial<React.ComponentProps<typeof QuantitySelector>> = {}) {
  return render(
    <QuantitySelector
      value={overrides.value ?? 2}
      min={overrides.min ?? 1}
      max={overrides.max}
      onChange={overrides.onChange ?? vi.fn()}
      disabled={overrides.disabled}
    />,
  );
}

// ── Structure ─────────────────────────────────────────────────────────────────

describe('QuantitySelector — structure', () => {
  it('renders a quantity input with aria-label', () => {
    renderQty();
    expect(screen.getByRole('spinbutton', { name: 'Quantity' })).toBeInTheDocument();
  });

  it('renders decrement button with aria-label', () => {
    renderQty();
    expect(screen.getByRole('button', { name: 'Decrease quantity' })).toBeInTheDocument();
  });

  it('renders increment button with aria-label', () => {
    renderQty();
    expect(screen.getByRole('button', { name: 'Increase quantity' })).toBeInTheDocument();
  });

  it('shows the current value', () => {
    renderQty({ value: 3 });
    expect(screen.getByRole('spinbutton')).toHaveValue(3);
  });

  it('sets aria-valuenow, aria-valuemin on input', () => {
    renderQty({ value: 2, min: 1, max: 10 });
    const input = screen.getByRole('spinbutton');
    expect(input).toHaveAttribute('aria-valuenow', '2');
    expect(input).toHaveAttribute('aria-valuemin', '1');
    expect(input).toHaveAttribute('aria-valuemax', '10');
  });
});

// ── Boundaries ────────────────────────────────────────────────────────────────

describe('QuantitySelector — boundary enforcement', () => {
  it('decrement button is disabled at min', () => {
    renderQty({ value: 1, min: 1 });
    expect(screen.getByRole('button', { name: 'Decrease quantity' })).toBeDisabled();
  });

  it('decrement button is enabled above min', () => {
    renderQty({ value: 2, min: 1 });
    expect(screen.getByRole('button', { name: 'Decrease quantity' })).not.toBeDisabled();
  });

  it('increment button is disabled at max', () => {
    renderQty({ value: 5, max: 5 });
    expect(screen.getByRole('button', { name: 'Increase quantity' })).toBeDisabled();
  });

  it('increment button is enabled below max', () => {
    renderQty({ value: 4, max: 5 });
    expect(screen.getByRole('button', { name: 'Increase quantity' })).not.toBeDisabled();
  });

  it('increment button is enabled when no max provided', () => {
    renderQty({ value: 100 });
    expect(screen.getByRole('button', { name: 'Increase quantity' })).not.toBeDisabled();
  });
});

// ── Interactions ──────────────────────────────────────────────────────────────

describe('QuantitySelector — increment/decrement', () => {
  it('calls onChange with value+1 on increment', () => {
    const onChange = vi.fn();
    renderQty({ value: 2, onChange });
    fireEvent.click(screen.getByRole('button', { name: 'Increase quantity' }));
    expect(onChange).toHaveBeenCalledWith(3);
  });

  it('calls onChange with value-1 on decrement', () => {
    const onChange = vi.fn();
    renderQty({ value: 3, min: 1, onChange });
    fireEvent.click(screen.getByRole('button', { name: 'Decrease quantity' }));
    expect(onChange).toHaveBeenCalledWith(2);
  });

  it('does not go below min on decrement at min', () => {
    const onChange = vi.fn();
    renderQty({ value: 1, min: 1, onChange });
    // Button is disabled so click does nothing
    const btn = screen.getByRole('button', { name: 'Decrease quantity' });
    expect(btn).toBeDisabled();
    fireEvent.click(btn);
    expect(onChange).not.toHaveBeenCalled();
  });

  it('does not go above max on increment at max', () => {
    const onChange = vi.fn();
    renderQty({ value: 5, max: 5, onChange });
    const btn = screen.getByRole('button', { name: 'Increase quantity' });
    expect(btn).toBeDisabled();
    fireEvent.click(btn);
    expect(onChange).not.toHaveBeenCalled();
  });
});

// ── Direct input ──────────────────────────────────────────────────────────────

describe('QuantitySelector — direct input', () => {
  it('calls onChange with parsed value on blur', () => {
    const onChange = vi.fn();
    renderQty({ value: 2, min: 1, max: 10, onChange });
    const input = screen.getByRole('spinbutton');
    fireEvent.change(input, { target: { value: '7' } });
    fireEvent.blur(input);
    expect(onChange).toHaveBeenCalledWith(7);
  });

  it('clamps value to max on blur', () => {
    const onChange = vi.fn();
    renderQty({ value: 2, min: 1, max: 5, onChange });
    const input = screen.getByRole('spinbutton');
    fireEvent.change(input, { target: { value: '99' } });
    fireEvent.blur(input);
    expect(onChange).toHaveBeenCalledWith(5);
  });

  it('clamps value to min on blur with invalid input', () => {
    const onChange = vi.fn();
    renderQty({ value: 2, min: 1, onChange });
    const input = screen.getByRole('spinbutton');
    fireEvent.change(input, { target: { value: '' } });
    fireEvent.blur(input);
    expect(onChange).toHaveBeenCalledWith(1);
  });

  it('rounds fractional input on blur', () => {
    const onChange = vi.fn();
    renderQty({ value: 2, min: 1, onChange });
    const input = screen.getByRole('spinbutton');
    fireEvent.change(input, { target: { value: '3.7' } });
    fireEvent.blur(input);
    expect(onChange).toHaveBeenCalledWith(4);
  });

  it('does not call onChange if clamped value equals current value', () => {
    const onChange = vi.fn();
    renderQty({ value: 2, min: 1, max: 10, onChange });
    const input = screen.getByRole('spinbutton');
    fireEvent.change(input, { target: { value: '2' } });
    fireEvent.blur(input);
    expect(onChange).not.toHaveBeenCalled();
  });
});

// ── Disabled ──────────────────────────────────────────────────────────────────

describe('QuantitySelector — disabled state', () => {
  it('disables both buttons and input when disabled=true', () => {
    renderQty({ disabled: true });
    expect(screen.getByRole('button', { name: 'Decrease quantity' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Increase quantity' })).toBeDisabled();
    expect(screen.getByRole('spinbutton')).toBeDisabled();
  });
});

// ── Touch targets ─────────────────────────────────────────────────────────────

describe('QuantitySelector — touch targets', () => {
  it('decrement button has min-h-[44px]', () => {
    renderQty();
    const btn = screen.getByRole('button', { name: 'Decrease quantity' });
    expect(btn.className).toContain('min-h-[44px]');
  });

  it('increment button has min-h-[44px]', () => {
    renderQty();
    const btn = screen.getByRole('button', { name: 'Increase quantity' });
    expect(btn.className).toContain('min-h-[44px]');
  });
});