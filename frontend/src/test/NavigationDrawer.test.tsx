import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { NavigationDrawer } from '../components/app-shell/NavigationDrawer';

// ── matchMedia mock ───────────────────────────────────────────────────────────

type MQListener = (e: MediaQueryListEvent) => void;

function makeMockMatchMedia(matches: boolean) {
  const listeners: MQListener[] = [];
  const mq = {
    matches,
    addEventListener: (_: string, fn: MQListener) => { listeners.push(fn); },
    removeEventListener: (_: string, fn: MQListener) => {
      const idx = listeners.indexOf(fn);
      if (idx !== -1) listeners.splice(idx, 1);
    },
    _trigger: (newMatches: boolean) => {
      listeners.forEach((fn) => fn({ matches: newMatches } as MediaQueryListEvent));
    },
  };
  return mq;
}

let mockMQ = makeMockMatchMedia(false);

beforeEach(() => {
  mockMQ = makeMockMatchMedia(false);
  window.matchMedia = vi.fn().mockReturnValue(mockMQ);
});

afterEach(() => {
  vi.restoreAllMocks();
});

// ── Props ─────────────────────────────────────────────────────────────────────

const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'Catalog', href: '/catalog' },
];

const defaultProps = {
  open: true,
  onClose: vi.fn(),
  items: NAV_ITEMS,
  currentPath: '/',
  currentTheme: 'professional' as const,
  onThemeChange: vi.fn(),
};

// ── Closed state ──────────────────────────────────────────────────────────────

describe('NavigationDrawer — closed state', () => {
  it('renders nothing when open=false', () => {
    const { container } = render(<NavigationDrawer {...defaultProps} open={false} />);
    expect(container).toBeEmptyDOMElement();
  });
});

// ── Open state ────────────────────────────────────────────────────────────────

describe('NavigationDrawer — open state', () => {
  it('renders a dialog when open=true', () => {
    render(<NavigationDrawer {...defaultProps} />);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('dialog has aria-modal="true"', () => {
    render(<NavigationDrawer {...defaultProps} />);
    expect(screen.getByRole('dialog')).toHaveAttribute('aria-modal', 'true');
  });

  it('renders "Menu" as the title', () => {
    render(<NavigationDrawer {...defaultProps} />);
    expect(screen.getByText('Menu')).toBeInTheDocument();
  });

  it('renders Navigation with provided items', () => {
    render(<NavigationDrawer {...defaultProps} />);
    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Catalog' })).toBeInTheDocument();
  });

  it('renders ThemeSwitcher listbox inside drawer', () => {
    render(<NavigationDrawer {...defaultProps} />);
    expect(screen.getByRole('listbox', { name: 'Select theme' })).toBeInTheDocument();
  });

  it('renders "Theme" label above ThemeSwitcher', () => {
    render(<NavigationDrawer {...defaultProps} />);
    expect(screen.getByText('Theme')).toBeInTheDocument();
  });
});

// ── Active route forwarding ───────────────────────────────────────────────────

describe('NavigationDrawer — active route', () => {
  it('passes currentPath to Navigation (catalog active)', () => {
    render(<NavigationDrawer {...defaultProps} currentPath="/catalog" />);
    expect(screen.getByRole('link', { name: 'Catalog' })).toHaveAttribute('aria-current', 'page');
  });

  it('passes currentPath to Navigation (home active)', () => {
    render(<NavigationDrawer {...defaultProps} currentPath="/" />);
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page');
  });
});

// ── Dismissal ─────────────────────────────────────────────────────────────────

describe('NavigationDrawer — dismissal', () => {
  it('calls onClose when Escape key is pressed', () => {
    const onClose = vi.fn();
    render(<NavigationDrawer {...defaultProps} onClose={onClose} />);
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('calls onClose when close button is clicked', () => {
    const onClose = vi.fn();
    render(<NavigationDrawer {...defaultProps} onClose={onClose} />);
    fireEvent.click(screen.getByRole('button', { name: 'Close drawer' }));
    expect(onClose).toHaveBeenCalledOnce();
  });
});

// ── Desktop auto-close ────────────────────────────────────────────────────────

describe('NavigationDrawer — desktop auto-close', () => {
  it('calls onClose immediately when mounted open on desktop viewport', () => {
    const onClose = vi.fn();
    const desktopMQ = makeMockMatchMedia(true);
    window.matchMedia = vi.fn().mockReturnValue(desktopMQ);
    render(<NavigationDrawer {...defaultProps} open={true} onClose={onClose} />);
    expect(onClose).toHaveBeenCalled();
  });

  it('calls onClose when viewport expands to desktop while open', () => {
    const onClose = vi.fn();
    render(<NavigationDrawer {...defaultProps} open={true} onClose={onClose} />);
    act(() => { mockMQ._trigger(true); });
    expect(onClose).toHaveBeenCalled();
  });

  it('does not call onClose when viewport expands to desktop while closed', () => {
    const onClose = vi.fn();
    render(<NavigationDrawer {...defaultProps} open={false} onClose={onClose} />);
    act(() => { mockMQ._trigger(true); });
    expect(onClose).not.toHaveBeenCalled();
  });
});

// ── data-theme ────────────────────────────────────────────────────────────────

describe('NavigationDrawer — data-theme', () => {
  it('outer drawer container has data-theme from currentTheme', () => {
    render(<NavigationDrawer {...defaultProps} currentTheme="gaming" />);
    const outerWrapper = document.body.querySelector('.fixed.inset-0');
    expect(outerWrapper).toHaveAttribute('data-theme', 'gaming');
  });

  it('applies premium data-theme correctly', () => {
    render(<NavigationDrawer {...defaultProps} currentTheme="premium" />);
    const outerWrapper = document.body.querySelector('.fixed.inset-0');
    expect(outerWrapper).toHaveAttribute('data-theme', 'premium');
  });
});