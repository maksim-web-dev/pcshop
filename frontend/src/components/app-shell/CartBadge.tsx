/**
 * CartBadge — cart icon button with item count badge overlay.
 *
 * Badge is hidden when count === 0.
 * Accessible count is conveyed via aria-label; visible badge is aria-hidden.
 *
 * app-shell/ component — no store, router, or API knowledge.
 * Parent is responsible for supplying count from cart store.
 */

import { IconButton } from '../ui/IconButton';
import { CartIcon } from '../ui/icons';

// ── Types ─────────────────────────────────────────────────────────────────────

interface CartBadgeProps {
  count: number;
  onClick: () => void;
}

// ── Component ─────────────────────────────────────────────────────────────────

export function CartBadge({ count, onClick }: CartBadgeProps) {
  const label = `Cart, ${count} item${count !== 1 ? 's' : ''}`;

  return (
    <div className="relative inline-flex">
      <IconButton
        aria-label={label}
        icon={<CartIcon />}
        variant="ghost"
        onClick={onClick}
      />
      {count > 0 && (
        <span
          aria-hidden="true"
          className={[
            'absolute -top-1 -right-1',
            'min-w-[1.25rem] h-5 px-1',
            'flex items-center justify-center',
            'rounded-full text-[0.625rem] font-medium leading-none',
            'bg-action-primary text-[color:var(--color-action-primary-fg)]',
            'pointer-events-none',
          ].join(' ')}
        >
          {count > 99 ? '99+' : count}
        </span>
      )}
    </div>
  );
}