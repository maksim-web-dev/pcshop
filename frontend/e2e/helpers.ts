import { type Page, type Request, expect } from '@playwright/test';

export type ThemeName = 'professional' | 'premium' | 'gaming';

/**
 * Initialize page theme via localStorage before navigation.
 * Sets the raw string value in localStorage then reloads.
 * Use for TEST SETUP (precondition), not for testing switching behavior.
 */
export async function initTheme(page: Page, theme: ThemeName): Promise<void> {
  await page.evaluate((t) => localStorage.setItem('pcshop-theme', t), theme);
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
}

/**
 * Switch theme via the actual Header ThemeSwitcher (desktop viewport required).
 * Does NOT reload — exercises real SPA theme switching.
 * Requires desktop viewport (≥1024px) where the icon ThemeSwitcher is visible.
 *
 * The Header uses the 'icon' variant: a trigger button opens a popover listbox.
 * We click the trigger first, then click the target option from the opened popover.
 */
export async function switchTheme(page: Page, theme: ThemeName): Promise<void> {
  // The trigger button aria-label is "Theme: <Current>" — click it to open the popover
  const trigger = page.getByRole('button', { name: /^Theme:/i });
  await trigger.click();
  // Options are now visible in the opened popover
  const option = page.getByRole('option', { name: new RegExp(theme, 'i') });
  await option.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
}

/**
 * Wait for actual product cards to render.
 * Uses Add to Cart button presence as the product-ready signal.
 */
export async function waitForProducts(page: Page): Promise<void> {
  await page.getByRole('button', { name: /add .* to cart/i }).first().waitFor();
}

/**
 * Read cart count from Header CartBadge aria-label.
 * Returns 0 if cart is empty.
 */
export async function getCartCount(page: Page): Promise<number> {
  const btn = page.getByRole('button', { name: /cart,\s*\d+/i });
  const label = await btn.getAttribute('aria-label');
  if (!label) return 0;
  const match = label.match(/cart,\s*(\d+)/i);
  return match ? parseInt(match[1], 10) : 0;
}

/**
 * Returns the number of requests matching the URL pattern that fired
 * during `action()`. Waits two requestAnimationFrames plus a microtask
 * after action for any synchronously-enqueued or frame-delayed requests.
 */
export async function countRequestsDuring(
  page: Page,
  urlPattern: RegExp,
  action: () => Promise<void>,
): Promise<number> {
  let count = 0;
  const handler = (req: Request) => {
    if (urlPattern.test(req.url())) count++;
  };
  page.on('request', handler);
  await action();
  // Two rAFs + microtask flush — catches TanStack Query re-fetches scheduled across multiple rendering frames.
  await page.evaluate(() =>
    new Promise<void>((r) =>
      requestAnimationFrame(() => requestAnimationFrame(() => Promise.resolve().then(r)))
    )
  );
  page.off('request', handler);
  return count;
}

/** Fixture product with stock=3 for cart-limit testing (never hits the backend). */
export const STOCK3_PRODUCT_ID = '00000000-0000-4000-b000-000000000003';
export const FIXTURE_CATEGORY_ID = '00000000-0000-4000-b000-000000000099';

export const stock3ProductFixture = {
  id: STOCK3_PRODUCT_ID,
  name: 'Test Widget Pro',
  slug: 'test-widget-pro',
  description: 'Fixture product for cart-limit E2E testing.',
  price: '499.99',
  stock: 3,
  imageUrls: ['https://placehold.co/600x400?text=Test+Widget'],
  productTypeId: '44560349-d83e-4240-8019-e0ab4cacfbc2',
  categoryId: FIXTURE_CATEGORY_ID,
  isActive: true,
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
  parameters: [
    { key: 'cpu', name: 'CPU', unit: null, value: 'Intel Core i9' },
  ],
};

/** Two fixture related products (not the fixture product itself — IDs differ). */
export const relatedProductsFixture = {
  data: [
    {
      id: '00000000-0000-4000-b000-000000000011',
      name: 'Related Product A',
      slug: 'related-product-a',
      description: null,
      price: '399.99',
      stock: 5,
      imageUrls: ['https://placehold.co/600x400?text=Related+A'],
      productTypeId: '44560349-d83e-4240-8019-e0ab4cacfbc2',
      categoryId: FIXTURE_CATEGORY_ID,
      isActive: true,
      createdAt: '2026-01-01T00:00:00.000Z',
      updatedAt: '2026-01-01T00:00:00.000Z',
    },
    {
      id: '00000000-0000-4000-b000-000000000012',
      name: 'Related Product B',
      slug: 'related-product-b',
      description: null,
      price: '449.99',
      stock: 3,
      imageUrls: ['https://placehold.co/600x400?text=Related+B'],
      productTypeId: '44560349-d83e-4240-8019-e0ab4cacfbc2',
      categoryId: FIXTURE_CATEGORY_ID,
      isActive: true,
      createdAt: '2026-01-01T00:00:00.000Z',
      updatedAt: '2026-01-01T00:00:00.000Z',
    },
  ],
  meta: { total: 2, page: 1, limit: 4, totalPages: 1 },
};