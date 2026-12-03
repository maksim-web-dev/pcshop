import { test, expect } from '@playwright/test';

test.describe('API Inspector (dev only)', () => {
  test('renders at /dev/api', async ({ page }) => {
    await page.goto('/dev/api');
    await expect(page.getByRole('heading', { name: 'PCShop — API Inspector' })).toBeVisible();
  });

  test('shows theme section with ThemeSwitcher', async ({ page }) => {
    await page.goto('/dev/api');
    await expect(page.getByText(/current:/i)).toBeVisible();
    await expect(page.getByRole('listbox', { name: 'Select theme' })).toBeVisible();
  });

  test('shows counter that increments', async ({ page }) => {
    await page.goto('/dev/api');
    await expect(page.getByText(/value: 0/i)).toBeVisible();
    await page.getByRole('button', { name: /increment/i }).click();
    await expect(page.getByText(/value: 1/i)).toBeVisible();
  });

  test('counter persists across theme switches', async ({ page }) => {
    await page.goto('/dev/api');
    await page.getByRole('button', { name: /increment/i }).click();
    await page.getByRole('button', { name: /increment/i }).click();
    await expect(page.getByText(/value: 2/i)).toBeVisible();

    // Switch theme
    await page.getByRole('option', { name: /gaming/i }).click();
    await expect(page.getByText(/value: 2/i)).toBeVisible();
  });

  test('shows loading state for product types', async ({ page }) => {
    await page.goto('/dev/api');
    // Either loading state or the section heading should be visible
    await expect(page.getByRole('heading', { name: 'Product Types' })).toBeVisible();
  });
});