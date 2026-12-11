import { test, expect, type Page } from '@playwright/test';

const LAPTOP_TYPE_ID = '44560349-d83e-4240-8019-e0ab4cacfbc2';
const VALID_PRODUCT_ID = '9982194b-34bc-4e0b-b3eb-e6bcba928e3a';

/** Set theme via raw localStorage string and reload. */
async function setTheme(page: Page, theme: string): Promise<void> {
  await page.evaluate((t) => localStorage.setItem('pcshop-theme', t), theme);
  await page.reload();
}

test.describe('CatalogPage', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/catalog');
    await expect(page.getByRole('heading', { name: 'Catalog' })).toBeVisible();
  });

  test('renders catalog heading and product grid', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Catalog' })).toBeVisible();
    await expect(page.getByRole('list').first()).toBeVisible();
  });

  test('product type tabs are shown', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'All Products' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Laptop' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'PC' })).toBeVisible();
  });

  test('selecting a product type updates URL', async ({ page }) => {
    await page.getByRole('button', { name: 'Laptop' }).click();
    await expect(page).toHaveURL(new RegExp(`productTypeId=${LAPTOP_TYPE_ID}`));
  });

  test('category sub-nav appears after product type selection', async ({ page }) => {
    await page.getByRole('button', { name: 'Laptop' }).click();
    await expect(page.getByRole('navigation', { name: 'Category filter' })).toBeVisible();
  });

  test('sort select changes URL', async ({ page }) => {
    const sortSelect = page.getByRole('combobox', { name: 'Sort products' });
    await sortSelect.selectOption('name_asc');
    await expect(page).toHaveURL(/sortBy=name/);
    await expect(page).toHaveURL(/sortDir=asc/);
  });

  test('URL state is preserved on back/forward navigation', async ({ page }) => {
    await page.getByRole('button', { name: 'Laptop' }).click();
    await expect(page).toHaveURL(new RegExp(`productTypeId=${LAPTOP_TYPE_ID}`));
    await page.goBack();
    await expect(page).toHaveURL('/catalog');
    await page.getByRole('heading', { name: 'Catalog' }).waitFor();
    await page.goForward();
    await expect(page).toHaveURL(new RegExp(`productTypeId=${LAPTOP_TYPE_ID}`));
  });

  test('direct navigation with query params preserves filters', async ({ page }) => {
    await page.goto(`/catalog?productTypeId=${LAPTOP_TYPE_ID}`);
    await expect(page.getByRole('button', { name: 'Laptop', exact: true })).toHaveAttribute('aria-pressed', 'true');
  });

  test('All Products tab resets product type filter', async ({ page }) => {
    await page.goto(`/catalog?productTypeId=${LAPTOP_TYPE_ID}`);
    await page.getByRole('button', { name: 'All Products' }).click();
    await expect(page).not.toHaveURL(/productTypeId/);
    await expect(page.getByRole('button', { name: 'All Products' })).toHaveAttribute('aria-pressed', 'true');
  });

  test('mobile filters button opens filter drawer', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/catalog?productTypeId=${LAPTOP_TYPE_ID}`);
    const filtersBtn = page.getByRole('button', { name: /filters/i });
    await expect(filtersBtn).toBeVisible();
    await filtersBtn.click();
    await expect(page.getByRole('dialog', { name: /filters/i })).toBeVisible();
  });

  test('filter drawer Cancel discards draft and closes drawer', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/catalog?productTypeId=${LAPTOP_TYPE_ID}`);
    await page.getByRole('button', { name: /filters/i }).click();
    await expect(page.getByRole('dialog', { name: /filters/i })).toBeVisible();
    await page.getByRole('button', { name: 'Cancel' }).click();
    await expect(page.getByRole('dialog', { name: /filters/i })).not.toBeVisible();
    await expect(page).not.toHaveURL(/params\./);
  });

  test('filter drawer Apply propagates filters to URL', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/catalog?productTypeId=${LAPTOP_TYPE_ID}`);

    // Select the first non-"All" category to load filter parameters
    const catNav = page.getByRole('navigation', { name: 'Category filter' });
    await expect(catNav).toBeVisible();
    const catButtons = catNav.getByRole('button');
    const catCount = await catButtons.count();

    // There must be at least 2 category buttons (All + at least one specific category)
    // If only "All" is present the seed data is insufficient — treat as test infrastructure gap
    expect(catCount).toBeGreaterThan(1);

    await catButtons.nth(1).click();
    await expect(page).toHaveURL(/categoryId=/);

    await page.getByRole('button', { name: /filters/i }).click();
    const dialog = page.getByRole('dialog', { name: /filters/i });
    await expect(dialog).toBeVisible();

    const radios = dialog.getByRole('radio');
    const radioCount = await radios.count();

    // Filter parameters must exist for a category with known filter parameters.
    // If radioCount === 0 after selecting a category, the filter drawer is not loading
    // parameters — this is a failure, not a vacuous pass.
    expect(radioCount).toBeGreaterThan(0);

    const urlBefore = page.url();
    await radios.first().click();
    // Staging must NOT update the URL
    expect(page.url()).toBe(urlBefore);

    await page.getByRole('button', { name: /Apply/i }).click();
    await expect(dialog).not.toBeVisible();
    // URL must have changed after Apply
    expect(page.url()).not.toBe(urlBefore);
    // Product grid must remain visible
    await expect(page.getByRole('list').first()).toBeVisible();
  });

  test('filter drawer closes on desktop resize and reopens on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/catalog?productTypeId=${LAPTOP_TYPE_ID}`);

    const filtersBtn = page.getByRole('button', { name: /filters/i });
    await expect(filtersBtn).toBeVisible();
    await filtersBtn.click();
    const dialog = page.getByRole('dialog', { name: /filters/i });
    await expect(dialog).toBeVisible();

    // Resize to desktop — drawer closes automatically without applying filters
    await page.setViewportSize({ width: 1440, height: 900 });
    await expect(dialog).not.toBeVisible({ timeout: 2000 });
    // URL must not have changed (no filter was applied)
    await expect(page).toHaveURL(new RegExp(`productTypeId=${LAPTOP_TYPE_ID}`));
    await expect(page).not.toHaveURL(/params\./);

    // Resize back to mobile — drawer reopens because intent was open
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(dialog).toBeVisible({ timeout: 2000 });
  });

  test('product cards link to product pages', async ({ page }) => {
    // Wait for product cards to load (they have Add to Cart buttons)
    const addBtns = page.getByRole('button', { name: /add .* to cart/i });
    await addBtns.first().waitFor();
    // Product cards are inside <li> elements that also contain an Add to Cart button
    const productCard = page.locator('li').filter({
      has: page.getByRole('button', { name: /add .* to cart/i }),
    }).first();
    // The product name link navigates to the product page
    await productCard.getByRole('link').click();
    await expect(page).toHaveURL(/\/product\//);
  });

  test('theme switching does not reset catalog URL state', async ({ page }) => {
    await page.getByRole('button', { name: 'Laptop' }).click();
    await expect(page).toHaveURL(new RegExp(`productTypeId=${LAPTOP_TYPE_ID}`));
    const themeSwitcher = page.getByRole('listbox', { name: /theme/i });
    if (await themeSwitcher.isVisible()) {
      await themeSwitcher.click();
      const gamingOption = page.getByRole('option', { name: /gaming/i });
      if (await gamingOption.isVisible()) await gamingOption.click();
    }
    await expect(page).toHaveURL(new RegExp(`productTypeId=${LAPTOP_TYPE_ID}`));
  });

  test('add to cart from catalog does not navigate away', async ({ page }) => {
    const addBtns = page.getByRole('button', { name: /add .* to cart/i });
    await addBtns.first().waitFor();
    await addBtns.first().click();
    // Cart add is a client-side action — page stays on catalog
    await expect(page.getByRole('heading', { name: 'Catalog' })).toBeVisible();
  });

  test('default limit is omitted from URL', async ({ page }) => {
    // After catalog loads with default settings, URL must NOT contain limit=
    // (limit=12 is the default and is omitted per CatalogPage spec)
    await expect(page.getByRole('list').first()).toBeVisible();
    await expect(page).not.toHaveURL(/limit=/);
  });

  test('URL limit=50 survives sort change', async ({ page }) => {
    await page.goto('/catalog?limit=50');
    await expect(page.getByRole('heading', { name: 'Catalog' })).toBeVisible();
    // Wait for products to load
    await expect(page.getByRole('list').first()).toBeVisible();
    // Change sort
    const sortSelect = page.getByRole('combobox', { name: 'Sort products' });
    await sortSelect.selectOption('name_asc');
    await expect(page).toHaveURL(/sortBy=name/);
    // limit=50 must be preserved after sort navigation
    await expect(page).toHaveURL(/limit=50/);
  });

  test('URL limit=50 survives filter application', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/catalog?productTypeId=${LAPTOP_TYPE_ID}&limit=50`);
    await expect(page.getByRole('heading', { name: 'Catalog' })).toBeVisible();
    await expect(page.getByRole('list').first()).toBeVisible();

    // Open filter drawer
    await page.getByRole('button', { name: /filters/i }).click();
    const dialog = page.getByRole('dialog', { name: /filters/i });
    await expect(dialog).toBeVisible();

    // Select a radio to exercise a mutating Apply (not a no-op Apply)
    const radios = dialog.getByRole('radio');
    const radioCount = await radios.count();
    const urlBefore = page.url();
    if (radioCount > 0) {
      await radios.first().click();
      // Staging must NOT change URL
      expect(page.url()).toBe(urlBefore);
    }

    await page.getByRole('button', { name: /Apply/i }).click();
    await expect(dialog).not.toBeVisible();

    // limit=50 must still be in the URL after apply (even when params were changed)
    await expect(page).toHaveURL(/limit=50/);
  });
});

test.describe('Cross-theme critical flows', () => {
  for (const theme of ['professional', 'premium', 'gaming'] as const) {
    test(`CatalogPage loads and shows products in ${theme} theme`, async ({ page }) => {
      await page.goto('/catalog');
      // Set theme using raw string before reloading
      await setTheme(page, theme);
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      await expect(page.getByRole('heading', { name: 'Catalog' })).toBeVisible();
      // Product list must be visible
      await expect(page.getByRole('list').first()).toBeVisible();
    });

    test(`ProductPage loads product heading in ${theme} theme`, async ({ page }) => {
      await page.goto(`/product/${VALID_PRODUCT_ID}`);
      await expect(page.getByRole('heading', { name: 'ASUS ROG Strix GT35', level: 1 })).toBeVisible();
      // Set theme using raw string before reloading
      await setTheme(page, theme);
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      // Product heading must still be present after theme reload
      await expect(page.getByRole('heading', { name: 'ASUS ROG Strix GT35', level: 1 })).toBeVisible();
    });
  }
});