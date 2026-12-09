import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ProductGallery } from '../components/domain/ProductGallery';
import type { GalleryImage } from '../components/domain/ProductGallery';

const IMAGES: GalleryImage[] = [
  { url: 'https://example.com/img1.jpg', alt: 'Product front' },
  { url: 'https://example.com/img2.jpg', alt: 'Product side' },
  { url: 'https://example.com/img3.jpg', alt: 'Product back' },
];

function renderGallery(props: Partial<React.ComponentProps<typeof ProductGallery>> = {}) {
  return render(
    <ProductGallery
      images={IMAGES}
      productName="RTX 4080"
      {...props}
    />,
  );
}

// ── Structure ─────────────────────────────────────────────────────────────────

describe('ProductGallery — structure', () => {
  it('renders main image with correct alt text', () => {
    renderGallery();
    // First image selected by default
    expect(screen.getByRole('img', { name: 'Product front' })).toBeInTheDocument();
  });

  it('renders thumbnail buttons for each image when multiple images', () => {
    renderGallery();
    const thumbnails = screen.getAllByRole('button');
    expect(thumbnails).toHaveLength(IMAGES.length);
  });

  it('does not render thumbnail strip when only one image', () => {
    renderGallery({ images: [IMAGES[0]] });
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('renders placeholder when images array is empty', () => {
    renderGallery({ images: [] });
    expect(screen.getByRole('img', { name: /rtx 4080.*no image/i })).toBeInTheDocument();
  });
});

// ── Loading ───────────────────────────────────────────────────────────────────

describe('ProductGallery — loading', () => {
  it('renders aria-busy container when loading', () => {
    renderGallery({ loading: true });
    expect(document.querySelector('[aria-busy="true"]')).toBeInTheDocument();
  });

  it('does not render any images when loading', () => {
    renderGallery({ loading: true });
    expect(screen.queryAllByRole('img')).toHaveLength(0);
  });
});

// ── Thumbnail selection ───────────────────────────────────────────────────────

describe('ProductGallery — thumbnail selection', () => {
  it('first thumbnail is pressed by default', () => {
    renderGallery();
    const buttons = screen.getAllByRole('button');
    expect(buttons[0]).toHaveAttribute('aria-pressed', 'true');
    expect(buttons[1]).toHaveAttribute('aria-pressed', 'false');
  });

  it('clicking a thumbnail updates the main image', () => {
    renderGallery();
    const buttons = screen.getAllByRole('button');
    fireEvent.click(buttons[1]);
    expect(screen.getByRole('img', { name: 'Product side' })).toBeInTheDocument();
    expect(screen.queryByRole('img', { name: 'Product front' })).not.toBeInTheDocument();
  });

  it('thumbnail aria-labels include productName and position', () => {
    renderGallery();
    expect(
      screen.getByRole('button', { name: 'RTX 4080 image 1 of 3' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'RTX 4080 image 2 of 3' }),
    ).toBeInTheDocument();
  });

  it('first thumbnail has aria-pressed=true by default', () => {
    renderGallery();
    const btn = screen.getByRole('button', { name: 'RTX 4080 image 1 of 3' });
    expect(btn).toHaveAttribute('aria-pressed', 'true');
  });
});

// ── Image error ───────────────────────────────────────────────────────────────

describe('ProductGallery — image error fallback', () => {
  it('shows placeholder when main image fails to load', () => {
    renderGallery();
    const img = screen.getByRole('img', { name: 'Product front' });
    fireEvent.error(img);
    expect(screen.getByRole('img', { name: /rtx 4080.*no image/i })).toBeInTheDocument();
  });
});

// ── Reset on images change ────────────────────────────────────────────────────

describe('ProductGallery — reset on product change', () => {
  it('resets selected index to 0 when images prop changes', () => {
    const NEW_IMAGES: GalleryImage[] = [
      { url: 'https://example.com/new1.jpg', alt: 'New product front' },
      { url: 'https://example.com/new2.jpg', alt: 'New product side' },
    ];
    const { rerender } = renderGallery();
    // Select 2nd image
    const buttons = screen.getAllByRole('button');
    fireEvent.click(buttons[1]);
    expect(screen.getByRole('img', { name: 'Product side' })).toBeInTheDocument();

    // Swap product (new images)
    rerender(<ProductGallery images={NEW_IMAGES} productName="New Product" />);
    expect(screen.getByRole('img', { name: 'New product front' })).toBeInTheDocument();
  });
});