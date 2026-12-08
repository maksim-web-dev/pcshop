/**
 * Unit tests for Dialog component.
 */

import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Dialog } from '../components/ui/Dialog';

// ── Rendering ─────────────────────────────────────────────────────────────────

describe('Dialog — closed state', () => {
  it('renders nothing when open=false', () => {
    const { container } = render(
      <Dialog open={false} onClose={() => undefined} title="Test">
        <p>Body</p>
      </Dialog>,
    );
    expect(container).toBeEmptyDOMElement();
  });
});

describe('Dialog — open state', () => {
  it('renders dialog when open=true', () => {
    render(
      <Dialog open={true} onClose={() => undefined} title="My Dialog">
        <p>Content</p>
      </Dialog>,
    );
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('has aria-modal="true"', () => {
    render(
      <Dialog open={true} onClose={() => undefined} title="My Dialog">
        <p>Content</p>
      </Dialog>,
    );
    expect(screen.getByRole('dialog')).toHaveAttribute('aria-modal', 'true');
  });

  it('has aria-labelledby pointing to the title element', () => {
    render(
      <Dialog open={true} onClose={() => undefined} title="My Dialog">
        <p>Content</p>
      </Dialog>,
    );
    const dialog = screen.getByRole('dialog');
    const labelledById = dialog.getAttribute('aria-labelledby');
    expect(labelledById).toBeTruthy();
    const titleEl = document.getElementById(labelledById!);
    expect(titleEl).toBeInTheDocument();
    expect(titleEl?.textContent).toBe('My Dialog');
  });

  it('renders the title text', () => {
    render(
      <Dialog open={true} onClose={() => undefined} title="Confirm Delete">
        <p>Content</p>
      </Dialog>,
    );
    expect(screen.getByText('Confirm Delete')).toBeInTheDocument();
  });

  it('renders children content', () => {
    render(
      <Dialog open={true} onClose={() => undefined} title="Test">
        <p data-testid="body-content">Dialog body text</p>
      </Dialog>,
    );
    expect(screen.getByTestId('body-content')).toBeInTheDocument();
    expect(screen.getByText('Dialog body text')).toBeInTheDocument();
  });

  it('renders actions footer when actions prop is provided', () => {
    render(
      <Dialog
        open={true}
        onClose={() => undefined}
        title="Test"
        actions={<button data-testid="ok-btn">OK</button>}
      >
        <p>Content</p>
      </Dialog>,
    );
    expect(screen.getByTestId('ok-btn')).toBeInTheDocument();
  });

  it('does NOT render footer when actions prop is omitted', () => {
    render(
      <Dialog open={true} onClose={() => undefined} title="Test">
        <p>Content</p>
      </Dialog>,
    );
    // No footer element with action buttons visible other than close button
    // The close button is in the header, not the footer
    const dialog = screen.getByRole('dialog');
    // Count footer-like containers — no second button row should exist
    const allButtons = dialog.querySelectorAll('button');
    // Only the close button in the header
    expect(allButtons).toHaveLength(1);
  });

  it('passes aria-describedby through to the dialog element', () => {
    render(
      <Dialog
        open={true}
        onClose={() => undefined}
        title="Test"
        aria-describedby="desc-id"
      >
        <p id="desc-id">Description content</p>
      </Dialog>,
    );
    expect(screen.getByRole('dialog')).toHaveAttribute('aria-describedby', 'desc-id');
  });
});

// ── Close button ──────────────────────────────────────────────────────────────

describe('Dialog — close button', () => {
  it('close button click fires onClose', () => {
    const handleClose = vi.fn();
    render(
      <Dialog open={true} onClose={handleClose} title="Test">
        <p>Content</p>
      </Dialog>,
    );
    const closeBtn = screen.getByRole('button', { name: /close dialog/i });
    fireEvent.click(closeBtn);
    expect(handleClose).toHaveBeenCalledTimes(1);
  });
});

// ── Keyboard ──────────────────────────────────────────────────────────────────

describe('Dialog — keyboard', () => {
  it('Escape key fires onClose', () => {
    const handleClose = vi.fn();
    render(
      <Dialog open={true} onClose={handleClose} title="Test">
        <p>Content</p>
      </Dialog>,
    );
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(handleClose).toHaveBeenCalledTimes(1);
  });
});

// ── Backdrop click ────────────────────────────────────────────────────────────

describe('Dialog — backdrop interaction', () => {
  it('backdrop click fires onClose', () => {
    const handleClose = vi.fn();
    const { container } = render(
      <Dialog open={true} onClose={handleClose} title="Test">
        <p>Content</p>
      </Dialog>,
    );
    // The outer wrapper (fixed inset-0 overlay) has the onClick handler.
    // The decorative backdrop layer is a child with aria-hidden="true".
    // We click the outer wrapper to simulate backdrop click.
    const wrapper = document.querySelector('.fixed.inset-0.z-modal') as HTMLElement;
    expect(wrapper).toBeInTheDocument();
    fireEvent.click(wrapper);
    expect(handleClose).toHaveBeenCalledTimes(1);
    // Suppress unused variable warning
    void container;
  });

  it('panel click does NOT fire onClose', () => {
    const handleClose = vi.fn();
    render(
      <Dialog open={true} onClose={handleClose} title="Test">
        <p>Content</p>
      </Dialog>,
    );
    fireEvent.click(screen.getByRole('dialog'));
    expect(handleClose).not.toHaveBeenCalled();
  });
});

// ── Size variants ─────────────────────────────────────────────────────────────

describe('Dialog — size variants', () => {
  it('size="sm" sets maxWidth to 320px', () => {
    render(
      <Dialog open={true} onClose={() => undefined} title="Test" size="sm">
        <p>Content</p>
      </Dialog>,
    );
    const panel = screen.getByRole('dialog');
    expect(panel.style.maxWidth).toBe('320px');
  });

  it('size="md" sets maxWidth to var(--dialog-max-width) token', () => {
    render(
      <Dialog open={true} onClose={() => undefined} title="Test" size="md">
        <p>Content</p>
      </Dialog>,
    );
    const panel = screen.getByRole('dialog');
    expect(panel.style.maxWidth).toBe('var(--dialog-max-width)');
  });

  it('default size (no size prop) sets maxWidth to var(--dialog-max-width) token', () => {
    render(
      <Dialog open={true} onClose={() => undefined} title="Test">
        <p>Content</p>
      </Dialog>,
    );
    const panel = screen.getByRole('dialog');
    expect(panel.style.maxWidth).toBe('var(--dialog-max-width)');
  });

  it('size="lg" sets maxWidth to 640px', () => {
    render(
      <Dialog open={true} onClose={() => undefined} title="Test" size="lg">
        <p>Content</p>
      </Dialog>,
    );
    const panel = screen.getByRole('dialog');
    expect(panel.style.maxWidth).toBe('640px');
  });
});

// ── Portal rendering ──────────────────────────────────────────────────────────

describe('Dialog — portal rendering', () => {
  it('dialog is rendered in document.body (portal), not inside test container', () => {
    const { container } = render(
      <Dialog open={true} onClose={() => undefined} title="Portaled">
        <p>Content</p>
      </Dialog>,
    );
    // The test container itself should be empty (dialog is portaled to body)
    expect(container).toBeEmptyDOMElement();
    // But the dialog is findable in the document
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });
});

// ── Cleanup ───────────────────────────────────────────────────────────────────

describe('Dialog — cleanup', () => {
  beforeEach(() => {
    document.body.style.overflow = '';
  });

  it('sets body overflow to hidden when open', () => {
    render(
      <Dialog open={true} onClose={() => undefined} title="Test">
        <p>Content</p>
      </Dialog>,
    );
    expect(document.body.style.overflow).toBe('hidden');
  });
});