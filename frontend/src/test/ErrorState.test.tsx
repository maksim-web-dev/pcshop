import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ErrorState } from '../components/domain/ErrorState';

// ── Default rendering ─────────────────────────────────────────────────────────

describe('ErrorState — default', () => {
  it('renders default title "Something went wrong"', () => {
    render(<ErrorState />);
    expect(screen.getByRole('heading', { name: 'Something went wrong' })).toBeInTheDocument();
  });

  it('container has role="alert"', () => {
    render(<ErrorState />);
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  it('renders no message by default', () => {
    render(<ErrorState />);
    // Only the heading text, no additional paragraph
    const alert = screen.getByRole('alert');
    const paras = alert.querySelectorAll('p');
    expect(paras).toHaveLength(0);
  });

  it('renders no retry button by default', () => {
    render(<ErrorState />);
    expect(screen.queryByRole('button', { name: 'Try again' })).toBeNull();
  });
});

// ── Custom title ──────────────────────────────────────────────────────────────

describe('ErrorState — custom title', () => {
  it('renders custom title', () => {
    render(<ErrorState title="Failed to load products" />);
    expect(screen.getByRole('heading', { name: 'Failed to load products' })).toBeInTheDocument();
  });
});

// ── Message ───────────────────────────────────────────────────────────────────

describe('ErrorState — message', () => {
  it('renders message when provided', () => {
    render(<ErrorState message="Please try again later." />);
    expect(screen.getByText('Please try again later.')).toBeInTheDocument();
  });

  it('does not render message when not provided', () => {
    render(<ErrorState />);
    const alert = screen.getByRole('alert');
    expect(alert.querySelectorAll('p')).toHaveLength(0);
  });
});

// ── Retry ─────────────────────────────────────────────────────────────────────

describe('ErrorState — retry', () => {
  it('renders retry button when retry is provided', () => {
    render(<ErrorState retry={vi.fn()} />);
    expect(screen.getByRole('button', { name: 'Try again' })).toBeInTheDocument();
  });

  it('calls retry when button is clicked', () => {
    const retry = vi.fn();
    render(<ErrorState retry={retry} />);
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
    expect(retry).toHaveBeenCalledOnce();
  });

  it('does not render retry button when not provided', () => {
    render(<ErrorState />);
    expect(screen.queryByRole('button', { name: 'Try again' })).toBeNull();
  });
});

// ── Error prop (not displayed) ────────────────────────────────────────────────

describe('ErrorState — error prop', () => {
  it('accepts error prop without rendering raw error details', () => {
    const error = new Error('Internal server error: stack trace...');
    const { container } = render(<ErrorState error={error} />);
    expect(container.textContent).not.toContain('Internal server error: stack trace');
  });
});
