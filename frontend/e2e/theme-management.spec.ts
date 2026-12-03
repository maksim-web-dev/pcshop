import { test, expect, type Page } from '@playwright/test';

// ── Helpers ───────────────────────────────────────────────────────────────────

async function getDataTheme(page: Page): Promise<string> {
  return page.evaluate(() => document.documentElement.dataset.theme ?? '');
}

async function getActiveLabelText(page: Page): Promise<string> {
  const selected = page.locator('[role="option"][aria-selected="true"]').first();
  return selected.textContent().then((t) => t?.trim() ?? '');
}

async function getBgColor(page: Page): Promise<string> {
  return page.evaluate(() =>
    getComputedStyle(document.documentElement).getPropertyValue('--color-bg-page').trim(),
  );
}

/** Set theme in localStorage and reload. */
async function setStorageAndReload(page: Page, value: string): Promise<void> {
  await page.evaluate((v) => localStorage.setItem('pcshop-theme', v), value);
  await page.reload();
}

// ── Tests ─────────────────────────────────────────────────────────────────────

test.describe('Theme management', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate first to establish an origin; Firefox rejects localStorage access on about:blank.
    await page.goto('/dev/tokens');
    await page.evaluate(() => localStorage.clear());
    await page.reload();
  });

  // 1. Fresh application defaults to professional
  test('fresh application defaults to professional theme', async ({ page }) => {
    const theme = await getDataTheme(page);
    expect(theme).toBe('professional');

    const active = await getActiveLabelText(page);
    expect(active).toMatch(/professional/i);
  });

  // 2. Selecting gaming updates data-theme
  test('selecting gaming updates data-theme attribute', async ({ page }) => {
    await page.click('[role="option"][aria-label*="Gaming"], [role="option"]:has-text("Gaming")');
    const theme = await getDataTheme(page);
    expect(theme).toBe('gaming');
  });

  // 3. Selecting premium updates data-theme
  test('selecting premium updates data-theme attribute', async ({ page }) => {
    await page.click('[role="option"]:has-text("Premium")');
    const theme = await getDataTheme(page);
    expect(theme).toBe('premium');
  });

  // 4. ThemeSwitcher reflects the active theme
  test('ThemeSwitcher marks selected option as aria-selected=true', async ({ page }) => {
    // Default: professional should be selected
    const professionalOption = page.locator('[role="option"]:has-text("Professional")');
    await expect(professionalOption).toHaveAttribute('aria-selected', 'true');

    const premiumOption = page.locator('[role="option"]:has-text("Premium")');
    await expect(premiumOption).toHaveAttribute('aria-selected', 'false');

    // Click gaming
    const gamingOption = page.locator('[role="option"]:has-text("Gaming")');
    await gamingOption.click();
    await expect(gamingOption).toHaveAttribute('aria-selected', 'true');
    await expect(professionalOption).toHaveAttribute('aria-selected', 'false');
  });

  // 5. Actual rendered colors change
  test('switching themes changes CSS token values', async ({ page }) => {
    const professionalBg = await getBgColor(page);

    await page.click('[role="option"]:has-text("Gaming")');
    const gamingBg = await getBgColor(page);

    expect(professionalBg).not.toBe('');
    expect(gamingBg).not.toBe('');
    expect(professionalBg).not.toBe(gamingBg);
  });

  // 6. Theme persists after reload
  test('selected theme persists after page reload', async ({ page }) => {
    await page.click('[role="option"]:has-text("Gaming")');
    expect(await getDataTheme(page)).toBe('gaming');

    await page.reload();

    expect(await getDataTheme(page)).toBe('gaming');
    const active = await getActiveLabelText(page);
    expect(active).toMatch(/gaming/i);
  });

  // 7. Invalid persisted theme falls back safely
  test('invalid persisted theme falls back to professional', async ({ page }) => {
    await setStorageAndReload(page, 'dark-mode-xyz');
    expect(await getDataTheme(page)).toBe('professional');
    const active = await getActiveLabelText(page);
    expect(active).toMatch(/professional/i);
  });

  // 8. Storage errors do not prevent rendering and in-memory switching
  test('storage read errors still render the page and allow in-memory switching', async ({ page }) => {
    // Suppress localStorage before navigation
    await page.addInitScript(() => {
      Object.defineProperty(window, 'localStorage', {
        value: {
          getItem: () => { throw new DOMException('Forbidden', 'SecurityError'); },
          setItem: () => { throw new DOMException('Forbidden', 'SecurityError'); },
          removeItem: () => {},
          clear: () => {},
          key: () => null,
          length: 0,
        },
        configurable: true,
      });
    });

    await page.goto('/dev/tokens');

    // App should still render with professional default
    expect(await getDataTheme(page)).toBe('professional');

    // In-memory switching should still work
    const gamingOption = page.locator('[role="option"]:has-text("Gaming")');
    await gamingOption.click();
    expect(await getDataTheme(page)).toBe('gaming');
    await expect(gamingOption).toHaveAttribute('aria-selected', 'true');
  });

  // 9. Theme changes do not reload the page
  test('switching themes does not reload the page', async ({ page }) => {
    // Inject a navigation-detecting sentinel that survives client-side state but not full reload
    await page.evaluate(() => {
      (window as unknown as Record<string, unknown>).__noReload = true;
    });

    await page.click('[role="option"]:has-text("Gaming")');
    await page.click('[role="option"]:has-text("Premium")');
    await page.click('[role="option"]:has-text("Professional")');

    const noReload = await page.evaluate(() =>
      (window as unknown as Record<string, unknown>).__noReload,
    );
    expect(noReload).toBe(true);
  });

  // 10. Unrelated temporary UI state survives theme change
  test('unrelated in-page state is not reset by theme switching', async ({ page }) => {
    // Set a JS variable that would only survive without page reload
    await page.evaluate(() => {
      (window as unknown as Record<string, unknown>).__uiCounter = 42;
    });

    await page.click('[role="option"]:has-text("Gaming")');
    await page.click('[role="option"]:has-text("Premium")');

    const counter = await page.evaluate(() =>
      (window as unknown as Record<string, unknown>).__uiCounter,
    );
    expect(counter).toBe(42);
  });

  // 11. Keyboard navigation and selection
  test('keyboard navigation works within the listbox', async ({ page }) => {
    const options = page.locator('[role="option"]');
    const firstOption = options.first();

    // Focus first option and use ArrowDown
    await firstOption.focus();
    await page.keyboard.press('ArrowDown');
    await expect(options.nth(1)).toBeFocused();

    // Press ArrowDown again
    await page.keyboard.press('ArrowDown');
    await expect(options.nth(2)).toBeFocused();

    // Press Enter to select
    await page.keyboard.press('Enter');
    await expect(options.nth(2)).toHaveAttribute('aria-selected', 'true');
    expect(await getDataTheme(page)).toBe('gaming');
  });

  test('Home and End keys jump to first and last option', async ({ page }) => {
    const options = page.locator('[role="option"]');
    const count = await options.count();

    await options.nth(1).focus();
    await page.keyboard.press('Home');
    await expect(options.first()).toBeFocused();

    await page.keyboard.press('End');
    await expect(options.nth(count - 1)).toBeFocused();
  });

  // 12. Mobile layout and keyboard focus
  test('mobile layout — listbox is visible and options are focusable', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/dev/tokens');

    // Listbox must be present (list variant in mobile)
    const listbox = page.locator('[role="listbox"]').first();
    await expect(listbox).toBeVisible();

    // All options are present
    const options = page.locator('[role="option"]');
    await expect(options).toHaveCount(3);

    // Options are focusable via keyboard
    await options.first().focus();
    await expect(options.first()).toBeFocused();
    await page.keyboard.press('ArrowDown');
    await expect(options.nth(1)).toBeFocused();
  });
});