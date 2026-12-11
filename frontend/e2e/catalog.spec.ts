import { test, expect } from '@playwright/test';

const LAPTOP_TYPE_ID = '44560349-d83e-4240-8019-e0ab4cacfbc2';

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

    // Select a category to load filter parameters
    const catNav = page.getByRole('navigation', { name: 'Category filter' });
    await expect(catNav).toBeVisible();
    const catButtons = catNav.getByRole('button');
    const catCount = await catButtons.count();
    if (catCount > 1) {
      await catButtons.nth(1).click();
      await expect(page).toHaveURL(/categoryId=/);
    }

    await page.getByRole('button', { name: /filters/i }).click();
    const dialog = page.getByRole('dialog', { name: /filters/i });
    await expect(dialog).toBeVisible();

    const radios = dialog.getByRole('radio');
    const radioCount = await radios.count();

    if (radioCount > 0) {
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
    } else {
      // No filter parameters available — verify apply still closes the drawer
      await page.getByRole('button', { name: /Apply/i }).click();
      await expect(dialog).not.toBeVisible();
    }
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
});