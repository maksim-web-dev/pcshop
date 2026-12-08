/**
 * SearchInput — inline search field for Professional and Premium desktop Header.
 *
 * Controlled value and onChange. Submits on Enter or search-button click.
 * Shows clear button when value is non-empty and onClear is provided.
 * Shows loading spinner when isLoading is true.
 *
 * app-shell/ component — no store, router, or API knowledge.
 */

import React from 'react';
import { Spinner } from '../ui/Spinner';
import { SearchIcon, CloseIcon } from '../ui/icons';

// ── Types ─────────────────────────────────────────────────────────────────────

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (query: string) => void;
  onClear?: () => void;
  placeholder?: string;
  isLoading?: boolean;
}

// ── Component ─────────────────────────────────────────────────────────────────

export function SearchInput({
  value,
  onChange,
  onSubmit,
  onClear,
  placeholder = 'Search products…',
  isLoading = false,
}: SearchInputProps) {
  function handleSubmit(e: React.FormEvent): void {
    e.preventDefault();
    if (!isLoading) {
      onSubmit(value.trim());
    }
  }

  return (
    <form role="search" onSubmit={handleSubmit} className="relative flex items-center">
      {/* Search submit button (left icon) */}
      <button
        type="submit"
        aria-label="Search"
        disabled={isLoading}
        className={[
          'absolute left-0 top-0 bottom-0 w-10',
          'flex items-center justify-center',
          'text-text-muted',
          'disabled:cursor-not-allowed',
        ].join(' ')}
      >
        <span className="w-5 h-5 flex items-center justify-center">
          <SearchIcon />
        </span>
      </button>

      {/* Input */}
      <input
        type="search"
        aria-label="Search products"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        disabled={isLoading}
        className={[
          'w-full h-10 pl-10 pr-10',
          'bg-bg-input border border-border-interactive',
          'rounded-input text-body-base text-text-primary',
          'placeholder:text-text-muted',
          'focus:outline-none focus:border-border-active focus:ring-2 focus:ring-focus-ring focus:ring-offset-0',
          'disabled:bg-action-disabled-bg disabled:text-action-disabled-fg disabled:cursor-not-allowed',
          '[&::-webkit-search-cancel-button]:appearance-none',
        ].join(' ')}
      />

      {/* Right action: loading spinner or clear button */}
      <span className="absolute right-0 top-0 bottom-0 w-10 flex items-center justify-center">
        {isLoading ? (
          <Spinner size="sm" aria-hidden={true} />
        ) : value && onClear ? (
          <button
            type="button"
            aria-label="Clear search"
            onClick={onClear}
            className="text-text-muted hover:text-text-primary flex items-center justify-center w-5 h-5"
          >
            <CloseIcon />
          </button>
        ) : null}
      </span>
    </form>
  );
}