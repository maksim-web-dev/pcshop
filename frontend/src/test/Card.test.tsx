/**
 * Unit tests for Card component.
 */

import { describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

describe('Card — element type', () => {
  it('default renders as <div>', () => {
    const { container } = render(<Card>Content</Card>);
    expect(container.firstChild?.nodeName).toBe('DIV');
  });

  it('as="article" renders as <article>', () => {
    const { container } = render(<Card as="article">Content</Card>);
    expect(container.firstChild?.nodeName).toBe('ARTICLE');
  });

  it('as="section" renders as <section>', () => {
    const { container } = render(<Card as="section">Content</Card>);
    expect(container.firstChild?.nodeName).toBe('SECTION');
  });

  it('as="li" renders as <li>', () => {
    const { container } = render(
      <ul>
        <Card as="li">Content</Card>
      </ul>,
    );
    expect(container.querySelector('li')).toBeInTheDocument();
  });
});

describe('Card — content', () => {
  it('renders children', () => {
    render(<Card><span data-testid="child">Hello</span></Card>);
    expect(screen.getByTestId('child')).toBeInTheDocument();
  });

  it('applies className prop', () => {
    const { container } = render(<Card className="custom-class">Content</Card>);
    const el = container.firstChild as HTMLElement;
    expect(el.className).toContain('custom-class');
  });
});

describe('Card — static (no onClick)', () => {
  it('static card has no tabIndex', () => {
    const { container } = render(<Card>Content</Card>);
    const el = container.firstChild as HTMLElement;
    expect(el).not.toHaveAttribute('tabindex');
  });

  it('static card has no role="button"', () => {
    render(<Card>Content</Card>);
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('static card does not have hover shadow class', () => {
    const { container } = render(<Card>Content</Card>);
    const el = container.firstChild as HTMLElement;
    expect(el.className).not.toContain('hover:shadow-card-hover');
  });
});

describe('Card — interactive (with onClick)', () => {
  it('interactive card has role="button"', () => {
    render(<Card onClick={() => undefined} aria-label="Test card">Content</Card>);
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  it('interactive card has tabIndex={0}', () => {
    const { container } = render(<Card onClick={() => undefined} aria-label="Test card">Content</Card>);
    const el = container.firstChild as HTMLElement;
    expect(el).toHaveAttribute('tabindex', '0');
  });

  it('interactive card fires onClick on pointer click', () => {
    const handleClick = vi.fn();
    render(<Card onClick={handleClick} aria-label="Test card">Content</Card>);
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('interactive card fires onClick on Enter key', () => {
    const handleClick = vi.fn();
    render(<Card onClick={handleClick} aria-label="Test card">Content</Card>);
    fireEvent.keyDown(screen.getByRole('button'), { key: 'Enter' });
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('interactive card fires onClick on Space key', () => {
    const handleClick = vi.fn();
    render(<Card onClick={handleClick} aria-label="Test card">Content</Card>);
    fireEvent.keyDown(screen.getByRole('button'), { key: ' ' });
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('Space key calls preventDefault to prevent page scroll', () => {
    const handleClick = vi.fn();
    render(<Card onClick={handleClick} aria-label="Test card">Content</Card>);
    const event = new KeyboardEvent('keydown', { key: ' ', bubbles: true, cancelable: true });
    const preventDefaultSpy = vi.spyOn(event, 'preventDefault');
    screen.getByRole('button').dispatchEvent(event);
    expect(preventDefaultSpy).toHaveBeenCalled();
  });

  it('interactive card fires onClick exactly once per click', () => {
    const handleClick = vi.fn();
    render(<Card onClick={handleClick} aria-label="Test card">Content</Card>);
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('interactive card accepts aria-label', () => {
    render(<Card onClick={() => undefined} aria-label="Product card">Content</Card>);
    expect(screen.getByRole('button', { name: 'Product card' })).toBeInTheDocument();
  });
});

describe('Card — nested interactive elements', () => {
  it('static card containing a Button — the Button onClick fires normally', () => {
    const handleButtonClick = vi.fn();
    render(
      <Card>
        <Button variant="primary" onClick={handleButtonClick}>Action</Button>
      </Card>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Action' }));
    expect(handleButtonClick).toHaveBeenCalledTimes(1);
  });
});

describe('Card — list markup', () => {
  it('as="li" inside a <ul> — valid list markup', () => {
    const { container } = render(
      <ul>
        <Card as="li">Item 1</Card>
        <Card as="li">Item 2</Card>
      </ul>,
    );
    const listItems = container.querySelectorAll('li');
    expect(listItems).toHaveLength(2);
  });
});