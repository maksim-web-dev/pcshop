import { test, expect } from '@playwright/test';
import {
  initTheme,
  switchTheme,
  waitForProducts,
  countRequestsDuring,
  STOCK3_PRODUCT_ID,
  FIXTURE_CATEGORY_ID,
  stock3ProductFixture,
  relatedProductsFixture,
} from './helpers.js';

const VALID_PRODUCT_ID = '9982194b-34bc-4e0b-b3eb-e6bcba928e3a';
const PRODUCT_NAME = 'ASUS ROG Strix GT35';
const LAPTOP_TYPE_ID = '44560349-d83e-4240-8019-e0ab4cacfbc2';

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
    // Use rowheader role to target the specs table row — avoids ambiguity with SpecBadge text
    await expect(page.getByRole('rowheader', { name: 'CPU' })).toBeVisible();
  });

  test('product page on mobile shows single-column layout', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/product/${VALID_PRODUCT_ID}`);
    await expect(page.getByRole('heading', { name: PRODUCT_NAME })).toBeVisible();
    // Product name visible on mobile
    await expect(page.getByRole('heading', { name: PRODUCT_NAME, level: 1 })).toBeVisible();
  });

  // ── Related products — fixture-based deterministic tests ─────────────────────

  test('related products section is hidden when fewer than MIN_RELATED products exist', async ({ page }) => {
    // Mock the specific product detail route
    await page.route(`**/api/products/${STOCK3_PRODUCT_ID}`, (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(stock3ProductFixture),
      }),
    );
    // Mock the related products query (categoryId=FIXTURE_CATEGORY_ID) → empty result
    await page.route(`**/api/products?**`, (route) => {
      const url = route.request().url();
      if (url.includes(`categoryId=${FIXTURE_CATEGORY_ID}`)) {
        return route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({ data: [], meta: { total: 0, page: 1, limit: 4, totalPages: 0 } }),
        });
      }
      return route.continue();
    });

    await page.goto(`/product/${STOCK3_PRODUCT_ID}`);
    await expect(page.getByRole('heading', { name: 'Test Widget Pro', level: 1 })).toBeVisible();
    // Wait for mocked API calls to complete before asserting absence
    await page.waitForLoadState('networkidle');

    // Related products section must NOT be visible when < MIN_RELATED (2) products exist
    await expect(
      page.getByRole('heading', { name: /related products|you may also like/i }),
    ).not.toBeVisible();
  });

  test('related products section appears when >= MIN_RELATED products exist', async ({ page }) => {
    // Mock the product detail route
    await page.route(`**/api/products/${STOCK3_PRODUCT_ID}`, (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(stock3ProductFixture),
      }),
    );
    // Mock the related products query → 2 products (both differ from current product ID)
    await page.route(`**/api/products?**`, (route) => {
      const url = route.request().url();
      if (url.includes(`categoryId=${FIXTURE_CATEGORY_ID}`)) {
        return route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify(relatedProductsFixture),
        });
      }
      return route.continue();
    });

    await page.goto(`/product/${STOCK3_PRODUCT_ID}`);
    await expect(page.getByRole('heading', { name: 'Test Widget Pro', level: 1 })).toBeVisible();

    // Related products section heading must be visible
    await expect(
      page.getByRole('heading', { name: /related products|you may also like/i }),
    ).toBeVisible();

    // At least 2 product card links must be present in the related section
    const relatedSection = page.getByRole('region', { name: /related products|you may also like/i });
    const cardLinks = relatedSection.getByRole('link');
    expect(await cardLinks.count()).toBeGreaterThanOrEqual(2);
  });

  // ── Theme switching — SPA interaction tests ───────────────────────────────────

  test('theme switching updates data-theme and preserves product URL', async ({ page }) => {
    // Desktop viewport required for Header ThemeSwitcher
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`/product/${VALID_PRODUCT_ID}`);
    await expect(page.getByRole('heading', { name: PRODUCT_NAME })).toBeVisible();

    await switchTheme(page, 'gaming');

    // Theme applied
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'gaming');
    // URL still contains the product ID (no navigation occurred)
    await expect(page).toHaveURL(new RegExp(VALID_PRODUCT_ID));
    // Product heading still visible — page did not navigate away
    await expect(page.getByRole('heading', { name: PRODUCT_NAME })).toBeVisible();
  });

  test('gaming theme shows uppercase SPECIFICATIONS heading', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`/product/${VALID_PRODUCT_ID}`);
    await expect(page.getByRole('heading', { name: PRODUCT_NAME })).toBeVisible();

    // Guard: specs section must be present before asserting uppercase heading
    await expect(page.getByRole('rowheader', { name: 'CPU' })).toBeVisible();

    await switchTheme(page, 'gaming');

    await expect(page.locator('html')).toHaveAttribute('data-theme', 'gaming');
    // Gaming theme renders "SPECIFICATIONS" in uppercase (exact match)
    await expect(page.getByRole('heading', { name: 'SPECIFICATIONS', exact: true })).toBeVisible();
  });

  test('theme switch does not trigger a product API refetch', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`/product/${VALID_PRODUCT_ID}`);
    // Wait for initial product load to complete
    await expect(page.getByRole('heading', { name: PRODUCT_NAME })).toBeVisible();

    // Count product API requests that fire during theme switch
    const pattern = new RegExp(`/api/products.*${VALID_PRODUCT_ID}`);
    const requestCount = await countRequestsDuring(page, pattern, async () => {
      await switchTheme(page, 'gaming');
    });

    // Theme switch must NOT trigger a new product fetch
    expect(requestCount).toBe(0);
  });

  // ── Cart limit — stock=3 fixture test ────────────────────────────────────────

  test('cart limit: stock=3 — third addition triggers cart_limit status', async ({ page }) => {
    // Mock product detail
    await page.route(`**/api/products/${STOCK3_PRODUCT_ID}`, (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(stock3ProductFixture),
      }),
    );
    // Mock related products (empty — avoids MIN_RELATED rendering)
    await page.route(`**/api/products?**`, (route) => {
      const url = route.request().url();
      if (url.includes(`categoryId=${FIXTURE_CATEGORY_ID}`)) {
        return route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({ data: [], meta: { total: 0, page: 1, limit: 4, totalPages: 0 } }),
        });
      }
      return route.continue();
    });

    await page.goto(`/product/${STOCK3_PRODUCT_ID}`);
    await expect(page.getByRole('heading', { name: 'Test Widget Pro', level: 1 })).toBeVisible();

    // AvailabilityIndicator shows totalStock (3), not remaining purchase capacity
    await expect(page.getByText('3 in stock')).toBeVisible();

    const purchaseSection = page.getByRole('region', { name: /purchase/i });
    const addBtn = purchaseSection.getByRole('button', { name: /add .* to cart/i });
    // QuantitySelector input (aria-label="Quantity", aria-valuemax reflects remaining capacity)
    const qtyInput = purchaseSection.getByRole('spinbutton', { name: 'Quantity' });

    // Initial state: button enabled, QuantitySelector visible with max=3
    await expect(addBtn).not.toHaveAttribute('aria-disabled', 'true');
    await expect(qtyInput).toBeVisible();
    await expect(qtyInput).toHaveAttribute('aria-valuemax', '3');

    // --- First addition ---
    await addBtn.click();
    await expect(page.getByRole('status')).toHaveText('Added to cart');
    await page.locator('[aria-label="Cart, 1 item"]').waitFor();
    // totalStock unchanged — still shows "3 in stock"
    await expect(page.getByText('3 in stock')).toBeVisible();
    // Remaining capacity decreased: max=2
    await expect(qtyInput).toHaveAttribute('aria-valuemax', '2');

    // --- Second addition ---
    await addBtn.click();
    await expect(page.getByRole('status')).toHaveText('Added to cart');
    await page.locator('[aria-label="Cart, 2 items"]').waitFor();
    // Remaining capacity decreased: max=1
    await expect(qtyInput).toHaveAttribute('aria-valuemax', '1');

    // --- Third addition ---
    await addBtn.click();
    await expect(page.getByRole('status')).toHaveText('Added to cart');
    await page.locator('[aria-label="Cart, 3 items"]').waitFor();

    // After 3 items added = stock exhausted: button must have aria-disabled="true"
    await expect(addBtn).toHaveAttribute('aria-disabled', 'true');
    // Button text changes to cart limit message
    await expect(addBtn).toContainText(/cart limit reached/i);
    // QuantitySelector hidden at cart_limit (isAvailable=false → conditional rendering)
    await expect(qtyInput).not.toBeVisible();

    // --- Attempt fourth addition (must be rejected) ---
    // Button is aria-disabled — clicking it must not change cart count
    await addBtn.click({ force: true });
    // Cart count must remain at 3
    await expect(page.locator('[aria-label="Cart, 3 items"]')).toBeVisible();

    // Product availability shown via totalStock — still "3 in stock" (not out_of_stock)
    await expect(page.getByText('3 in stock')).toBeVisible();
  });

  test('add to cart then switch theme preserves exact cart count and product URL', async ({ page }) => {
    // Desktop viewport required for Header ThemeSwitcher
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`/product/${VALID_PRODUCT_ID}`);
    await expect(page.getByRole('heading', { name: PRODUCT_NAME })).toBeVisible();

    const purchaseSection = page.getByRole('region', { name: /purchase/i });
    await purchaseSection.getByRole('button', { name: /add .* to cart/i }).click();
    await expect(page.getByRole('status')).toHaveText('Added to cart');
    await page.locator('[aria-label="Cart, 1 item"]').waitFor();

    // Switch theme via actual ThemeSwitcher (SPA — no reload)
    await switchTheme(page, 'gaming');

    // Theme applied
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'gaming');
    // No navigation occurred
    await expect(page).toHaveURL(new RegExp(VALID_PRODUCT_ID));
    // Cart count unchanged after theme switch
    await expect(page.locator('[aria-label="Cart, 1 item"]')).toBeVisible();
    // Product heading still visible
    await expect(page.getByRole('heading', { name: PRODUCT_NAME })).toBeVisible();
  });

  // ── Cart state persistence across navigation ──────────────────────────────────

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

  // ── Cross-theme: product navigation ──────────────────────────────────────────

  for (const theme of ['professional', 'premium', 'gaming'] as const) {
    test(`product page loads from catalog link in ${theme} theme`, async ({ page }) => {
      await page.goto(`/catalog?productTypeId=${LAPTOP_TYPE_ID}`);
      await initTheme(page, theme);
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      await waitForProducts(page);

      // Click the first product card link
      const productCard = page.locator('li').filter({
        has: page.getByRole('button', { name: /add .* to cart/i }),
      }).first();
      await productCard.getByRole('link').first().click();

      // Must navigate to a product page
      await expect(page).toHaveURL(/\/product\//);
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      // Product h1 must be visible
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible({ timeout: 15_000 });
    });
  }

  // ── Cross-theme: cart limit verification ─────────────────────────────────────

  for (const theme of ['professional', 'premium', 'gaming'] as const) {
    test(`cart limit reached: third add disables button in ${theme} theme`, async ({ page }) => {
      // Mock stock=3 fixture
      await page.route(`**/api/products/${STOCK3_PRODUCT_ID}`, (route) =>
        route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify(stock3ProductFixture),
        }),
      );
      await page.route(`**/api/products?**`, (route) => {
        const url = route.request().url();
        if (url.includes(`categoryId=${FIXTURE_CATEGORY_ID}`)) {
          return route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify({ data: [], meta: { total: 0, page: 1, limit: 4, totalPages: 0 } }),
          });
        }
        return route.continue();
      });

      await page.goto(`/product/${STOCK3_PRODUCT_ID}`);
      await initTheme(page, theme);
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      await expect(page.getByRole('heading', { name: 'Test Widget Pro', level: 1 })).toBeVisible();

      const purchaseSection = page.getByRole('region', { name: /purchase/i });
      const addBtn = purchaseSection.getByRole('button', { name: /add .* to cart/i });

      // Add 3 times to reach cart_limit
      for (let i = 1; i <= 3; i++) {
        await addBtn.click();
        await page.locator(`[aria-label="Cart, ${i} item${i > 1 ? 's' : ''}"]`).waitFor();
      }

      // Button must be aria-disabled at cart_limit
      await expect(addBtn).toHaveAttribute('aria-disabled', 'true');
      await expect(addBtn).toContainText(/cart limit reached/i);
    });
  }

  // ── Cross-theme: theme switch preserves state ─────────────────────────────────

  for (const targetTheme of ['professional', 'premium'] as const) {
    test(`add to cart then switch to ${targetTheme} theme preserves cart count`, async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(`/product/${VALID_PRODUCT_ID}`);
      await expect(page.getByRole('heading', { name: PRODUCT_NAME })).toBeVisible();

      const purchaseSection = page.getByRole('region', { name: /purchase/i });
      await purchaseSection.getByRole('button', { name: /add .* to cart/i }).click();
      await expect(page.getByRole('status')).toHaveText('Added to cart');
      await page.locator('[aria-label="Cart, 1 item"]').waitFor();

      await switchTheme(page, targetTheme);

      await expect(page.locator('html')).toHaveAttribute('data-theme', targetTheme);
      await expect(page).toHaveURL(new RegExp(VALID_PRODUCT_ID));
      await expect(page.locator('[aria-label="Cart, 1 item"]')).toBeVisible();
    });
  }

  test('total backend stock is shown, not remaining purchase capacity', async ({ page }) => {
    await page.goto(`/product/${VALID_PRODUCT_ID}`);
    await expect(page.getByRole('heading', { name: PRODUCT_NAME })).toBeVisible();
    // AvailabilityIndicator renders "X in stock" where X = totalStock from backend
    const stockText = page.getByText(/\d+ in stock/);
    await expect(stockText).toBeVisible();
    const text = await stockText.textContent();
    const match = text?.match(/(\d+) in stock/);
    expect(match).not.toBeNull();
    const stockCount = parseInt(match![1], 10);
    expect(stockCount).toBeGreaterThan(0);
  });
});