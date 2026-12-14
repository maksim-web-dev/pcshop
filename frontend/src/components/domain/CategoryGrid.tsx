import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { Skeleton } from '../ui/Skeleton';

// ── Types ─────────────────────────────────────────────────────────────────────

interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  imageUrl?: string;
  imageAlt?: string;
}

export interface CategoryGridProps {
  categories: CategoryItem[];
  loading?: boolean;
  title?: string;
}

// ── Loading skeleton ──────────────────────────────────────────────────────────

function CategoryTileSkeleton() {
  return (
    <div className="bg-bg-card rounded-card overflow-hidden" aria-hidden="true">
      <Skeleton variant="rectangular" width="100%" height="160px" />
      <div className="p-4 space-y-2">
        <Skeleton variant="text" width="60%" />
        <Skeleton variant="text" width="40%" />
      </div>
    </div>
  );
}

// ── Tile ──────────────────────────────────────────────────────────────────────

interface CategoryTileProps {
  category: CategoryItem;
}

function CategoryTile({ category }: CategoryTileProps) {
  const [imgError, setImgError] = useState(false);
  const showImage = !!category.imageUrl && !imgError;

  return (
    <Link
      to={`/catalog?productTypeId=${category.id}`}
      className="group block bg-bg-card rounded-card shadow-card hover:shadow-card-hover overflow-hidden transition-shadow duration-base focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus-ring focus-visible:outline-offset-2"
    >
      {showImage ? (
        <img
          src={category.imageUrl}
          alt={category.imageAlt ?? `${category.name} products`}
          width={800}
          height={450}
          loading="lazy"
          className="w-full aspect-video object-cover"
          onError={() => setImgError(true)}
        />
      ) : (
        <div
          className="w-full aspect-video bg-bg-secondary flex items-center justify-center"
          aria-hidden="true"
        >
          <span className="font-display font-heading text-heading-xl text-text-secondary opacity-30">
            {category.name.charAt(0).toUpperCase()}
          </span>
        </div>
      )}
      <div className="p-4">
        <p className="font-display font-heading text-heading-sm text-text-heading mb-1">
          {category.name}
        </p>
        <p className="text-body-sm font-body text-text-secondary group-hover:text-text-link transition-colors duration-fast">
          Browse →
        </p>
      </div>
    </Link>
  );
}

// ── Component ─────────────────────────────────────────────────────────────────

export function CategoryGrid({
  categories,
  loading = false,
  title = 'Shop by Category',
}: CategoryGridProps) {
  const headingId = useId();
  const gridClass = 'grid grid-cols-2 lg:grid-cols-4 gap-grid-gap';

  return (
    <section aria-labelledby={headingId}>
      <h2
        id={headingId}
        className="font-display font-heading text-heading-lg text-text-heading mb-6"
      >
        {title}
      </h2>
      {loading ? (
        <div className={gridClass} aria-busy="true" aria-label="Loading categories">
          {Array.from({ length: 4 }).map((_, i) => (
            <CategoryTileSkeleton key={i} />
          ))}
        </div>
      ) : (
        <ul className={gridClass}>
          {categories.map((category) => (
            <li key={category.id}>
              <CategoryTile category={category} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
