/**
 * ResultsCount — product count summary for catalog pages.
 *
 * Uses aria-live="polite" to announce count changes to screen readers
 * when filters or search terms are applied.
 *
 * domain/ component — no store or router knowledge.
 */

import { Skeleton } from '../ui/Skeleton';

interface ResultsCountProps {
  total: number;
  showing: number;
  query?: string;
  loading?: boolean;
}

export function ResultsCount({ total, showing, query, loading = false }: ResultsCountProps) {
  if (loading) {
    return (
      <div aria-live="polite" aria-busy="true">
        <Skeleton variant="text" width="12rem" />
      </div>
    );
  }

  let text: string;
  if (total === 0) {
    text = query ? `No results for "${query}"` : 'No products found';
  } else if (query) {
    text = `${total} result${total === 1 ? '' : 's'} for "${query}"`;
  } else {
    text = `Showing ${showing} of ${total} product${total === 1 ? '' : 's'}`;
  }

  return (
    <p aria-live="polite" className="text-body-sm font-body text-text-secondary">
      {text}
    </p>
  );
}