import { test, expect } from '@playwright/test';

test.describe('App smoke test', () => {
  test('home page loads and renders the hero heading', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/PCShop/);
    await expect(
      page.getByRole('heading', { name: /build your perfect pc/i }),
    ).toBeVisible();
  });

  test('token preview page renders at /dev/tokens', async ({ page }) => {
    await page.goto('/dev/tokens');
    await expect(
      page.getByRole('heading', { name: 'PCShop — Token Preview' }),
    ).toBeVisible();
  });

  test('data-theme attribute is set on html element', async ({ page }) => {
    await page.goto('/');
    const theme = await page.evaluate(
      () => document.documentElement.getAttribute('data-theme'),
    );
    expect(['premium', 'gaming', 'professional']).toContain(theme);
  });

  test('falls back to professional theme when localStorage is empty', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => localStorage.removeItem('pcshop-theme'));
    await page.reload();
    const theme = await page.evaluate(
      () => document.documentElement.getAttribute('data-theme'),
    );
    expect(theme).toBe('professional');
  });
});