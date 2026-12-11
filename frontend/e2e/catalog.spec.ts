import { test, expect } from '@playwright/test';
import {
  initTheme,
  switchTheme,
  waitForProducts,
  countRequestsDuring,
} from './helpers.js';

const LAPTOP_TYPE_ID = '44560349-d83e-4240-8019-e0ab4cacfbc2';
const VALID_PRODUCT_ID = '9982194b-34bc-4e0b-b3eb-e6bcba928e3a';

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
    expect(catCount).toBeGreaterThan(1);

    await catButtons.nth(1).click();
    await expect(page).toHaveURL(/categoryId=/);

    await page.getByRole('button', { name: /filters/i }).click();
    const dialog = page.getByRole('dialog', { name: /filters/i });
    await expect(dialog).toBeVisible();

    const radios = dialog.getByRole('radio');
    // Wait for radios to appear — this will time out and fail (not silently skip)
    // if the filter drawer is not loading parameters
    await expect(radios.first()).toBeVisible();

    const urlBefore = page.url();
    await radios.first().click();
    // Staging must NOT update the URL
    expect(page.url()).toBe(urlBefore);

    // Apply and verify a catalog API request fires with the filter parameter
    const apiRequestPromise = page.waitForRequest(/\/api\/products\?.*params\./, { timeout: 15_000 });
    await page.getByRole('button', { name: /Apply/i }).click();
    const applyRequest = await apiRequestPromise;
    await expect(dialog).not.toBeVisible();
    // URL must have changed after Apply
    expect(page.url()).not.toBe(urlBefore);
    // The specific filter param must appear in the URL
    await expect(page).toHaveURL(/params\./);
    // API request included the filter parameter
    expect(applyRequest.url()).toMatch(/params\./);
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

  test('FilterDrawer draft preserved across resize, URL only updated on Apply', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/catalog?productTypeId=${LAPTOP_TYPE_ID}`);
    await waitForProducts(page);

    // Step 1 — Select a category to load filter parameters
    const catNav = page.getByRole('navigation', { name: 'Category filter' });
    await expect(catNav).toBeVisible();
    const catButtons = catNav.getByRole('button');
    expect(await catButtons.count()).toBeGreaterThan(1);
    await catButtons.nth(1).click();
    await expect(page).toHaveURL(/categoryId=/);
    await waitForProducts(page);

    // Step 2 — Open FilterDrawer and select a filter
    await page.getByRole('button', { name: /filters/i }).click();
    const dialog = page.getByRole('dialog', { name: /filters/i });
    await expect(dialog).toBeVisible();
    const radios = dialog.getByRole('radio');
    // Deterministic wait — will fail if filter params never load
    await expect(radios.first()).toBeVisible();

    const urlBefore = page.url();
    // Capture which radio value is being staged (to verify after resize)
    const radioValue = await radios.first().getAttribute('value');

    // Wrap the FIRST actual staging click in countRequestsDuring
    const requestsDuringStage = await countRequestsDuring(
      page,
      /\/api\/products.*params\./,
      async () => {
        await radios.first().click();
      },
    );
    // Staging must NOT fire a filtered API request
    expect(requestsDuringStage).toBe(0);

    // Staging must NOT update the URL
    expect(page.url()).toBe(urlBefore);

    // Step 3 — Resize to desktop (must not trigger catalog API requests)
    const requestsDuringResize = await countRequestsDuring(
      page,
      /\/api\/products/,
      async () => {
        await page.setViewportSize({ width: 1440, height: 900 });
        await expect(dialog).not.toBeVisible({ timeout: 2000 });
      },
    );
    expect(requestsDuringResize).toBe(0);

    // Scroll lock released after drawer closes
    const bodyOverflow = await page.evaluate(() => document.body.style.overflow);
    expect(bodyOverflow).not.toBe('hidden');

    // Inert released after drawer closes
    const rootInert = await page.evaluate(() => document.querySelector('#root')?.hasAttribute('inert'));
    expect(rootInert).toBe(false);

    // No filter applied to URL (drawer was externally closed, not Apply-pressed)
    await expect(page).not.toHaveURL(/params\./);

    // Step 4 — Resize back to mobile: drawer re-opens (intent preserved)
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(dialog).toBeVisible({ timeout: 2000 });

    // Draft selection preserved (first radio still checked after resize round-trip)
    await expect(radios.first()).toBeChecked();
    // Verify it is the same radio value that was staged before resize
    const radioValueAfter = await radios.first().getAttribute('value');
    expect(radioValueAfter).toBe(radioValue);

    // URL still has no params.* (draft not committed)
    await expect(page).not.toHaveURL(/params\./);
  });

  test('desktop FilterPanel shows applied filter state at 1440px', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`/catalog?productTypeId=${LAPTOP_TYPE_ID}`);
    await expect(page.getByRole('heading', { name: 'Catalog' })).toBeVisible();
    await waitForProducts(page);

    // Select a category to load filter parameters
    const catNav = page.getByRole('navigation', { name: 'Category filter' });
    await expect(catNav).toBeVisible();
    const catButtons = catNav.getByRole('button');
    expect(await catButtons.count()).toBeGreaterThan(1);
    await catButtons.nth(1).click();
    await expect(page).toHaveURL(/categoryId=/);
    await waitForProducts(page);

    // Desktop FilterPanel (aside) is always visible — not hidden behind a drawer
    const filterPanel = page.getByRole('complementary', { name: /product filters/i });
    await expect(filterPanel).toBeVisible();
    const radios = filterPanel.getByRole('radio');
    await expect(radios.first()).toBeVisible({ timeout: 10_000 });

    // Capture radio value before click
    const radioValue = await radios.first().getAttribute('value');

    // FilterPanel is immediate mode — clicking radio applies instantly (no Apply button)
    await radios.first().click();
    await expect(page).toHaveURL(/params\./);

    // Applied radio must remain checked
    await expect(radios.first()).toBeChecked();

    // Reload the page with the same URL to verify applied state is loaded from URL
    await page.reload();
    await expect(filterPanel).toBeVisible();
    await expect(radios.first()).toBeVisible({ timeout: 10_000 });
    const radioValueAfter = await radios.first().getAttribute('value');
    expect(radioValueAfter).toBe(radioValue);
    await expect(radios.first()).toBeChecked();
  });

  test('filter drawer backdrop dismissal discards a modified draft', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/catalog?productTypeId=${LAPTOP_TYPE_ID}`);

    const catNav = page.getByRole('navigation', { name: 'Category filter' });
    await expect(catNav).toBeVisible();
    const catButtons = catNav.getByRole('button');
    expect(await catButtons.count()).toBeGreaterThan(1);
    await catButtons.nth(1).click();
    await expect(page).toHaveURL(/categoryId=/);

    await page.getByRole('button', { name: /filters/i }).click();
    const dialog = page.getByRole('dialog', { name: /filters/i });
    await expect(dialog).toBeVisible();

    const radios = dialog.getByRole('radio');
    await expect(radios.first()).toBeVisible();

    // Capture radio value before staging
    const radioValue = await radios.first().getAttribute('value');

    // Stage a draft change
    await radios.first().click();
    expect(page.url()).not.toMatch(/params\./);

    // Click the backdrop programmatically — the drawer panel is w-full at 390px
    // viewport so there is no uncovered backdrop area to click by coordinates.
    // Directly dispatching a click on the outer wrapper (parent of [role="dialog"])
    // triggers the React onClick={onClose} handler on that element.
    await page.evaluate(() => {
      const dlg = document.querySelector('[role="dialog"]');
      if (dlg?.parentElement) {
        dlg.parentElement.click();
      }
    });
    await expect(dialog).not.toBeVisible();
    await expect(page).not.toHaveURL(/params\./);

    // Reopen: draft must be cleared
    await page.getByRole('button', { name: /filters/i }).click();
    await expect(dialog).toBeVisible();
    const radiosAfter = dialog.getByRole('radio');
    await expect(radiosAfter.first()).toBeVisible();
    const radioValueAfter = await radiosAfter.first().getAttribute('value');
    expect(radioValueAfter).toBe(radioValue);
    await expect(radiosAfter.first()).not.toBeChecked();
  });

  test('pagination controls appear with mocked multi-page dataset', async ({ page }) => {
    // Mock catalog products API to return a 2-page response (total=24, limit=12)
    await page.route('**/api/products?*', (route) => {
      const url = route.request().url();
      if (url.includes(`productTypeId=${LAPTOP_TYPE_ID}`)) {
        const pageNum = url.includes('page=2') ? 2 : 1;
        return route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({
            data: Array.from({ length: 12 }, (_, i) => ({
              id: `00000000-0000-4000-b000-${String((pageNum - 1) * 12 + i + 1).padStart(12, '0')}`,
              name: `Fixture Laptop ${(pageNum - 1) * 12 + i + 1}`,
              slug: `fixture-laptop-${(pageNum - 1) * 12 + i + 1}`,
              description: null,
              price: '999.99',
              stock: 5,
              imageUrls: ['https://placehold.co/600x400?text=Laptop'],
              productTypeId: LAPTOP_TYPE_ID,
              categoryId: '00000000-0000-4000-a000-000000000099',
              isActive: true,
              createdAt: '2026-01-01T00:00:00.000Z',
              updatedAt: '2026-01-01T00:00:00.000Z',
            })),
            meta: { total: 24, page: pageNum, limit: 12, totalPages: 2 },
          }),
        });
      }
      return route.continue();
    });

    await page.goto(`/catalog?productTypeId=${LAPTOP_TYPE_ID}`);
    await expect(page.getByRole('heading', { name: 'Catalog' })).toBeVisible();
    await waitForProducts(page);

    // Pagination nav must be visible (totalPages=2)
    const pagination = page.getByRole('navigation', { name: 'Pagination' });
    await expect(pagination).toBeVisible();

    // "Next page" button must be enabled (not at last page)
    const nextBtn = pagination.getByRole('button', { name: /next page/i });
    await expect(nextBtn).not.toHaveAttribute('aria-disabled', 'true');

    // Navigate to page 2
    await nextBtn.click();
    await expect(page).toHaveURL(/page=2/);
    await waitForProducts(page);

    // "Previous page" enabled on page 2
    const prevBtn = pagination.getByRole('button', { name: /previous page/i });
    await expect(prevBtn).not.toHaveAttribute('aria-disabled', 'true');

    // Navigate back to page 1
    await prevBtn.click();
    await expect(page).not.toHaveURL(/page=2/);
    await waitForProducts(page);
  });

  test('product cards link to product pages', async ({ page }) => {
    // Wait for product cards to load (they have Add to Cart buttons)
    await waitForProducts(page);
    // Product cards are inside <li> elements that also contain an Add to Cart button
    const productCard = page.locator('li').filter({
      has: page.getByRole('button', { name: /add .* to cart/i }),
    }).first();
    // The product name link navigates to the product page
    await productCard.getByRole('link').click();
    await expect(page).toHaveURL(/\/product\//);
  });

  test('theme switching does not reset catalog URL state', async ({ page }) => {
    // Desktop viewport required for Header ThemeSwitcher
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`/catalog?productTypeId=${LAPTOP_TYPE_ID}`);
    await expect(page.getByRole('heading', { name: 'Catalog' })).toBeVisible();
    await waitForProducts(page);

    await switchTheme(page, 'gaming');

    // Theme applied
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'gaming');
    // URL still contains the productTypeId (no navigation occurred)
    await expect(page).toHaveURL(new RegExp(`productTypeId=${LAPTOP_TYPE_ID}`));
    // Products still rendered (no blank state from spurious refetch)
    await waitForProducts(page);
  });

  test('theme switching does not trigger unnecessary catalog API requests', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`/catalog?productTypeId=${LAPTOP_TYPE_ID}`);
    await expect(page.getByRole('heading', { name: 'Catalog' })).toBeVisible();
    await waitForProducts(page);

    // Count product list requests during theme switch
    // Pattern matches /api/products list endpoint (not /api/products/:id)
    const requestCount = await countRequestsDuring(
      page,
      /\/api\/products\?/,
      async () => {
        await switchTheme(page, 'premium');
      },
    );

    // Theme switch must NOT trigger additional product API requests
    expect(requestCount).toBe(0);
  });

  test('add to cart from catalog does not navigate away', async ({ page }) => {
    await waitForProducts(page);
    const addBtns = page.getByRole('button', { name: /add .* to cart/i });
    await addBtns.first().click();
    // Cart add is a client-side action — page stays on catalog
    await expect(page.getByRole('heading', { name: 'Catalog' })).toBeVisible();
  });

  test('default limit is omitted from URL', async ({ page }) => {
    // After catalog loads with default settings, URL must NOT contain limit=
    await expect(page.getByRole('list').first()).toBeVisible();
    await expect(page).not.toHaveURL(/limit=/);
  });

  test('URL limit=50 survives sort change', async ({ page }) => {
    await page.goto('/catalog?limit=50');
    await expect(page.getByRole('heading', { name: 'Catalog' })).toBeVisible();
    await expect(page.getByRole('list').first()).toBeVisible();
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
    await waitForProducts(page);

    // Select the first non-"All" category to load filter parameters
    const catNav = page.getByRole('navigation', { name: 'Category filter' });
    await expect(catNav).toBeVisible();
    const catButtons = catNav.getByRole('button');
    expect(await catButtons.count()).toBeGreaterThan(1);
    await catButtons.nth(1).click();
    await expect(page).toHaveURL(/categoryId=/);

    // Open filter drawer
    await page.getByRole('button', { name: /filters/i }).click();
    const dialog = page.getByRole('dialog', { name: /filters/i });
    await expect(dialog).toBeVisible();

    const radios = dialog.getByRole('radio');
    // Deterministic wait — will fail if filter params never load
    await expect(radios.first()).toBeVisible();

    const urlBefore = page.url();
    await radios.first().click();
    // Staging must NOT change URL
    expect(page.url()).toBe(urlBefore);

    await page.getByRole('button', { name: /Apply/i }).click();
    await expect(dialog).not.toBeVisible();

    // limit=50 must still be in the URL after apply
    await expect(page).toHaveURL(/limit=50/);
  });
  test('filter drawer Cancel discards a modified draft', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/catalog?productTypeId=${LAPTOP_TYPE_ID}`);

    const catNav = page.getByRole('navigation', { name: 'Category filter' });
    await expect(catNav).toBeVisible();
    const catButtons = catNav.getByRole('button');
    expect(await catButtons.count()).toBeGreaterThan(1);
    await catButtons.nth(1).click();
    await expect(page).toHaveURL(/categoryId=/);

    await page.getByRole('button', { name: /filters/i }).click();
    const dialog = page.getByRole('dialog', { name: /filters/i });
    await expect(dialog).toBeVisible();

    const radios = dialog.getByRole('radio');
    await expect(radios.first()).toBeVisible();

    // Capture which radio is about to be staged
    const radioValue = await radios.first().getAttribute('value');

    // Stage a draft change
    await radios.first().click();
    await expect(page).not.toHaveURL(/params\./);

    // Cancel must discard the draft
    await page.getByRole('button', { name: 'Cancel' }).click();
    await expect(dialog).not.toBeVisible();
    await expect(page).not.toHaveURL(/params\./);
    // Focus must return to the trigger button after Cancel
    await expect(page.getByRole('button', { name: /filters/i })).toBeFocused();

    // Reopen: draft must be cleared (the specific staged radio is not checked)
    await page.getByRole('button', { name: /filters/i }).click();
    await expect(dialog).toBeVisible();
    const radiosAfter = dialog.getByRole('radio');
    await expect(radiosAfter.first()).toBeVisible();
    const radioValueAfter = await radiosAfter.first().getAttribute('value');
    expect(radioValueAfter).toBe(radioValue);
    await expect(radiosAfter.first()).not.toBeChecked();
  });

  test('filter drawer Escape key discards a modified draft', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/catalog?productTypeId=${LAPTOP_TYPE_ID}`);

    const catNav = page.getByRole('navigation', { name: 'Category filter' });
    await expect(catNav).toBeVisible();
    const catButtons = catNav.getByRole('button');
    expect(await catButtons.count()).toBeGreaterThan(1);
    await catButtons.nth(1).click();
    await expect(page).toHaveURL(/categoryId=/);

    await page.getByRole('button', { name: /filters/i }).click();
    const dialog = page.getByRole('dialog', { name: /filters/i });
    await expect(dialog).toBeVisible();

    const radios = dialog.getByRole('radio');
    await expect(radios.first()).toBeVisible();

    // Capture which radio is about to be staged
    const radioValue = await radios.first().getAttribute('value');

    // Stage a draft change
    await radios.first().click();

    // Escape must discard the draft
    await page.keyboard.press('Escape');
    await expect(dialog).not.toBeVisible();
    await expect(page).not.toHaveURL(/params\./);
    // Focus must return to the trigger button after Escape
    await expect(page.getByRole('button', { name: /filters/i })).toBeFocused();

    // Reopen: draft must be cleared (the specific staged radio is not checked)
    await page.getByRole('button', { name: /filters/i }).click();
    await expect(dialog).toBeVisible();
    const radiosAfter = dialog.getByRole('radio');
    await expect(radiosAfter.first()).toBeVisible();
    const radioValueAfter = await radiosAfter.first().getAttribute('value');
    expect(radioValueAfter).toBe(radioValue);
    await expect(radiosAfter.first()).not.toBeChecked();
  });
});

