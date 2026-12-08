/**
 * CartBadge showcase scenarios.
 */

import React from 'react';
import { CartBadge } from '../../components/app-shell/CartBadge';
import type { ScenarioDef } from '../types';

function DefaultCartBadge() {
  const [count, setCount] = React.useState(3);
  return (
    <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
      <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
        Count: {count}
      </p>
      <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
        <button
          onClick={() => setCount((c) => Math.max(0, c - 1))}
          style={{ padding: '0.25rem 0.75rem', borderRadius: 'var(--radius-button)', border: '1px solid var(--color-border-default)', cursor: 'pointer', background: 'var(--color-bg-secondary)', color: 'var(--color-text-primary)' }}
        >
          −
        </button>
        <CartBadge count={count} onClick={() => alert('Cart clicked')} />
        <button
          onClick={() => setCount((c) => c + 1)}
          style={{ padding: '0.25rem 0.75rem', borderRadius: 'var(--radius-button)', border: '1px solid var(--color-border-default)', cursor: 'pointer', background: 'var(--color-bg-secondary)', color: 'var(--color-text-primary)' }}
        >
          +
        </button>
      </div>
    </div>
  );
}

function EmptyCartBadge() {
  return (
    <div style={{ padding: '2rem' }}>
      <CartBadge count={0} onClick={() => undefined} />
    </div>
  );
}

function HighCountCartBadge() {
  return (
    <div style={{ padding: '2rem', display: 'flex', gap: '2rem', alignItems: 'center' }}>
      <div>
        <p style={{ margin: '0 0 0.5rem', fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>count=99</p>
        <CartBadge count={99} onClick={() => undefined} />
      </div>
      <div>
        <p style={{ margin: '0 0 0.5rem', fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>count=100</p>
        <CartBadge count={100} onClick={() => undefined} />
      </div>
      <div>
        <p style={{ margin: '0 0 0.5rem', fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>count=999</p>
        <CartBadge count={999} onClick={() => undefined} />
      </div>
    </div>
  );
}

export const cartBadgeScenarios: ScenarioDef[] = [
  {
    id: 'default',
    label: 'Interactive count',
    description: 'CartBadge with adjustable count. Badge hides at 0, shows exact count up to 99, then 99+.',
    render: () => <DefaultCartBadge />,
    instructions: 'Use the + / − buttons to change the cart count. At 0 the badge dot disappears.',
  },
  {
    id: 'empty',
    label: 'Empty cart (count=0)',
    description: 'No badge rendered when count is zero.',
    render: () => <EmptyCartBadge />,
    instructions: 'Only the cart icon is visible — no badge overlay.',
  },
  {
    id: 'high-count',
    label: 'High count (99+)',
    description: 'Count cap at 99+.',
    render: () => <HighCountCartBadge />,
    instructions: 'At count=100 the badge shows "99+" instead of the exact number.',
  },
];

export default cartBadgeScenarios;