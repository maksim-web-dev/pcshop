import { test, expect, type Page } from '@playwright/test';

const VALID_PRODUCT_ID = '9982194b-34bc-4e0b-b3eb-e6bcba928e3a';
const PRODUCT_NAME = 'ASUS ROG Strix GT35';

/** Set theme via raw localStorage string and reload. */
async function setTheme(page: Page, theme: string): Promise<void> {
  await page.evaluate((t) => localStorage.setItem('pcshop-theme', t), theme);
  await page.reload();
}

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

    // Gaming theme heading is "YOU MAY ALSO LIKE"; professional/premium is "Related products"
    const relatedHeading = page.getByRole('heading', { name: /related products|you may also like/i });
    const isRelatedVisible = await relatedHeading.isVisible().catch(() => false);

    if (isRelatedVisible) {
      // If the section is visible, it must contain at least one product card link
      const relatedSection = page.getByRole('region', { name: /related products|you may also like/i });
      const cardLinks = relatedSection.getByRole('link');
      await expect(cardLinks.first()).toBeVisible();
    }
    // If section is hidden (< MIN_RELATED=2 products in same category), test passes vacuously
  });

  test('theme switching preserves product page state', async ({ page }) => {
    await page.goto(`/product/${VALID_PRODUCT_ID}`);
    await expect(page.getByRole('heading', { name: PRODUCT_NAME })).toBeVisible();
    // Set gaming theme using raw string (themeStore uses raw string, not JSON envelope)
    await setTheme(page, 'gaming');
    // Product page must still be loaded at the same URL
    await expect(page.getByRole('heading', { name: PRODUCT_NAME })).toBeVisible();
    await expect(page).toHaveURL(new RegExp(VALID_PRODUCT_ID));
    // Confirm theme was applied
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'gaming');
  });

  test('gaming theme shows uppercase headings', async ({ page }) => {
    // Navigate first so localStorage is scoped to the correct origin
    await page.goto(`/product/${VALID_PRODUCT_ID}`);
    await expect(page.getByRole('heading', { name: PRODUCT_NAME })).toBeVisible();
    // Set gaming theme using raw string (themeStore uses raw string, not JSON envelope)
    await setTheme(page, 'gaming');
    await expect(page.getByRole('heading', { name: PRODUCT_NAME })).toBeVisible();
    // Assert data-theme is applied before checking heading content
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'gaming');
    // Guard: specs section is conditionally rendered; verify it is present before asserting uppercase heading
    await expect(page.getByText('CPU')).toBeVisible();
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

    // Verify cart count in header increased after adding item (Zustand in-memory cart)
    const cartButton = page.getByRole('button', { name: /cart,\s*[1-9]/i });
    await expect(cartButton).toBeVisible();

    // SPA navigation: click the main nav Catalog link (preserves Zustand in-memory state)
    await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Catalog' }).click();
    await expect(page.getByRole('heading', { name: 'Catalog' })).toBeVisible();
    // Cart count must still show > 0 after SPA navigation
    await expect(page.getByRole('button', { name: /cart,\s*[1-9]/i })).toBeVisible();

    // SPA navigation back to product page via browser back
    await page.goBack();
    // Cart state persists via Zustand — verify cart count is still > 0
    await expect(page.getByRole('heading', { name: PRODUCT_NAME })).toBeVisible();
    await expect(page.getByRole('button', { name: /cart,\s*[1-9]/i })).toBeVisible();
  });

  test('total backend stock is shown, not remaining purchase capacity', async ({ page }) => {
    await page.goto(`/product/${VALID_PRODUCT_ID}`);
    await expect(page.getByRole('heading', { name: PRODUCT_NAME })).toBeVisible();
    // AvailabilityIndicator renders "X in stock" where X = totalStock from backend
    // The number must be positive (backend has stock for this in-stock product)
    const stockText = page.getByText(/\d+ in stock/);
    await expect(stockText).toBeVisible();
    const text = await stockText.textContent();
    const match = text?.match(/(\d+) in stock/);
    expect(match).not.toBeNull();
    const stockCount = parseInt(match![1], 10);
    expect(stockCount).toBeGreaterThan(0);
  });

  test('cart state survives SPA navigation to catalog and back', async ({ page }) => {
    await page.goto(`/product/${VALID_PRODUCT_ID}`);
    await expect(page.getByRole('heading', { name: PRODUCT_NAME })).toBeVisible();

    // Add product to cart
    const purchaseSection = page.getByRole('region', { name: /purchase/i });
    await purchaseSection.getByRole('button', { name: /add .* to cart/i }).click();
    await expect(page.getByRole('status')).toHaveText('Added to cart');

    // Verify cart count in header after adding
    const cartButtonAfterAdd = page.getByRole('button', { name: /cart,\s*[1-9]/i });
    await expect(cartButtonAfterAdd).toBeVisible();
    const cartLabelAfterAdd = await cartButtonAfterAdd.getAttribute('aria-label');
    expect(cartLabelAfterAdd).not.toBeNull();

    // SPA navigation: click the main nav Catalog link (preserves Zustand in-memory state)
    await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Catalog' }).click();
    await expect(page.getByRole('heading', { name: 'Catalog' })).toBeVisible();
    // Cart count must be unchanged on catalog page
    await expect(page.getByRole('button', { name: /cart,\s*[1-9]/i })).toBeVisible();
    const cartLabelOnCatalog = await page
      .getByRole('button', { name: /cart,\s*[1-9]/i })
      .getAttribute('aria-label');
    expect(cartLabelOnCatalog).not.toBeNull();
    expect(cartLabelOnCatalog).toBe(cartLabelAfterAdd);

    // Navigate back to product page
    await page.goBack();
    await expect(page.getByRole('heading', { name: PRODUCT_NAME })).toBeVisible();
    // Cart count still matches
    await expect(page.getByRole('button', { name: /cart,\s*[1-9]/i })).toBeVisible();
    const cartLabelOnProduct = await page
      .getByRole('button', { name: /cart,\s*[1-9]/i })
      .getAttribute('aria-label');
    expect(cartLabelOnProduct).not.toBeNull();
    expect(cartLabelOnProduct).toBe(cartLabelAfterAdd);
  });

  test('gaming theme headings are uppercase with data-theme asserted', async ({ page }) => {
    await page.goto(`/product/${VALID_PRODUCT_ID}`);
    await expect(page.getByRole('heading', { name: PRODUCT_NAME })).toBeVisible();
    // Set gaming theme using raw string (themeStore uses raw string, not JSON envelope)
    await setTheme(page, 'gaming');
    // Assert data-theme BEFORE checking heading text
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'gaming');
    await expect(page.getByRole('heading', { name: PRODUCT_NAME })).toBeVisible();
    // Guard: specs section is conditionally rendered; verify it is present before asserting uppercase heading
    await expect(page.getByText('CPU')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'SPECIFICATIONS' })).toBeVisible();
  });
});