/**
 * Unit tests for Input component.
 */

import { describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Input } from '../components/ui/Input';

describe('Input — basic rendering', () => {
  it('renders an <input> element', () => {
    render(<Input id="test" label="Name" value="" onChange={() => undefined} />);
    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });

  it('renders a <label> element', () => {
    render(<Input id="test" label="Name" value="" onChange={() => undefined} />);
    expect(screen.getByText('Name')).toBeInTheDocument();
  });

  it('label is associated with input via htmlFor', () => {
    render(<Input id="my-input" label="Name" value="" onChange={() => undefined} />);
    const label = screen.getByText('Name').closest('label');
    expect(label).toHaveAttribute('for', 'my-input');
  });

  it('type defaults to "text"', () => {
    render(<Input id="test" label="Name" value="" onChange={() => undefined} />);
    expect(screen.getByRole('textbox')).toHaveAttribute('type', 'text');
  });

  it('type="email" is applied', () => {
    render(<Input id="test" label="Email" value="" onChange={() => undefined} type="email" />);
    expect(screen.getByRole('textbox')).toHaveAttribute('type', 'email');
  });

  it('placeholder is applied', () => {
    render(<Input id="test" label="Name" value="" onChange={() => undefined} placeholder="Enter name" />);
    expect(screen.getByRole('textbox')).toHaveAttribute('placeholder', 'Enter name');
  });

  it('value is rendered in the input', () => {
    render(<Input id="test" label="Name" value="John" onChange={() => undefined} />);
    expect(screen.getByRole('textbox')).toHaveValue('John');
  });
});

describe('Input — onChange', () => {
  it('calls onChange with new value when user types', () => {
    const handleChange = vi.fn();
    render(<Input id="test" label="Name" value="" onChange={handleChange} />);
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Alice' } });
    expect(handleChange).toHaveBeenCalledWith('Alice');
  });
});

describe('Input — disabled state', () => {
  it('native disabled attribute is set when disabled=true', () => {
    render(<Input id="test" label="Name" value="" onChange={() => undefined} disabled />);
    expect(screen.getByRole('textbox')).toBeDisabled();
  });

  it('disabled input is not in the focus order', () => {
    render(<Input id="test" label="Name" value="" onChange={() => undefined} disabled />);
    // Native disabled removes from tab order
    expect(screen.getByRole('textbox')).toBeDisabled();
  });
});

describe('Input — required', () => {
  it('required attribute is set on the input', () => {
    render(<Input id="test" label="Name" value="" onChange={() => undefined} required />);
    expect(screen.getByRole('textbox')).toBeRequired();
  });

  it('renders visual asterisk when required (aria-hidden)', () => {
    render(<Input id="test" label="Name" value="" onChange={() => undefined} required />);
    const asterisk = document.querySelector('[aria-hidden="true"]');
    expect(asterisk).toBeInTheDocument();
    expect(asterisk?.textContent).toContain('*');
  });
});

describe('Input — helper text', () => {
  it('renders helper text when provided and no error', () => {
    render(
      <Input id="test" label="Email" value="" onChange={() => undefined} helperText="We will not spam you." />,
    );
    expect(screen.getByText('We will not spam you.')).toBeInTheDocument();
  });

  it('helper text has correct id for aria-describedby', () => {
    render(
      <Input id="my-email" label="Email" value="" onChange={() => undefined} helperText="Helper text" />,
    );
    const helper = screen.getByText('Helper text');
    expect(helper).toHaveAttribute('id', 'my-email-helper');
  });

  it('input has aria-describedby pointing to helper id', () => {
    render(
      <Input id="my-email" label="Email" value="" onChange={() => undefined} helperText="Helper text" />,
    );
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-describedby', 'my-email-helper');
  });

  it('helper text is hidden when error is present', () => {
    render(
      <Input
        id="test"
        label="Email"
        value=""
        onChange={() => undefined}
        helperText="Helper text"
        error="Invalid email"
      />,
    );
    expect(screen.queryByText('Helper text')).not.toBeInTheDocument();
  });
});

describe('Input — error state', () => {
  it('renders error message when error prop is set', () => {
    render(<Input id="test" label="Email" value="" onChange={() => undefined} error="Invalid email" />);
    expect(screen.getByText('Invalid email')).toBeInTheDocument();
  });

  it('error element has role="alert"', () => {
    render(<Input id="test" label="Email" value="" onChange={() => undefined} error="Invalid email" />);
    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByRole('alert')).toHaveTextContent('Invalid email');
  });

  it('error element has correct id', () => {
    render(<Input id="my-email" label="Email" value="" onChange={() => undefined} error="Invalid" />);
    const error = screen.getByRole('alert');
    expect(error).toHaveAttribute('id', 'my-email-error');
  });

  it('input has aria-invalid="true" when error is set', () => {
    render(<Input id="test" label="Email" value="" onChange={() => undefined} error="Invalid" />);
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
  });

  it('input does not have aria-invalid when no error', () => {
    render(<Input id="test" label="Email" value="" onChange={() => undefined} />);
    expect(screen.getByRole('textbox')).not.toHaveAttribute('aria-invalid');
  });

  it('input aria-describedby points to error id when error is set', () => {
    render(<Input id="my-email" label="Email" value="" onChange={() => undefined} error="Invalid" />);
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-describedby', 'my-email-error');
  });
});

describe('Input — icons', () => {
  it('renders leading icon when provided', () => {
    render(
      <Input
        id="test"
        label="Search"
        value=""
        onChange={() => undefined}
        leadingIcon={<svg data-testid="lead-icon" />}
      />,
    );
    expect(screen.getByTestId('lead-icon')).toBeInTheDocument();
  });

  it('renders trailing icon when provided', () => {
    render(
      <Input
        id="test"
        label="Search"
        value=""
        onChange={() => undefined}
        trailingIcon={<svg data-testid="trail-icon" />}
      />,
    );
    expect(screen.getByTestId('trail-icon')).toBeInTheDocument();
  });

  it('icon wrappers are aria-hidden', () => {
    render(
      <Input
        id="test"
        label="Search"
        value=""
        onChange={() => undefined}
        leadingIcon={<svg />}
        trailingIcon={<svg />}
      />,
    );
    const hiddenSpans = document.querySelectorAll('span[aria-hidden="true"]');
    expect(hiddenSpans.length).toBeGreaterThanOrEqual(2);
  });
});

describe('Input — maxLength', () => {
  it('maxLength is applied to the input', () => {
    render(<Input id="test" label="Name" value="" onChange={() => undefined} maxLength={50} />);
    expect(screen.getByRole('textbox')).toHaveAttribute('maxlength', '50');
  });
});

describe('Input — external aria-describedby', () => {
  it('merges external aria-describedby with generated ids', () => {
    render(
      <Input
        id="my-input"
        label="Name"
        value=""
        onChange={() => undefined}
        helperText="Hint text"
        aria-describedby="external-hint"
      />,
    );
    const input = screen.getByRole('textbox');
    const describedBy = input.getAttribute('aria-describedby') ?? '';
    expect(describedBy).toContain('external-hint');
    expect(describedBy).toContain('my-input-helper');
  });
});