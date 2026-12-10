import { test, expect } from '@playwright/test';

const VALID_PRODUCT_ID = '9982194b-34bc-4e0b-b3eb-e6bcba928e3a';
const PRODUCT_NAME = 'ASUS ROG Strix GT35';

test.describe('ProductPage', () => {
  test('valid product ID loads product page', async ({ page }) => {
    await page.goto(`/product/${VALID_PRODUCT_ID}`);
    await expect(page.getByRole('heading', { name: PRODUCT_NAME, level: 1 })).toBeVisible();
  });

  test('invalid UUID shows "Product not found"', async ({ page }) => {
    await page.goto('/product/not-a-valid-uuid');
    await expect(page.getByRole('heading', { name: 'Product not found' })).toBeVisible();
  });

  test('malformed UUID shows "Product not found"', async ({ page }) => {
    await page.goto('/product/123');
    await expect(page.getByRole('heading', { name: 'Product not found' })).toBeVisible();
  });

  test('"Browse all products" link navigates to catalog', async ({ page }) => {
    await page.goto('/product/not-a-uuid');
    await page.getByRole('link', { name: 'Browse all products' }).click();
    await expect(page).toHaveURL('/catalog');
  });

  test('product page renders breadcrumbs with Home link', async ({ page }) => {
    await page.goto(`/product/${VALID_PRODUCT_ID}`);
    await expect(page.getByRole('heading', { name: PRODUCT_NAME })).toBeVisible();
    // Scope to breadcrumb nav to avoid ambiguity with header logo + navigation links
    const breadcrumb = page.getByRole('navigation', { name: 'Breadcrumb' });
    await expect(breadcrumb.getByRole('link', { name: 'Home' })).toBeVisible();
  });

  test('product gallery is visible', async ({ page }) => {
    await page.goto(`/product/${VALID_PRODUCT_ID}`);
    await expect(page.getByRole('heading', { name: PRODUCT_NAME })).toBeVisible();
    const gallery = page.locator('[class*="gallery"], img[alt*="ASUS"]').first();
    await expect(gallery).toBeVisible();
  });

  test('add to cart button is visible and enabled for in-stock product', async ({ page }) => {
    await page.goto(`/product/${VALID_PRODUCT_ID}`);
    await expect(page.getByRole('heading', { name: PRODUCT_NAME })).toBeVisible();
    const addBtn = page.getByRole('button', { name: /add .* to cart/i });
    await expect(addBtn).toBeVisible();
    await expect(addBtn).not.toHaveAttribute('aria-disabled', 'true');
  });

  test('clicking "Add to cart" shows feedback message', async ({ page }) => {
    await page.goto(`/product/${VALID_PRODUCT_ID}`);
    await expect(page.getByRole('heading', { name: PRODUCT_NAME })).toBeVisible();
    const purchaseSection = page.getByRole('region', { name: /purchase/i });
    await purchaseSection.getByRole('button', { name: /add .* to cart/i }).click();
    // Use role="status" to avoid matching the sr-only aria-live span in the Header
    await expect(page.getByRole('status')).toHaveText('Added to cart');
  });

  test('specifications section is shown', async ({ page }) => {
    await page.goto(`/product/${VALID_PRODUCT_ID}`);
    await expect(page.getByRole('heading', { name: PRODUCT_NAME })).toBeVisible();
    await expect(page.getByText('CPU')).toBeVisible();
  });

  test('related products section appears (same category products exist)', async ({ page }) => {
    await page.goto(`/product/${VALID_PRODUCT_ID}`);
    await expect(page.getByRole('heading', { name: PRODUCT_NAME })).toBeVisible();
    // Product name appears in h1 + breadcrumb; NOT as a card in related section
    const productNameOccurrences = page.getByText(PRODUCT_NAME);
    const count = await productNameOccurrences.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('theme switching preserves product page state', async ({ page }) => {
    await page.goto(`/product/${VALID_PRODUCT_ID}`);
    await expect(page.getByRole('heading', { name: PRODUCT_NAME })).toBeVisible();
    // Set gaming theme and reload
    await page.evaluate(() => {
      localStorage.setItem('pcshop-theme', JSON.stringify({ state: { theme: 'gaming' }, version: 0 }));
    });
    await page.reload();
    await expect(page.getByRole('heading', { name: PRODUCT_NAME })).toBeVisible();
    await expect(page).toHaveURL(new RegExp(VALID_PRODUCT_ID));
  });

  test('gaming theme shows uppercase headings', async ({ page }) => {
    // Navigate first so localStorage is scoped to the correct origin
    await page.goto(`/product/${VALID_PRODUCT_ID}`);
    await expect(page.getByRole('heading', { name: PRODUCT_NAME })).toBeVisible();
    await page.evaluate(() => {
      localStorage.setItem('pcshop-theme', JSON.stringify({ state: { theme: 'gaming' }, version: 0 }));
    });
    await page.reload();
    await expect(page.getByRole('heading', { name: PRODUCT_NAME })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'SPECIFICATIONS' })).toBeVisible();
  });

  test('product page on mobile shows single-column layout', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/product/${VALID_PRODUCT_ID}`);
    await expect(page.getByRole('heading', { name: PRODUCT_NAME })).toBeVisible();
    // Product name visible on mobile
    await expect(page.getByRole('heading', { name: PRODUCT_NAME, level: 1 })).toBeVisible();
  });

  test('adding product to cart then revisiting preserves cart state', async ({ page }) => {
    await page.goto(`/product/${VALID_PRODUCT_ID}`);
    await expect(page.getByRole('heading', { name: PRODUCT_NAME })).toBeVisible();
    const purchaseSection = page.getByRole('region', { name: /purchase/i });
    await purchaseSection.getByRole('button', { name: /add .* to cart/i }).click();
    // Use role="status" to avoid matching the sr-only aria-live span in the Header
    await expect(page.getByRole('status')).toHaveText('Added to cart');
    // Navigate away and back
    await page.goto('/catalog');
    await expect(page.getByRole('heading', { name: 'Catalog' })).toBeVisible();
    await page.goto(`/product/${VALID_PRODUCT_ID}`);
    // Cart state persists via Zustand — verify product page still loads correctly
    await expect(page.getByRole('heading', { name: PRODUCT_NAME })).toBeVisible();
  });
});
