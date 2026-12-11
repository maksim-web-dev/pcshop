import { useState } from 'react';
import { Button } from '../ui/Button';
import { Skeleton } from '../ui/Skeleton';
import { AvailabilityIndicator } from './AvailabilityIndicator';
import { ProductPrice } from './ProductPrice';
import { QuantitySelector } from './QuantitySelector';

// ── Types ─────────────────────────────────────────────────────────────────────

interface PurchaseProductData {
  id: string;
  name: string;
  price: string | number;
  stockStatus: 'in_stock' | 'out_of_stock' | 'discontinued' | 'cart_limit';
  stockCount?: number;   // remaining purchase capacity — bounds QuantitySelector.max
  totalStock?: number;   // backend total stock — passed as maxStock to cartStore.addItem
}

export interface PurchaseSectionProps {
  product: PurchaseProductData;
  onAddToCart: (
    productId: string,
    name: string,
    price: string | number,
    quantity: number,
    maxStock?: number,
  ) => void;
  loading?: boolean;
  ctaVariant?: 'primary' | 'secondary';
}

// ── Component ─────────────────────────────────────────────────────────────────

export function PurchaseSection({
  product,
  onAddToCart,
  loading = false,
  ctaVariant = 'primary',
}: PurchaseSectionProps) {
  const [quantity, setQuantity] = useState(1);
  // Reset quantity on product identity change (new product page).
  const [prevId, setPrevId] = useState(product.id);
  if (prevId !== product.id) {
    setPrevId(product.id);
    setQuantity(1);
  }
  // Clamp quantity in state when stock decreases below current selection.
  const [prevStock, setPrevStock] = useState(product.stockCount);
  if (prevStock !== product.stockCount) {
    setPrevStock(product.stockCount);
    if (product.stockCount !== undefined && quantity > product.stockCount) {
      setQuantity(product.stockCount);
    }
  }

  const isAvailable = product.stockStatus === 'in_stock';
  // Map cart_limit to in_stock for AvailabilityIndicator (product is in stock,
  // but the user has reached the cart capacity for it).
  const availabilityStatus =
    product.stockStatus === 'cart_limit' ? 'in_stock' : product.stockStatus;

  function handleAddToCart() {
    if (!isAvailable) return;
    onAddToCart(product.id, product.name, product.price, quantity, product.totalStock);
  }

  const ctaLabel =
    product.stockStatus === 'in_stock'
      ? 'Add to Cart'
      : product.stockStatus === 'out_of_stock'
        ? 'Out of Stock'
        : product.stockStatus === 'cart_limit'
          ? 'Cart Limit Reached'
          : 'Discontinued';

  if (loading) {
    return (
      <div aria-busy="true" aria-label="Loading purchase options" className="space-y-4">
        <Skeleton variant="text" width="40%" height="2rem" />
        <Skeleton variant="text" width="30%" height="1.5rem" />
        <Skeleton variant="rectangular" width="120px" height="44px" />
        <Skeleton variant="rectangular" width="100%" height="48px" />
      </div>
    );
  }

  return (
    <section aria-label={`Purchase ${product.name}`} className="space-y-4">
      <ProductPrice price={product.price} size="lg" />
      <AvailabilityIndicator
        status={availabilityStatus}
        count={product.stockCount}
      />
      {isAvailable && (
        <QuantitySelector
          value={quantity}
          min={1}
          max={product.stockCount}
          onChange={setQuantity}
        />
      )}
      <Button
        variant={ctaVariant}
        size="lg"
        onClick={isAvailable ? handleAddToCart : undefined}
        aria-label={`Add ${product.name} to cart`}
        disabled={!isAvailable}
        className="w-full"
      >
        {ctaLabel}
      </Button>
    </section>
  );
}