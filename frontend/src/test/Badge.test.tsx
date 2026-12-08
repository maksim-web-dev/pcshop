/**
 * Unit tests for Badge component.
 */

import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Badge } from '../components/ui/Badge';

describe('Badge — basic rendering', () => {
  it('renders a <span> element', () => {
    const { container } = render(<Badge label="Test" />);
    expect(container.firstChild?.nodeName).toBe('SPAN');
  });

  it('renders label text', () => {
    render(<Badge label="In stock" />);
    expect(screen.getByText('In stock')).toBeInTheDocument();
  });

  it('label text is accessible (not hidden from AT)', () => {
    render(<Badge label="In stock" />);
    const badge = screen.getByText('In stock');
    expect(badge).not.toHaveAttribute('aria-hidden');
  });
});

describe('Badge — defaults', () => {
  it('default variant is "default" — applies bg-bg-secondary class', () => {
    const { container } = render(<Badge label="Default" />);
    const span = container.firstChild as HTMLElement;
    expect(span.className).toContain('bg-bg-secondary');
  });

  it('default size is "md" — applies px-2.5 and py-1 classes', () => {
    const { container } = render(<Badge label="Default" />);
    const span = container.firstChild as HTMLElement;
    expect(span.className).toContain('px-2.5');
    expect(span.className).toContain('py-1');
  });
});

describe('Badge — variants', () => {
  it('variant="default" applies bg-bg-secondary and text-text-secondary', () => {
    const { container } = render(<Badge label="Default" variant="default" />);
    const span = container.firstChild as HTMLElement;
    expect(span.className).toContain('bg-bg-secondary');
    expect(span.className).toContain('text-text-secondary');
  });

  it('variant="success" applies bg-status-success-bg and text-status-success-fg', () => {
    const { container } = render(<Badge label="Success" variant="success" />);
    const span = container.firstChild as HTMLElement;
    expect(span.className).toContain('bg-status-success-bg');
    expect(span.className).toContain('text-status-success-fg');
  });

  it('variant="warning" applies bg-status-warning-bg and text-status-warning-fg', () => {
    const { container } = render(<Badge label="Warning" variant="warning" />);
    const span = container.firstChild as HTMLElement;
    expect(span.className).toContain('bg-status-warning-bg');
    expect(span.className).toContain('text-status-warning-fg');
  });

  it('variant="error" applies bg-status-error-bg and text-status-error-fg', () => {
    const { container } = render(<Badge label="Error" variant="error" />);
    const span = container.firstChild as HTMLElement;
    expect(span.className).toContain('bg-status-error-bg');
    expect(span.className).toContain('text-status-error-fg');
  });

  it('variant="info" applies bg-status-info-bg and text-status-info-fg', () => {
    const { container } = render(<Badge label="Info" variant="info" />);
    const span = container.firstChild as HTMLElement;
    expect(span.className).toContain('bg-status-info-bg');
    expect(span.className).toContain('text-status-info-fg');
  });
});

describe('Badge — sizes', () => {
  it('size="sm" applies text-body-sm and px-2 and py-0.5', () => {
    const { container } = render(<Badge label="Small" size="sm" />);
    const span = container.firstChild as HTMLElement;
    expect(span.className).toContain('text-body-sm');
    expect(span.className).toContain('px-2');
    expect(span.className).toContain('py-0.5');
  });

  it('size="md" applies text-body-base and px-2.5 and py-1', () => {
    const { container } = render(<Badge label="Medium" size="md" />);
    const span = container.firstChild as HTMLElement;
    expect(span.className).toContain('text-body-base');
    expect(span.className).toContain('px-2.5');
    expect(span.className).toContain('py-1');
  });
});

describe('Badge — non-interactive', () => {
  it('has no role="button"', () => {
    render(<Badge label="Badge" />);
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('has no tabIndex', () => {
    const { container } = render(<Badge label="Badge" />);
    const span = container.firstChild as HTMLElement;
    expect(span).not.toHaveAttribute('tabindex');
  });

  it('has rounded-badge class', () => {
    const { container } = render(<Badge label="Badge" />);
    const span = container.firstChild as HTMLElement;
    expect(span.className).toContain('rounded-badge');
  });
});