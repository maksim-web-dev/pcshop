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
  addItem: (productId: string) => void;
}

export const useCartStore = create<CartState>((set) => ({
  count: 0,
  addItem: (_productId: string) => set((s) => ({ count: s.count + 1 })),
}));