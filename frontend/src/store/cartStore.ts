/**
 * cartStore — minimal cart state stub.
 *
 * Cart page and full cart implementation are out of scope (Phase 1).
 * This store exposes the cart item count needed by CartBadge and Header.
 * Future phases will add addItem / removeItem / clearCart actions.
 */

import { create } from 'zustand';

interface CartState {
  count: number;
}

export const useCartStore = create<CartState>(() => ({
  count: 0,
}));