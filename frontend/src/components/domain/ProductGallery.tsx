import { useState } from 'react';
import { Skeleton } from '../ui/Skeleton';

// ── Types ─────────────────────────────────────────────────────────────────────

export interface GalleryImage {
  url: string;
  alt: string;
}

export interface ProductGalleryProps {
  images: GalleryImage[];
  productName: string;
  loading?: boolean;
}

// ── Placeholder ───────────────────────────────────────────────────────────────

function ImagePlaceholder({ label }: { label: string }) {
  return (
    <div
      className="w-full h-full flex items-center justify-center bg-bg-secondary"
      aria-label={label}
      role="img"
    >
      <svg
        className="w-16 h-16 text-text-muted"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
      >
        <rect x="4" y="12" width="56" height="40" rx="4" stroke="currentColor" strokeWidth="2" fill="none" />
        <circle cx="22" cy="26" r="5" stroke="currentColor" strokeWidth="2" fill="none" />
        <path d="M4 44 L18 30 L28 42 L38 32 L60 44" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

// ── Loading skeleton ──────────────────────────────────────────────────────────

function ProductGallerySkeleton() {
  return (
    <div className="flex flex-col md:flex-row gap-3" aria-busy="true">
      {/* Thumbnail strip — vertical on md+, horizontal below */}
      <div className="flex flex-row md:flex-col gap-2 order-2 md:order-1 overflow-x-auto md:overflow-x-visible">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="flex-shrink-0"
            style={{ width: 'var(--gallery-thumbnail-size)', height: 'var(--gallery-thumbnail-size)' }}
          >
            <Skeleton variant="rectangular" width="100%" height="100%" />
          </div>
        ))}
      </div>
      {/* Main image */}
      <div className="flex-1 order-1 md:order-2" style={{ aspectRatio: 'var(--gallery-image-aspect)' }}>
        <Skeleton variant="rectangular" width="100%" height="100%" />
      </div>
    </div>
  );
}

// ── Component ─────────────────────────────────────────────────────────────────

export function ProductGallery({ images, productName, loading = false }: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [errorIndices, setErrorIndices] = useState<Set<number>>(new Set());
  // Compare by URL content so re-created arrays with identical images don't
  // reset selection; reset only when the actual product changes (different URLs).
  const imagesKey = images.map((img) => img.url).join('\0');
  const [prevKey, setPrevKey] = useState(imagesKey);

  if (prevKey !== imagesKey) {
    setPrevKey(imagesKey);
    setSelectedIndex(0);
    setErrorIndices(new Set());
  }

  if (loading) return <ProductGallerySkeleton />;

  const total = images.length;
  const hasImages = total > 0;
  const currentImage = hasImages ? images[selectedIndex] : null;
  const currentHasError = errorIndices.has(selectedIndex);

  function handleImageError(index: number) {
    setErrorIndices((prev) => new Set(prev).add(index));
  }

  return (
    <div className="flex flex-col md:flex-row gap-3">
      {/* Thumbnail strip */}
      {total > 1 && (
        <div
          className="flex flex-row md:flex-col gap-2 order-2 md:order-1 overflow-x-auto md:overflow-x-visible flex-shrink-0"
          aria-label="Product image thumbnails"
        >
          {images.map((img, index) => {
            const isSelected = index === selectedIndex;
            const hasError = errorIndices.has(index);
            return (
              <button
                key={index}
                type="button"
                aria-label={`${productName} image ${index + 1} of ${total}`}
                aria-pressed={isSelected}
                onClick={() => setSelectedIndex(index)}
                className={[
                  'flex-shrink-0 rounded-card overflow-hidden',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring',
                  'border-2 transition-colors duration-fast',
                  isSelected
                    ? 'border-action-selected-border'
                    : 'border-border-default hover:border-border-interactive',
                ].join(' ')}
                style={{
                  width: 'var(--gallery-thumbnail-size)',
                  height: 'var(--gallery-thumbnail-size)',
                }}
              >
                {hasError ? (
                  <div className="w-full h-full bg-bg-secondary" />
                ) : (
                  <img
                    src={img.url}
                    alt=""
                    aria-hidden="true"
                    className="w-full h-full object-cover"
                    onError={() => handleImageError(index)}
                  />
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Main image */}
      <div
        className="flex-1 order-1 md:order-2 overflow-hidden rounded-card bg-bg-secondary"
        style={{ aspectRatio: 'var(--gallery-image-aspect)' }}
      >
        {!hasImages || currentHasError || !currentImage ? (
          <ImagePlaceholder label={`${productName} — no image available`} />
        ) : (
          // hover:scale-105 applies only on devices with fine pointer (desktop hover zoom)
          <img
            src={currentImage.url}
            alt={currentImage.alt}
            className="w-full h-full object-contain transition-transform duration-fast [@media(hover:hover)]:hover:scale-105"
            onError={() => handleImageError(selectedIndex)}
          />
        )}
      </div>
    </div>
  );
}