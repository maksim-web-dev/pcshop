/**
 * Unit tests for CartBadge component.
 */

import { describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CartBadge } from '../components/app-shell/CartBadge';

// ── Rendering ─────────────────────────────────────────────────────────────────

describe('CartBadge — aria-label', () => {
  it('aria-label is plural for count > 1', () => {
    render(<CartBadge count={3} onClick={vi.fn()} />);
    expect(screen.getByRole('button', { name: 'Cart, 3 items' })).toBeInTheDocument();
  });

  it('aria-label is singular for count=1', () => {
    render(<CartBadge count={1} onClick={vi.fn()} />);
    expect(screen.getByRole('button', { name: 'Cart, 1 item' })).toBeInTheDocument();
  });

  it('aria-label is plural for count=0', () => {
    render(<CartBadge count={0} onClick={vi.fn()} />);
    expect(screen.getByRole('button', { name: 'Cart, 0 items' })).toBeInTheDocument();
  });
});

describe('CartBadge — badge visibility', () => {
  it('no badge count visible when count=0', () => {
    render(<CartBadge count={0} onClick={vi.fn()} />);
    // Count of zero should not appear as a visible badge text
    expect(screen.queryByText('0')).not.toBeInTheDocument();
  });

  it('badge shows count when count > 0', () => {
    render(<CartBadge count={5} onClick={vi.fn()} />);
    expect(screen.getByText('5')).toBeInTheDocument();
  });

  it('shows 99+ when count is exactly 100', () => {
    render(<CartBadge count={100} onClick={vi.fn()} />);
    expect(screen.getByText('99+')).toBeInTheDocument();
  });

  it('shows 99+ when count is well above 99', () => {
    render(<CartBadge count={999} onClick={vi.fn()} />);
    expect(screen.getByText('99+')).toBeInTheDocument();
  });

  it('shows exact count when count=99', () => {
    render(<CartBadge count={99} onClick={vi.fn()} />);
    expect(screen.getByText('99')).toBeInTheDocument();
  });

  it('badge span has aria-hidden="true"', () => {
    const { container } = render(<CartBadge count={3} onClick={vi.fn()} />);
    // Badge is a span with absolute positioning (class includes "absolute")
    const badgeSpan = container.querySelector('span.absolute');
    expect(badgeSpan).toBeInTheDocument();
    expect(badgeSpan).toHaveAttribute('aria-hidden', 'true');
  });
});

describe('CartBadge — interaction', () => {
  it('fires onClick when button is clicked', () => {
    const handleClick = vi.fn();
    render(<CartBadge count={2} onClick={handleClick} />);
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('fires onClick when count is 0', () => {
    const handleClick = vi.fn();
    render(<CartBadge count={0} onClick={handleClick} />);
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});