/**
 * Unit tests for IconButton component.
 */

import { describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { IconButton } from '../components/ui/IconButton';

const TestIcon = () => <svg data-testid="test-icon" />;

describe('IconButton — basic rendering', () => {
  it('renders a <button> element', () => {
    render(<IconButton aria-label="Close" icon={<TestIcon />} />);
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  it('aria-label is applied to the button', () => {
    render(<IconButton aria-label="Open menu" icon={<TestIcon />} />);
    expect(screen.getByRole('button')).toHaveAttribute('aria-label', 'Open menu');
  });

  it('icon is wrapped in an aria-hidden span', () => {
    render(<IconButton aria-label="Close" icon={<TestIcon />} />);
    const button = screen.getByRole('button');
    const iconWrapper = button.querySelector('span[aria-hidden="true"]');
    expect(iconWrapper).toBeInTheDocument();
    expect(iconWrapper?.querySelector('[data-testid="test-icon"]')).toBeInTheDocument();
  });

  it('type defaults to "button"', () => {
    render(<IconButton aria-label="Submit" icon={<TestIcon />} />);
    expect(screen.getByRole('button')).toHaveAttribute('type', 'button');
  });

  it('custom type is applied', () => {
    render(<IconButton aria-label="Submit" icon={<TestIcon />} type="submit" />);
    expect(screen.getByRole('button')).toHaveAttribute('type', 'submit');
  });
});

describe('IconButton — variants', () => {
  it('default variant applies bg-bg-elevated class', () => {
    render(<IconButton aria-label="Close" icon={<TestIcon />} variant="default" />);
    expect(screen.getByRole('button').className).toContain('bg-bg-elevated');
  });

  it('ghost variant applies bg-transparent class', () => {
    render(<IconButton aria-label="Close" icon={<TestIcon />} variant="ghost" />);
    expect(screen.getByRole('button').className).toContain('bg-transparent');
  });
});

describe('IconButton — sizes', () => {
  it('sm size applies min-h-[44px] class', () => {
    render(<IconButton aria-label="Close" icon={<TestIcon />} size="sm" />);
    expect(screen.getByRole('button').className).toContain('min-h-[44px]');
  });

  it('md size applies min-h-[44px] class (default)', () => {
    render(<IconButton aria-label="Close" icon={<TestIcon />} size="md" />);
    expect(screen.getByRole('button').className).toContain('min-h-[44px]');
  });

  it('lg size applies min-h-[48px] class', () => {
    render(<IconButton aria-label="Close" icon={<TestIcon />} size="lg" />);
    expect(screen.getByRole('button').className).toContain('min-h-[48px]');
  });
});

describe('IconButton — click behavior', () => {
  it('onClick fires on click when enabled', () => {
    const handleClick = vi.fn();
    render(<IconButton aria-label="Close" icon={<TestIcon />} onClick={handleClick} />);
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('onClick is NOT fired when disabled (HTML disabled prevents it)', () => {
    const handleClick = vi.fn();
    render(<IconButton aria-label="Close" icon={<TestIcon />} disabled onClick={handleClick} />);
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).not.toHaveBeenCalled();
  });
});

describe('IconButton — disabled state', () => {
  it('HTML disabled attribute IS set when disabled=true', () => {
    render(<IconButton aria-label="Close" icon={<TestIcon />} disabled />);
    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('HTML disabled attribute is NOT set when enabled', () => {
    render(<IconButton aria-label="Close" icon={<TestIcon />} />);
    expect(screen.getByRole('button')).not.toBeDisabled();
  });
});

describe('IconButton — ARIA attributes', () => {
  it('aria-expanded={true} is set on the button', () => {
    render(<IconButton aria-label="Open panel" icon={<TestIcon />} aria-expanded={true} />);
    expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'true');
  });

  it('aria-expanded={false} is set on the button', () => {
    render(<IconButton aria-label="Open panel" icon={<TestIcon />} aria-expanded={false} />);
    expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'false');
  });

  it('aria-controls is set on the button', () => {
    render(<IconButton aria-label="Toggle panel" icon={<TestIcon />} aria-controls="my-panel" />);
    expect(screen.getByRole('button')).toHaveAttribute('aria-controls', 'my-panel');
  });
});

describe('IconButton — touch target size', () => {
  it('sm size has min-w-[44px] class for adequate touch target', () => {
    render(<IconButton aria-label="Close" icon={<TestIcon />} size="sm" />);
    expect(screen.getByRole('button').className).toContain('min-w-[44px]');
  });

  it('md size has min-w-[44px] class for adequate touch target', () => {
    render(<IconButton aria-label="Close" icon={<TestIcon />} size="md" />);
    expect(screen.getByRole('button').className).toContain('min-w-[44px]');
  });
});