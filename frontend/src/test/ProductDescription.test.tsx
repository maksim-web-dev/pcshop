import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ProductDescription } from '../components/domain/ProductDescription';

// ── Null / empty content ──────────────────────────────────────────────────────

describe('ProductDescription — null/empty content', () => {
  it('renders nothing when content is null', () => {
    const { container } = render(<ProductDescription content={null} />);
    expect(container.firstChild).toBeNull();
  });

  it('renders nothing when content is empty string', () => {
    const { container } = render(<ProductDescription content="" />);
    expect(container.firstChild).toBeNull();
  });

  it('renders nothing when content is whitespace only', () => {
    const { container } = render(<ProductDescription content="   " />);
    expect(container.firstChild).toBeNull();
  });
});

// ── Single paragraph ──────────────────────────────────────────────────────────

describe('ProductDescription — single paragraph', () => {
  it('renders a wrapper div', () => {
    const { container } = render(<ProductDescription content="Hello world." />);
    expect(container.firstChild).toBeInTheDocument();
  });

  it('renders a <p> element for the paragraph', () => {
    render(<ProductDescription content="Hello world." />);
    expect(screen.getByText('Hello world.')).toBeInTheDocument();
  });

  it('renders the paragraph text content', () => {
    render(<ProductDescription content="High-performance DDR5 RAM." />);
    expect(screen.getByText('High-performance DDR5 RAM.')).toBeInTheDocument();
  });
});

// ── Multi-paragraph ───────────────────────────────────────────────────────────

describe('ProductDescription — multi-paragraph', () => {
  const content = 'First paragraph.\n\nSecond paragraph.\n\nThird paragraph.';

  it('renders three paragraphs', () => {
    const { container } = render(<ProductDescription content={content} />);
    const paragraphs = container.querySelectorAll('p');
    expect(paragraphs).toHaveLength(3);
  });

  it('each paragraph contains its text', () => {
    render(<ProductDescription content={content} />);
    expect(screen.getByText('First paragraph.')).toBeInTheDocument();
    expect(screen.getByText('Second paragraph.')).toBeInTheDocument();
    expect(screen.getByText('Third paragraph.')).toBeInTheDocument();
  });

  it('splits on three-or-more newlines too', () => {
    const { container } = render(<ProductDescription content={'A.\n\n\nB.'} />);
    expect(container.querySelectorAll('p')).toHaveLength(2);
  });
});

// ── Line breaks within paragraph ──────────────────────────────────────────────

describe('ProductDescription — line breaks', () => {
  it('renders <br> elements for single newlines within a paragraph', () => {
    const { container } = render(
      <ProductDescription content={'Line one\nLine two\nLine three'} />,
    );
    const brs = container.querySelectorAll('br');
    expect(brs).toHaveLength(2);
  });

  it('renders line text correctly', () => {
    render(<ProductDescription content={'Line one\nLine two'} />);
    expect(screen.getByText('Line one')).toBeInTheDocument();
    expect(screen.getByText('Line two')).toBeInTheDocument();
  });
});

// ── Filtering empty paragraphs ────────────────────────────────────────────────

describe('ProductDescription — empty paragraph filtering', () => {
  it('filters out blank paragraphs between double newlines', () => {
    const { container } = render(<ProductDescription content={'A.\n\n   \n\nB.'} />);
    const paragraphs = container.querySelectorAll('p');
    expect(paragraphs).toHaveLength(2);
  });
});
