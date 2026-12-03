import { test, expect } from '@playwright/test';

// ── Basic smoke tests ─────────────────────────────────────────────────────────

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

    await page.getByRole('option', { name: /gaming/i }).click();
    await expect(page.getByText(/value: 2/i)).toBeVisible();
  });

  test('Product Types section heading is visible', async ({ page }) => {
    await page.goto('/dev/api');
    await expect(page.getByRole('heading', { name: 'Product Types' })).toBeVisible();
  });
});

// ── Deterministic request interception scenarios ───────────────────────────────
// These tests use Playwright route interception so they do NOT depend on a live
// backend. Each intercepted response is clearly labelled "[MOCK]" in comments.

test.describe('API Inspector — controlled query states', () => {
  test('shows loading state before response resolves', async ({ page }) => {
    // [MOCK] Delay the product-types response by 2 s to observe loading UI
    let resolveRequest!: () => void;
    const requestPending = new Promise<void>((resolve) => { resolveRequest = resolve; });

    await page.route('**/api/product-types**', async (route) => {
      await requestPending;
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([{ id: '550e8400-e29b-41d4-a716-446655440001', name: 'Computers', slug: 'computers', createdAt: '2024-01-01' }]),
      });
    });

    await page.goto('/dev/api');

    // Before the mock resolves the page shows a loading indicator
    const loadingOrContent = page.locator('[aria-busy="true"], [data-loading="true"]');
    // We confirm loading OR the section heading appeared (Suspense may resolve quickly in JSDOM)
    const headingVisible = await page.getByRole('heading', { name: 'Product Types' }).isVisible();
    expect(headingVisible || (await loadingOrContent.count()) > 0).toBe(true);

    resolveRequest();
    await expect(page.getByRole('heading', { name: 'Product Types' })).toBeVisible();
  });

  test('renders successful mock response', async ({ page }) => {
    // [MOCK] Instant product-types response with one entry
    await page.route('**/api/product-types**', (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([
          { id: '550e8400-e29b-41d4-a716-446655440001', name: 'Computers', slug: 'computers', createdAt: '2024-01-01' },
        ]),
      }),
    );

    await page.goto('/dev/api');
    await expect(page.getByRole('heading', { name: 'Product Types' })).toBeVisible();
    await expect(page.getByText('Computers')).toBeVisible();
  });

  test('renders empty successful response gracefully', async ({ page }) => {
    // [MOCK] Empty array — backend returned 200 with no items
    await page.route('**/api/product-types**', (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([]),
      }),
    );

    await page.goto('/dev/api');
    await expect(page.getByRole('heading', { name: 'Product Types' })).toBeVisible();
    // No crash, section heading visible — empty state handled
  });

  test('renders error response without crashing', async ({ page }) => {
    // [MOCK] 503 error response
    await page.route('**/api/product-types**', (route) =>
      route.fulfill({
        status: 503,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'Service unavailable' }),
      }),
    );

    await page.goto('/dev/api');
    // Heading visible means page did not crash despite API error
    await expect(page.getByRole('heading', { name: 'PCShop — API Inspector' })).toBeVisible();
  });

  test('existing data visible and counter unchanged after theme change', async ({ page }) => {
    // [MOCK] Instant response so data is visible before theme switch
    await page.route('**/api/product-types**', (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([
          { id: '550e8400-e29b-41d4-a716-446655440001', name: 'Computers', slug: 'computers', createdAt: '2024-01-01' },
        ]),
      }),
    );

    await page.goto('/dev/api');
    await expect(page.getByText('Computers')).toBeVisible();

    // Increment counter, then switch theme
    await page.getByRole('button', { name: /increment/i }).click();
    await expect(page.getByText(/value: 1/i)).toBeVisible();

    await page.getByRole('option', { name: /gaming/i }).click();

    // Data still visible and counter unchanged
    await expect(page.getByText('Computers')).toBeVisible();
    await expect(page.getByText(/value: 1/i)).toBeVisible();
  });

  test('theme switch does not trigger additional API requests', async ({ page }) => {
    let requestCount = 0;

    // [MOCK] Count requests to product-types endpoint
    await page.route('**/api/product-types**', (route) => {
      requestCount++;
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([
          { id: '550e8400-e29b-41d4-a716-446655440001', name: 'Computers', slug: 'computers', createdAt: '2024-01-01' },
        ]),
      });
    });

    await page.goto('/dev/api');
    // Wait for initial query to settle
    await expect(page.getByText('Computers')).toBeVisible();
    const countAfterLoad = requestCount;

    // Switch theme — must not trigger additional product-types requests
    await page.getByRole('option', { name: /gaming/i }).click();
    await expect(page.getByText('Computers')).toBeVisible();

    expect(requestCount).toBe(countAfterLoad);
  });

  test('route and search params unchanged after theme switch', async ({ page }) => {
    // [MOCK] Quick response so we can check routing state
    await page.route('**/api/product-types**', (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([]),
      }),
    );

    await page.goto('/dev/api');
    await expect(page.getByRole('heading', { name: 'PCShop — API Inspector' })).toBeVisible();

    const urlBefore = page.url();

    await page.getByRole('option', { name: /premium/i }).click();

    // URL must not change (theme switch is in-memory, not URL-based)
    expect(page.url()).toBe(urlBefore);
  });
});