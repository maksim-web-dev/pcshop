/**
 * Unit tests for Skeleton component.
 */

import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { Skeleton } from '../components/ui/Skeleton';

describe('Skeleton — variant rendering', () => {
  it('text variant renders a span element', () => {
    const { container } = render(<Skeleton variant="text" />);
    expect(container.querySelector('span')).toBeInTheDocument();
  });

  it('rectangular variant renders a span element', () => {
    const { container } = render(<Skeleton variant="rectangular" />);
    expect(container.querySelector('span')).toBeInTheDocument();
  });

  it('circular variant renders a span element', () => {
    const { container } = render(<Skeleton variant="circular" />);
    expect(container.querySelector('span')).toBeInTheDocument();
  });

  it('circular variant includes rounded-full class', () => {
    const { container } = render(<Skeleton variant="circular" />);
    const span = container.querySelector('span') as HTMLElement;
    expect(span.className).toContain('rounded-full');
  });

  it('text variant does not include rounded-full class (uses rounded-card)', () => {
    const { container } = render(<Skeleton variant="text" />);
    const spans = container.querySelectorAll('span');
    // The inner span(s) should have rounded-card, not rounded-full
    spans.forEach((span) => {
      expect(span.className).not.toContain('rounded-full');
    });
  });
});

describe('Skeleton — lines prop (text variant)', () => {
  it('lines=1 renders a single line element', () => {
    const { container } = render(<Skeleton variant="text" lines={1} />);
    // Single line: outer span is the element itself (block rounded-card)
    const spans = container.querySelectorAll('span');
    // 1 outer span with rounded-card
    expect(spans.length).toBeGreaterThanOrEqual(1);
  });

  it('lines=4 renders 4 line elements', () => {
    const { container } = render(<Skeleton variant="text" lines={4} />);
    // Outer wrapper + 4 line spans
    const outerSpan = container.firstChild as HTMLElement;
    expect(outerSpan.children.length).toBe(4);
  });

  it('last line of multi-line text has 75% width', () => {
    const { container } = render(<Skeleton variant="text" lines={3} />);
    const outerSpan = container.firstChild as HTMLElement;
    const lastLine = outerSpan.children[2] as HTMLElement;
    expect(lastLine.style.width).toBe('75%');
  });
});

describe('Skeleton — dimension handling', () => {
  it('numeric width is converted to px string', () => {
    const { container } = render(<Skeleton variant="rectangular" width={200} height={60} />);
    const span = container.querySelector('span') as HTMLElement;
    expect(span.style.width).toBe('200px');
  });

  it('numeric height is converted to px string', () => {
    const { container } = render(<Skeleton variant="rectangular" width={200} height={60} />);
    const span = container.querySelector('span') as HTMLElement;
    expect(span.style.height).toBe('60px');
  });

  it('string width is applied as-is', () => {
    const { container } = render(<Skeleton variant="rectangular" width="80%" height="2rem" />);
    const span = container.querySelector('span') as HTMLElement;
    expect(span.style.width).toBe('80%');
  });

  it('string height is applied as-is', () => {
    const { container } = render(<Skeleton variant="rectangular" width="80%" height="2rem" />);
    const span = container.querySelector('span') as HTMLElement;
    expect(span.style.height).toBe('2rem');
  });

  it('circular with no dimensions defaults to 2.5rem width and height', () => {
    const { container } = render(<Skeleton variant="circular" />);
    const span = container.querySelector('span') as HTMLElement;
    expect(span.style.width).toBe('2.5rem');
    expect(span.style.height).toBe('2.5rem');
  });
});

describe('Skeleton — animation', () => {
  it('animate defaults to true — applies animation style', () => {
    const { container } = render(<Skeleton variant="text" />);
    const span = container.querySelector('span') as HTMLElement;
    expect(span.style.animation).toContain('pcshop-shimmer');
  });

  it('animate=true applies shimmer backgroundImage style', () => {
    const { container } = render(<Skeleton variant="text" animate={true} />);
    const span = container.querySelector('span') as HTMLElement;
    expect(span.style.backgroundImage).toContain('linear-gradient');
  });

  it('animate=false removes animation and uses backgroundColor instead', () => {
    const { container } = render(<Skeleton variant="text" animate={false} />);
    const span = container.querySelector('span') as HTMLElement;
    expect(span.style.animation).toBe('');
    expect(span.style.backgroundColor).toBeTruthy();
  });

  it('animate=false does not set backgroundImage', () => {
    const { container } = render(<Skeleton variant="text" animate={false} />);
    const span = container.querySelector('span') as HTMLElement;
    expect(span.style.backgroundImage).toBe('');
  });
});

describe('Skeleton — accessibility', () => {
  it('outer wrapper has aria-hidden="true"', () => {
    const { container } = render(<Skeleton variant="text" />);
    const outerSpan = container.firstChild as HTMLElement;
    expect(outerSpan).toHaveAttribute('aria-hidden', 'true');
  });

  it('has no tabIndex (decorative)', () => {
    const { container } = render(<Skeleton variant="rectangular" />);
    const span = container.querySelector('span') as HTMLElement;
    expect(span).not.toHaveAttribute('tabindex');
  });

  it('has no interactive role', () => {
    const { container } = render(<Skeleton variant="circular" />);
    const span = container.querySelector('span') as HTMLElement;
    expect(span).not.toHaveAttribute('role');
  });
});