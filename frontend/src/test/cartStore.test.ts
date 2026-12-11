import { describe, it, expect, beforeEach } from 'vitest';
import { useCartStore } from '../store/cartStore';

function resetStore() {
  useCartStore.setState({ items: [], count: 0, lastAdded: null });
}

describe('cartStore — addItem', () => {
  beforeEach(resetStore);

  it('starts empty', () => {
    expect(useCartStore.getState().items).toHaveLength(0);
    expect(useCartStore.getState().count).toBe(0);
  });

  it('adds a new item', () => {
    useCartStore.getState().addItem('p1', 'RTX 4080', 1199.99);
    const state = useCartStore.getState();
    expect(state.items).toHaveLength(1);
    expect(state.items[0]).toMatchObject({ productId: 'p1', name: 'RTX 4080', quantity: 1 });
    expect(state.count).toBe(1);
  });

  it('accumulates quantity for existing item', () => {
    useCartStore.getState().addItem('p1', 'RTX 4080', 1199.99, 2);
    useCartStore.getState().addItem('p1', 'RTX 4080', 1199.99, 3);
    expect(useCartStore.getState().count).toBe(5);
    expect(useCartStore.getState().items[0].quantity).toBe(5);
  });

  it('adds distinct items independently', () => {
    useCartStore.getState().addItem('p1', 'RTX 4080', 1199.99);
    useCartStore.getState().addItem('p2', 'RX 7900 XT', 899.99);
    expect(useCartStore.getState().items).toHaveLength(2);
    expect(useCartStore.getState().count).toBe(2);
  });

  it('enforces 99-item cap per product', () => {
    useCartStore.getState().addItem('p1', 'RTX 4080', 1199.99, 50);
    useCartStore.getState().addItem('p1', 'RTX 4080', 1199.99, 50);
    expect(useCartStore.getState().items[0].quantity).toBe(99);
    expect(useCartStore.getState().count).toBe(99);
  });

  it('respects maxStock when lower than 99', () => {
    useCartStore.getState().addItem('p1', 'RTX 4080', 1199.99, 10, 7);
    expect(useCartStore.getState().items[0].quantity).toBe(7);
  });

  it('does not exceed maxStock on subsequent adds', () => {
    useCartStore.getState().addItem('p1', 'RTX 4080', 1199.99, 5, 6);
    useCartStore.getState().addItem('p1', 'RTX 4080', 1199.99, 5, 6);
    expect(useCartStore.getState().items[0].quantity).toBe(6);
  });

  it('ignores add when cap already reached and no room', () => {
    useCartStore.getState().addItem('p1', 'RTX 4080', 1199.99, 3, 3);
    const before = useCartStore.getState().count;
    useCartStore.getState().addItem('p1', 'RTX 4080', 1199.99, 1, 3);
    expect(useCartStore.getState().count).toBe(before);
  });

  it('preserves Decimal string price', () => {
    useCartStore.getState().addItem('p1', 'Item', '1199.00');
    expect(useCartStore.getState().items[0].price).toBe('1199.00');
  });

  it('fractional quantity: returns 0 without mutation', () => {
    const result = useCartStore.getState().addItem('p1', 'RTX 4080', 1199.99, 2.9);
    expect(result).toBe(0);
    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it('NaN quantity: returns 0 without mutation', () => {
    const result = useCartStore.getState().addItem('p1', 'RTX 4080', 1199.99, NaN);
    expect(result).toBe(0);
    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it('Infinity quantity: returns 0 without mutation', () => {
    const result = useCartStore.getState().addItem('p1', 'RTX 4080', 1199.99, Infinity);
    expect(result).toBe(0);
    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it('negative quantity: returns 0 without mutation', () => {
    const result = useCartStore.getState().addItem('p1', 'RTX 4080', 1199.99, -1);
    expect(result).toBe(0);
    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it('fractional maxStock: returns 0 without mutation', () => {
    const result = useCartStore.getState().addItem('p1', 'RTX 4080', 1199.99, 10, 3.9);
    expect(result).toBe(0);
    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it('NaN maxStock: returns 0 without mutation', () => {
    const result = useCartStore.getState().addItem('p1', 'RTX 4080', 1199.99, 5, NaN);
    expect(result).toBe(0);
    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it('Infinity maxStock: returns 0 without mutation', () => {
    const result = useCartStore.getState().addItem('p1', 'RTX 4080', 1199.99, 5, Infinity);
    expect(result).toBe(0);
    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it('negative maxStock: returns 0 without mutation', () => {
    const result = useCartStore.getState().addItem('p1', 'RTX 4080', 1199.99, 5, -1);
    expect(result).toBe(0);
    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it('Stock=10, existing qty=6, add=4: returns 4, final qty=10', () => {
    useCartStore.getState().addItem('p1', 'RTX 4080', 1199.99, 6, 10);
    const result = useCartStore.getState().addItem('p1', 'RTX 4080', 1199.99, 4, 10);
    expect(result).toBe(4);
    expect(useCartStore.getState().items[0].quantity).toBe(10);
  });

  it('Stock=200, existing qty=98, add=5: returns 1 (99-item cap)', () => {
    useCartStore.getState().addItem('p1', 'RTX 4080', 1199.99, 98, 200);
    const result = useCartStore.getState().addItem('p1', 'RTX 4080', 1199.99, 5, 200);
    expect(result).toBe(1);
    expect(useCartStore.getState().items[0].quantity).toBe(99);
  });

  it('returns 0 and does not add item when maxStock is 0', () => {
    const result = useCartStore.getState().addItem('p1', 'RTX 4080', 1199.99, 1, 0);
    expect(result).toBe(0);
    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it('returns number of items actually added', () => {
    const result = useCartStore.getState().addItem('p1', 'RTX 4080', 1199.99, 3);
    expect(result).toBe(3);
  });

  it('returns capped added count when exceeding maxStock', () => {
    const result = useCartStore.getState().addItem('p1', 'RTX 4080', 1199.99, 10, 7);
    expect(result).toBe(7);
  });

  it('returns 0 when cap already reached', () => {
    useCartStore.getState().addItem('p1', 'RTX 4080', 1199.99, 3, 3);
    const result = useCartStore.getState().addItem('p1', 'RTX 4080', 1199.99, 1, 3);
    expect(result).toBe(0);
  });
});

describe('cartStore — lastAdded', () => {
  beforeEach(resetStore);

  it('sets lastAdded to product name on add', () => {
    useCartStore.getState().addItem('p1', 'RTX 4080', 1199.99);
    expect(useCartStore.getState().lastAdded).toBe('RTX 4080');
  });

  it('updates lastAdded when a different product is added', () => {
    useCartStore.getState().addItem('p1', 'RTX 4080', 1199.99);
    useCartStore.getState().addItem('p2', 'RX 7900 XT', 899.99);
    expect(useCartStore.getState().lastAdded).toBe('RX 7900 XT');
  });

  it('clearLastAdded resets to null', () => {
    useCartStore.getState().addItem('p1', 'RTX 4080', 1199.99);
    useCartStore.getState().clearLastAdded();
    expect(useCartStore.getState().lastAdded).toBeNull();
  });

  it('does not update lastAdded when item is capped and nothing was added', () => {
    useCartStore.getState().addItem('p1', 'RTX 4080', 1199.99, 3, 3);
    useCartStore.getState().clearLastAdded();
    useCartStore.getState().addItem('p1', 'RTX 4080', 1199.99, 1, 3);
    expect(useCartStore.getState().lastAdded).toBeNull();
  });
});