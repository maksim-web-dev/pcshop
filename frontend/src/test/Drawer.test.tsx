/**
 * Unit tests for Drawer component.
 */

import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Drawer } from '../components/ui/Drawer';

// ── Rendering ─────────────────────────────────────────────────────────────────

describe('Drawer — closed state', () => {
  it('renders nothing when open=false', () => {
    const { container } = render(
      <Drawer open={false} onClose={() => undefined} title="Test">
        <p>Body</p>
      </Drawer>,
    );
    expect(container).toBeEmptyDOMElement();
  });
});

describe('Drawer — open state', () => {
  it('renders dialog when open=true', () => {
    render(
      <Drawer open={true} onClose={() => undefined} title="My Drawer">
        <p>Content</p>
      </Drawer>,
    );
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('has role="dialog"', () => {
    render(
      <Drawer open={true} onClose={() => undefined} title="My Drawer">
        <p>Content</p>
      </Drawer>,
    );
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('has aria-modal="true"', () => {
    render(
      <Drawer open={true} onClose={() => undefined} title="My Drawer">
        <p>Content</p>
      </Drawer>,
    );
    expect(screen.getByRole('dialog')).toHaveAttribute('aria-modal', 'true');
  });

  it('has aria-labelledby pointing to the title element', () => {
    render(
      <Drawer open={true} onClose={() => undefined} title="Navigation">
        <p>Content</p>
      </Drawer>,
    );
    const dialog = screen.getByRole('dialog');
    const labelledById = dialog.getAttribute('aria-labelledby');
    expect(labelledById).toBeTruthy();
    const titleEl = document.getElementById(labelledById!);
    expect(titleEl).toBeInTheDocument();
    expect(titleEl?.textContent).toBe('Navigation');
  });

  it('renders the title text', () => {
    render(
      <Drawer open={true} onClose={() => undefined} title="Filters">
        <p>Content</p>
      </Drawer>,
    );
    expect(screen.getByText('Filters')).toBeInTheDocument();
  });

  it('renders children content', () => {
    render(
      <Drawer open={true} onClose={() => undefined} title="Test">
        <p data-testid="drawer-body">Drawer body content</p>
      </Drawer>,
    );
    expect(screen.getByTestId('drawer-body')).toBeInTheDocument();
  });
});

// ── Side positioning ──────────────────────────────────────────────────────────

describe('Drawer — side positioning', () => {
  it('right drawer panel has right-0 positioning class', () => {
    render(
      <Drawer open={true} onClose={() => undefined} side="right" title="Right">
        <p>Content</p>
      </Drawer>,
    );
    const panel = screen.getByRole('dialog');
    expect(panel.className).toContain('right-0');
  });

  it('left drawer panel has left-0 positioning class', () => {
    render(
      <Drawer open={true} onClose={() => undefined} side="left" title="Left">
        <p>Content</p>
      </Drawer>,
    );
    const panel = screen.getByRole('dialog');
    expect(panel.className).toContain('left-0');
  });

  it('default side is right (right-0 class applied when no side prop)', () => {
    render(
      <Drawer open={true} onClose={() => undefined} title="Default">
        <p>Content</p>
      </Drawer>,
    );
    const panel = screen.getByRole('dialog');
    expect(panel.className).toContain('right-0');
  });
});

// ── Keyboard ──────────────────────────────────────────────────────────────────

describe('Drawer — keyboard', () => {
  it('Escape key fires onClose', () => {
    const handleClose = vi.fn();
    render(
      <Drawer open={true} onClose={handleClose} title="Test">
        <p>Content</p>
      </Drawer>,
    );
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(handleClose).toHaveBeenCalledTimes(1);
  });
});

// ── Backdrop interaction ──────────────────────────────────────────────────────

describe('Drawer — backdrop interaction', () => {
  it('backdrop click fires onClose', () => {
    const handleClose = vi.fn();
    const { container } = render(
      <Drawer open={true} onClose={handleClose} title="Test">
        <p>Content</p>
      </Drawer>,
    );
    // The outer wrapper (fixed inset-0 overlay) has the onClick handler.
    const wrapper = document.querySelector('.fixed.inset-0.z-modal') as HTMLElement;
    expect(wrapper).toBeInTheDocument();
    fireEvent.click(wrapper);
    expect(handleClose).toHaveBeenCalledTimes(1);
    void container;
  });

  it('panel click does NOT fire onClose', () => {
    const handleClose = vi.fn();
    render(
      <Drawer open={true} onClose={handleClose} title="Test">
        <p>Content</p>
      </Drawer>,
    );
    fireEvent.click(screen.getByRole('dialog'));
    expect(handleClose).not.toHaveBeenCalled();
  });
});

// ── Close button ──────────────────────────────────────────────────────────────

describe('Drawer — close button', () => {
  it('close button click fires onClose', () => {
    const handleClose = vi.fn();
    render(
      <Drawer open={true} onClose={handleClose} title="Test">
        <p>Content</p>
      </Drawer>,
    );
    const closeBtn = screen.getByRole('button', { name: /close drawer/i });
    fireEvent.click(closeBtn);
    expect(handleClose).toHaveBeenCalledTimes(1);
  });
});

// ── Portal rendering ──────────────────────────────────────────────────────────

describe('Drawer — portal rendering', () => {
  it('drawer is rendered in document.body (portal), not inside test container', () => {
    const { container } = render(
      <Drawer open={true} onClose={() => undefined} title="Portaled">
        <p>Content</p>
      </Drawer>,
    );
    expect(container).toBeEmptyDOMElement();
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });
});

// ── Footer slot ───────────────────────────────────────────────────────────────

describe('Drawer — footer slot', () => {
  it('renders footer content when footer prop is provided', () => {
    render(
      <Drawer open={true} onClose={() => undefined} title="Test" footer={<button>Apply</button>}>
        <p>Body</p>
      </Drawer>,
    );
    expect(screen.getByRole('button', { name: 'Apply' })).toBeInTheDocument();
  });

  it('does not render footer area when footer prop is omitted', () => {
    render(
      <Drawer open={true} onClose={() => undefined} title="Test">
        <p>Body</p>
      </Drawer>,
    );
    // Only close drawer button is present (no footer button)
    const buttons = screen.getAllByRole('button');
    expect(buttons).toHaveLength(1);
    expect(buttons[0]).toHaveAttribute('aria-label', 'Close drawer');
  });
});

// ── Cleanup ───────────────────────────────────────────────────────────────────

describe('Drawer — cleanup', () => {
  beforeEach(() => {
    document.body.style.overflow = '';
  });

  it('sets body overflow to hidden when open', () => {
    render(
      <Drawer open={true} onClose={() => undefined} title="Test">
        <p>Content</p>
      </Drawer>,
    );
    expect(document.body.style.overflow).toBe('hidden');
  });
});