test.describe('Cross-theme critical flows', () => {
  for (const theme of ['professional', 'premium', 'gaming'] as const) {
    test(`CatalogPage: filtering works in ${theme} theme`, async ({ page }) => {
      await page.goto('/catalog');
      await initTheme(page, theme);
      // initTheme reloads the page — navigate to catalog with Laptop type
      await page.goto(`/catalog?productTypeId=${LAPTOP_TYPE_ID}`);
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      await expect(page.getByRole('heading', { name: 'Catalog' })).toBeVisible();
      await waitForProducts(page);

      // Confirm filter tab reflects the productTypeId in URL
      await expect(
        page.getByRole('button', { name: 'Laptop', exact: true }),
      ).toHaveAttribute('aria-pressed', 'true');

      // Change sort — URL must update with theme unchanged
      const sortSelect = page.getByRole('combobox', { name: 'Sort products' });
      await sortSelect.selectOption('name_asc');
      await expect(page).toHaveURL(/sortBy=name/);
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
    });

    test(`ProductPage: add to cart works in ${theme} theme`, async ({ page }) => {
      // Navigate to product page, then set theme via localStorage + reload
      await page.goto(`/product/${VALID_PRODUCT_ID}`);
      await initTheme(page, theme);
      // initTheme reloads the same URL (product page)
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      await expect(
        page.getByRole('heading', { name: 'ASUS ROG Strix GT35', level: 1 }),
      ).toBeVisible();

      const purchaseSection = page.getByRole('region', { name: /purchase/i });
      await purchaseSection.getByRole('button', { name: /add .* to cart/i }).click();
      await expect(page.getByRole('status')).toHaveText('Added to cart');

      // Cart count must be 1 after adding
      await page.locator('[aria-label="Cart, 1 item"]').waitFor();
    });

    test(`CatalogPage: FilterDrawer Apply works in ${theme} theme`, async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(`/catalog?productTypeId=${LAPTOP_TYPE_ID}`);
      await initTheme(page, theme);
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      await expect(page.getByRole('heading', { name: 'Catalog' })).toBeVisible();
      await waitForProducts(page);

      // Select a category to load filter parameters
      const catNav = page.getByRole('navigation', { name: 'Category filter' });
      await expect(catNav).toBeVisible();
      const catButtons = catNav.getByRole('button');
      expect(await catButtons.count()).toBeGreaterThan(1);
      await catButtons.nth(1).click();
      await expect(page).toHaveURL(/categoryId=/);

      // Open FilterDrawer
      await page.getByRole('button', { name: /filters/i }).click();
      const dialog = page.getByRole('dialog', { name: /filters/i });
      await expect(dialog).toBeVisible();
      const radios = dialog.getByRole('radio');
      await expect(radios.first()).toBeVisible();

      const urlBefore = page.url();
      await radios.first().click();
      expect(page.url()).toBe(urlBefore);

      // Apply
      await page.getByRole('button', { name: /Apply/i }).click();
      await expect(dialog).not.toBeVisible();
      await expect(page).toHaveURL(/params\./);
    });

    test(`CatalogPage: responsive filter draft preserved on resize in ${theme} theme`, async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(`/catalog?productTypeId=${LAPTOP_TYPE_ID}`);
      await initTheme(page, theme);
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      await waitForProducts(page);

      const catNav = page.getByRole('navigation', { name: 'Category filter' });
      await expect(catNav).toBeVisible();
      const catButtons = catNav.getByRole('button');
      expect(await catButtons.count()).toBeGreaterThan(1);
      await catButtons.nth(1).click();
      await expect(page).toHaveURL(/categoryId=/);

      await page.getByRole('button', { name: /filters/i }).click();
      const dialog = page.getByRole('dialog', { name: /filters/i });
      await expect(dialog).toBeVisible();
      const radios = dialog.getByRole('radio');
      await expect(radios.first()).toBeVisible();

      const radioValue = await radios.first().getAttribute('value');
      await radios.first().click();

      // Resize to desktop — drawer closes
      await page.setViewportSize({ width: 1440, height: 900 });
      await expect(dialog).not.toBeVisible({ timeout: 2000 });
      await expect(page).not.toHaveURL(/params\./);

      // Resize back to mobile — drawer reopens with draft preserved
      await page.setViewportSize({ width: 390, height: 844 });
      await expect(dialog).toBeVisible({ timeout: 2000 });
      await expect(radios.first()).toBeChecked();
      const radioValueAfter = await radios.first().getAttribute('value');
      expect(radioValueAfter).toBe(radioValue);
    });
  }
});