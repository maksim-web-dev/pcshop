/**
 * Unit tests for Button component.
 */

import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from '../components/ui/Button';

describe('Button — basic rendering', () => {
  it('renders a <button> element', () => {
    render(<Button variant="primary">Click me</Button>);
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  it('type defaults to "button"', () => {
    render(<Button variant="primary">Click me</Button>);
    expect(screen.getByRole('button')).toHaveAttribute('type', 'button');
  });

  it('type="submit" is applied', () => {
    render(<Button variant="primary" type="submit">Submit</Button>);
    expect(screen.getByRole('button')).toHaveAttribute('type', 'submit');
  });

  it('renders children text', () => {
    render(<Button variant="primary">Add to cart</Button>);
    expect(screen.getByRole('button')).toHaveTextContent('Add to cart');
  });

  it('applies custom aria-label to the button', () => {
    render(<Button variant="primary" aria-label="Custom label">OK</Button>);
    expect(screen.getByRole('button')).toHaveAttribute('aria-label', 'Custom label');
  });
});

describe('Button — variants', () => {
  it('primary variant includes btn-primary class', () => {
    render(<Button variant="primary">Primary</Button>);
    expect(screen.getByRole('button').className).toContain('btn-primary');
  });

  it('secondary variant includes border class', () => {
    render(<Button variant="secondary">Secondary</Button>);
    expect(screen.getByRole('button').className).toContain('border');
  });

  it('ghost variant does not include btn-primary class', () => {
    render(<Button variant="ghost">Ghost</Button>);
    expect(screen.getByRole('button').className).not.toContain('btn-primary');
  });

  it('primary variant retains btn-primary class when disabled (CSS guardian must fire)', () => {
    render(<Button variant="primary" disabled>Disabled</Button>);
    expect(screen.getByRole('button').className).toContain('btn-primary');
  });

  it('primary variant retains btn-primary class when loading', () => {
    render(<Button variant="primary" loading>Loading</Button>);
    expect(screen.getByRole('button').className).toContain('btn-primary');
  });

  it('primary variant uses CTA font classes', () => {
    render(<Button variant="primary">CTA</Button>);
    expect(screen.getByRole('button').className).toContain('font-cta');
    expect(screen.getByRole('button').className).toContain('font-cta-weight');
  });

  it('secondary variant uses body font classes', () => {
    render(<Button variant="secondary">Secondary</Button>);
    expect(screen.getByRole('button').className).toContain('font-body');
    expect(screen.getByRole('button').className).toContain('font-body-weight');
  });
});

describe('Button — sizes', () => {
  it('sm size applies min-h-[44px] class', () => {
    render(<Button variant="primary" size="sm">Small</Button>);
    expect(screen.getByRole('button').className).toContain('min-h-[44px]');
  });

  it('md size applies min-h-[44px] class (default)', () => {
    render(<Button variant="primary" size="md">Medium</Button>);
    expect(screen.getByRole('button').className).toContain('min-h-[44px]');
  });

  it('lg size applies min-h-[48px] class', () => {
    render(<Button variant="primary" size="lg">Large</Button>);
    expect(screen.getByRole('button').className).toContain('min-h-[48px]');
  });
});

describe('Button — icons', () => {
  it('leadingIcon renders before the text', () => {
    render(
      <Button variant="primary" leadingIcon={<svg data-testid="lead-icon" />}>
        Search
      </Button>,
    );
    const button = screen.getByRole('button');
    const icon = screen.getByTestId('lead-icon');
    const text = screen.getByText('Search');
    // Icon is a descendant of button and comes before text in DOM order
    expect(button.contains(icon)).toBe(true);
    expect(icon.compareDocumentPosition(text) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it('trailingIcon renders after the text', () => {
    render(
      <Button variant="primary" trailingIcon={<svg data-testid="trail-icon" />}>
        Next
      </Button>,
    );
    const text = screen.getByText('Next');
    const icon = screen.getByTestId('trail-icon');
    // Text comes before trailing icon in DOM order
    expect(text.compareDocumentPosition(icon) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });
});

describe('Button — click behavior', () => {
  it('onClick fires on click when enabled', () => {
    const handleClick = vi.fn();
    render(<Button variant="primary" onClick={handleClick}>Click</Button>);
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('onClick is NOT fired when disabled=true', () => {
    const handleClick = vi.fn();
    render(<Button variant="primary" disabled onClick={handleClick}>Click</Button>);
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('onClick is NOT fired when loading=true', () => {
    const handleClick = vi.fn();
    render(<Button variant="primary" loading onClick={handleClick}>Click</Button>);
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).not.toHaveBeenCalled();
  });
});

describe('Button — keyboard blocking', () => {
  it('Space key is blocked when disabled', () => {
    const handleClick = vi.fn();
    render(<Button variant="primary" disabled onClick={handleClick}>Click</Button>);
    fireEvent.keyDown(screen.getByRole('button'), { key: ' ' });
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('Enter key is blocked when disabled', () => {
    const handleClick = vi.fn();
    render(<Button variant="primary" disabled onClick={handleClick}>Click</Button>);
    fireEvent.keyDown(screen.getByRole('button'), { key: 'Enter' });
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('Space key is blocked when loading', () => {
    const handleClick = vi.fn();
    render(<Button variant="primary" loading onClick={handleClick}>Click</Button>);
    fireEvent.keyDown(screen.getByRole('button'), { key: ' ' });
    expect(handleClick).not.toHaveBeenCalled();
  });
});

describe('Button — aria attributes', () => {
  it('aria-disabled="true" when disabled=true', () => {
    render(<Button variant="primary" disabled>Disabled</Button>);
    expect(screen.getByRole('button')).toHaveAttribute('aria-disabled', 'true');
  });

  it('aria-disabled="true" when loading=true', () => {
    render(<Button variant="primary" loading>Loading</Button>);
    expect(screen.getByRole('button')).toHaveAttribute('aria-disabled', 'true');
  });

  it('aria-busy="true" when loading=true', () => {
    render(<Button variant="primary" loading>Loading</Button>);
    expect(screen.getByRole('button')).toHaveAttribute('aria-busy', 'true');
  });

  it('aria-disabled is not set when button is active', () => {
    render(<Button variant="primary">Active</Button>);
    expect(screen.getByRole('button')).not.toHaveAttribute('aria-disabled');
  });

  it('aria-busy is not set when not loading', () => {
    render(<Button variant="primary">Active</Button>);
    expect(screen.getByRole('button')).not.toHaveAttribute('aria-busy');
  });
});

describe('Button — loading state', () => {
  it('Spinner is rendered when loading=true', () => {
    render(<Button variant="primary" loading>Save</Button>);
    // Spinner renders a role="status" element, but with aria-hidden=true inside button
    // So we check for aria-hidden="true" on the spinner's wrapper
    const button = screen.getByRole('button');
    const ariaHiddenEl = button.querySelector('[aria-hidden="true"]');
    expect(ariaHiddenEl).toBeInTheDocument();
  });

  it('Spinner inside loading button has aria-hidden="true"', () => {
    render(<Button variant="primary" loading>Save</Button>);
    const button = screen.getByRole('button');
    // The spinner wrapper span should have aria-hidden
    const spinnerWrapper = button.querySelector('span[aria-hidden="true"]');
    expect(spinnerWrapper).toBeInTheDocument();
  });

  it('HTML disabled attribute is NOT set when disabled=true', () => {
    render(<Button variant="primary" disabled>Disabled</Button>);
    // Should use aria-disabled, not HTML disabled
    const button = screen.getByRole('button');
    expect(button).not.toBeDisabled();
  });

  it('type="submit" in loading state does not trigger form onSubmit', () => {
    const handleSubmit = vi.fn((e: React.FormEvent) => e.preventDefault());
    render(
      <form onSubmit={handleSubmit}>
        <Button variant="primary" type="submit" loading>Submit</Button>
      </form>,
    );
    fireEvent.click(screen.getByRole('button'));
    expect(handleSubmit).not.toHaveBeenCalled();
  });
});

describe('Button — loading announcement (Step 39)', () => {
  it('when loading=true, a visually hidden "Loading" text exists in the button', () => {
    render(<Button variant="primary" loading>Save</Button>);
    const button = screen.getByRole('button');
    const srOnly = button.querySelector('.sr-only');
    expect(srOnly).toBeInTheDocument();
    expect(srOnly?.textContent).toBe('Loading');
  });

  it('the existing accessible name (children text) is preserved when loading', () => {
    render(<Button variant="primary" loading>Save</Button>);
    const button = screen.getByRole('button');
    expect(button).toHaveTextContent('Save');
  });

  it('sr-only "Loading" span is not present when not loading', () => {
    render(<Button variant="primary">Save</Button>);
    const button = screen.getByRole('button');
    const srOnly = button.querySelector('.sr-only');
    expect(srOnly).toBeNull();
  });
});