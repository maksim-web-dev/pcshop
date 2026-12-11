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
  ) => number;
  clearLastAdded: () => void;
}

// ── Store ─────────────────────────────────────────────────────────────────────

export const useCartStore = create<CartState>((set) => ({
  items: [],
  count: 0,
  lastAdded: null,

  addItem(productId, name, price, quantity = 1, maxStock): number {
    // Reject invalid quantity: must be a positive integer
    if (!Number.isInteger(quantity) || quantity <= 0) return 0;
    // Reject invalid stock: when provided, must be positive and finite
    if (maxStock !== undefined && (!Number.isFinite(maxStock) || maxStock <= 0)) return 0;

    let addedCount = 0;
    set((state) => {
      const safeCap = maxStock !== undefined
        ? Math.min(Math.floor(maxStock), 99)
        : 99;
      const existing = state.items.find((i) => i.productId === productId);
      let items: CartItem[];

      if (existing) {
        const newQty = Math.min(existing.quantity + quantity, safeCap);
        const added = newQty - existing.quantity;
        if (added <= 0) return state;
        addedCount = added;
        items = state.items.map((i) =>
          i.productId === productId ? { ...i, quantity: newQty } : i,
        );
      } else {
        const newQty = Math.min(quantity, safeCap);
        if (newQty <= 0) return state;
        addedCount = newQty;
        items = [...state.items, { productId, name, price, quantity: newQty }];
      }

      const count = items.reduce((sum, i) => sum + i.quantity, 0);
      return { items, count, lastAdded: name };
    });
    return addedCount;
  },

  clearLastAdded() {
    set({ lastAdded: null });
  },
}));