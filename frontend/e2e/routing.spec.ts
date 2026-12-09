import { test, expect } from '@playwright/test';

test.describe('Routing', () => {
  test('home page loads at /', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: /build your perfect pc/i })).toBeVisible();
    await expect(page).toHaveURL('/');
  });

  test('catalog page loads at /catalog', async ({ page }) => {
    await page.goto('/catalog');
    await expect(page.getByRole('heading', { name: 'Catalog' })).toBeVisible();
  });

  test('product page loads at /product/:id', async ({ page }) => {
    await page.goto('/product/some-test-id');
    await expect(page.getByRole('heading', { name: 'Product' })).toBeVisible();
    await expect(page.getByText('some-test-id')).toBeVisible();
  });

  test('unknown route shows 404 page', async ({ page }) => {
    await page.goto('/this-does-not-exist');
    await expect(page.getByRole('heading', { name: /page not found/i })).toBeVisible();
  });

  test('catalog preserves search params in URL', async ({ page }) => {
    await page.goto('/catalog?search=laptop&sortBy=price&sortDir=asc');
    await expect(page).toHaveURL(/search=laptop/);
    await expect(page).toHaveURL(/sortBy=price/);
  });

  test('browser back and forward navigation works', async ({ page }) => {
    await page.goto('/');
    await page.goto('/catalog');
    await page.goBack();
    await expect(page).toHaveURL('/');
    await expect(page.getByRole('heading', { name: /build your perfect pc/i })).toBeVisible();
    await page.goForward();
    await expect(page.getByRole('heading', { name: 'Catalog' })).toBeVisible();
  });

  test('direct navigation to /catalog works', async ({ page }) => {
    await page.goto('/catalog');
    await expect(page.getByRole('heading', { name: 'Catalog' })).toBeVisible();
    await expect(page).toHaveTitle(/PCShop/);
  });
});