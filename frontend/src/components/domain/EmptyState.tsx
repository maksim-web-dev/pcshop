import React from 'react';
import { Button } from '../ui/Button';

// ── Types ─────────────────────────────────────────────────────────────────────

export interface EmptyStateProps {
  title?: string;
  message?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  icon?: React.ReactNode;
}

// ── Component ─────────────────────────────────────────────────────────────────

export function EmptyState({
  title = 'No products found',
  message,
  action,
  icon,
}: EmptyStateProps) {
  return (
    <div
      aria-live="polite"
      className="flex flex-col items-center text-center py-16 px-4"
    >
      {icon && <div className="mb-4 text-text-secondary">{icon}</div>}
      <h2 className="text-heading-md font-heading text-text-heading mb-2">{title}</h2>
      {message && (
        <p className="text-body-base font-body text-text-secondary mb-6 max-w-sm">
          {message}
        </p>
      )}
      {action && (
        <Button variant="secondary" onClick={action.onClick}>
          {action.label}
        </Button>
      )}
    </div>
  );
}
