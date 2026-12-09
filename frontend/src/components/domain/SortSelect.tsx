/**
 * SortSelect — sort order dropdown for catalog pages.
 *
 * Thin wrapper over Select with sort-specific options.
 * Caller owns the value and onChange (URL params in CatalogPage).
 *
 * SORT_OPTIONS values use `${sortBy}_${sortDir}` format matching
 * the VALID_SORT_BY / VALID_SORT_DIR whitelist in catalogUrl.ts.
 * CatalogPage splits them: const [sortBy, sortDir] = value.split('_').
 *
 * domain/ component — no store or router knowledge.
 */

import { Select } from '../ui/Select';

export const SORT_OPTIONS: Array<{ value: string; label: string }> = [
  { value: 'name_asc',       label: 'Name (A–Z)' },
  { value: 'name_desc',      label: 'Name (Z–A)' },
  { value: 'price_asc',      label: 'Price (Low–High)' },
  { value: 'price_desc',     label: 'Price (High–Low)' },
  { value: 'createdAt_desc', label: 'Newest first' },
];

interface SortSelectProps {
  value: string;
  onChange: (sortKey: string) => void;
  options?: Array<{ value: string; label: string }>;
  id?: string;
}

export function SortSelect({
  value,
  onChange,
  options = SORT_OPTIONS,
  id = 'sort-select',
}: SortSelectProps) {
  return (
    <Select
      id={id}
      label="Sort by"
      value={value}
      options={options}
      onChange={onChange}
      aria-label="Sort products"
    />
  );
}