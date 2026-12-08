/**
 * Unit tests for Spinner component.
 */

import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Spinner } from '../components/ui/Spinner';

describe('Spinner — default rendering', () => {
  it('renders with role="status" by default', () => {
    render(<Spinner />);
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('default label text "Loading" is in the status element', () => {
    render(<Spinner />);
    expect(screen.getByRole('status')).toHaveTextContent('Loading');
  });

  it('custom aria-label text is in the status element', () => {
    render(<Spinner aria-label="Fetching data" />);
    expect(screen.getByRole('status')).toHaveTextContent('Fetching data');
  });

  it('visually hidden span contains the aria-label text', () => {
    render(<Spinner aria-label="Please wait" />);
    // The visually hidden span is inside the status element
    const container = screen.getByRole('status');
    expect(container.textContent).toContain('Please wait');
  });
});

describe('Spinner — aria-hidden prop', () => {
  it('aria-hidden={true} removes role (no status role in DOM)', () => {
    render(<Spinner aria-hidden={true} />);
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('aria-hidden={true} sets aria-hidden="true" on wrapper', () => {
    const { container } = render(<Spinner aria-hidden={true} />);
    // The root span should have aria-hidden="true"
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper).toHaveAttribute('aria-hidden', 'true');
  });

  it('aria-hidden={true} omits the visually hidden label span', () => {
    const { container } = render(<Spinner aria-hidden={true} />);
    // No text content in the wrapper when aria-hidden
    expect(container.textContent).toBe('');
  });
});

describe('Spinner — sizes', () => {
  it('sm size applies w-4 h-4 class', () => {
    const { container } = render(<Spinner size="sm" />);
    const spinnerDiv = container.querySelector('.w-4.h-4');
    expect(spinnerDiv).toBeInTheDocument();
  });

  it('md size applies w-6 h-6 class (default)', () => {
    const { container } = render(<Spinner size="md" />);
    const spinnerDiv = container.querySelector('.w-6.h-6');
    expect(spinnerDiv).toBeInTheDocument();
  });

  it('lg size applies w-8 h-8 class', () => {
    const { container } = render(<Spinner size="lg" />);
    const spinnerDiv = container.querySelector('.w-8.h-8');
    expect(spinnerDiv).toBeInTheDocument();
  });
});

describe('Spinner — inline variant', () => {
  it('inline variant (default) renders a span wrapper', () => {
    const { container } = render(<Spinner variant="inline" />);
    expect(container.firstChild?.nodeName).toBe('SPAN');
  });

  it('inline variant does not render a fixed overlay container', () => {
    const { container } = render(<Spinner variant="inline" />);
    // No fixed/inset classes on inline variant
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper.className).not.toContain('fixed');
    expect(wrapper.className).not.toContain('inset-0');
  });
});

describe('Spinner — overlay variant', () => {
  it('overlay variant renders a div wrapper with fixed positioning class', () => {
    const { container } = render(<Spinner variant="overlay" />);
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper.nodeName).toBe('DIV');
    expect(wrapper.className).toContain('fixed');
  });

  it('overlay variant has role="status"', () => {
    render(<Spinner variant="overlay" />);
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('overlay variant visually hidden span contains label', () => {
    render(<Spinner variant="overlay" aria-label="Loading page" />);
    const container = screen.getByRole('status');
    expect(container.textContent).toContain('Loading page');
  });
});