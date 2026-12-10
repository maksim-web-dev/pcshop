import { create } from 'zustand';

// ── Types ─────────────────────────────────────────────────────────────────────

export interface CartItem {
  productId: string;
  name: string;
  price: string | number;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  count: number;
  lastAdded: string | null;
  addItem: (
    productId: string,
    name: string,
    price: string | number,
    quantity?: number,
    maxStock?: number,
  ) => void;
  clearLastAdded: () => void;
}

// ── Store ─────────────────────────────────────────────────────────────────────

export const useCartStore = create<CartState>((set) => ({
  items: [],
  count: 0,
  lastAdded: null,

  addItem(productId, name, price, quantity = 1, maxStock) {
    set((state) => {
      const safeQty = Number.isFinite(quantity) && quantity > 0 ? Math.floor(quantity) : 1;
      const safeCap = Number.isFinite(maxStock) && maxStock! > 0
        ? Math.min(Math.floor(maxStock!), 99)
        : 99;
      const cap = safeCap;
      const existing = state.items.find((i) => i.productId === productId);
      let items: CartItem[];

      if (existing) {
        const newQty = Math.min(existing.quantity + safeQty, cap);
        const added = newQty - existing.quantity;
        if (added <= 0) return state;
        items = state.items.map((i) =>
          i.productId === productId ? { ...i, quantity: newQty } : i,
        );
      } else {
        const newQty = Math.min(safeQty, cap);
        if (newQty <= 0) return state;
        items = [...state.items, { productId, name, price, quantity: newQty }];
      }

      const count = items.reduce((sum, i) => sum + i.quantity, 0);
      return { items, count, lastAdded: name };
    });
  },

  clearLastAdded() {
    set({ lastAdded: null });
  },
}));