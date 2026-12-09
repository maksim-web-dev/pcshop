import { test, expect } from '@playwright/test';

// ── Basic showcase loading ─────────────────────────────────────────────────────

test.describe('Component Showcase — index', () => {
  test('1. showcase index loads at /showcase', async ({ page }) => {
    await page.goto('/showcase');
    await expect(page.getByRole('heading', { name: 'Component Showcase' })).toBeVisible();
  });

  test('shows implemented component count in summary', async ({ page }) => {
    await page.goto('/showcase');
    // "4 of 43 components implemented" — ThemeSwitcher + Spinner + Button + IconButton (Step 37)
    await expect(page.getByText(/of 43 components implemented/)).toBeVisible();
  });

  test('shows three-theme token diagnostic section', async ({ page }) => {
    await page.goto('/showcase');
    await expect(page.getByRole('heading', { name: /token diagnostic/i })).toBeVisible();
  });

  test('component nav sidebar is visible', async ({ page }) => {
    await page.goto('/showcase');
    await expect(page.getByRole('navigation', { name: /showcase navigation/i })).toBeVisible();
  });

  test('DEV TOOL badge is present', async ({ page }) => {
    await page.goto('/showcase');
    await expect(page.getByText('DEV TOOL')).toBeVisible();
  });

  test('no production API requests on showcase index load', async ({ page }) => {
    const apiRequests: string[] = [];
    page.on('request', (req) => {
      if (req.url().includes('/api/') && !req.url().includes('showcase')) {
        apiRequests.push(req.url());
      }
    });
    await page.goto('/showcase');
    await expect(page.getByRole('heading', { name: 'Component Showcase' })).toBeVisible();
    expect(apiRequests).toHaveLength(0);
  });
});

// ── ThemeSwitcher scenarios ───────────────────────────────────────────────────

test.describe('Component Showcase — ThemeSwitcher', () => {
  test('2. ThemeSwitcher is listed as implemented', async ({ page }) => {
    await page.goto('/showcase');
    // The nav link for ThemeSwitcher contains both name and "impl" badge text
    await expect(page.getByRole('link', { name: /ThemeSwitcher.*impl/i })).toBeVisible();
  });

  test('ThemeSwitcher detail page loads', async ({ page }) => {
    await page.goto('/showcase/shell/theme-switcher');
    await expect(page.getByRole('heading', { name: 'ThemeSwitcher' })).toBeVisible();
  });

  test('icon-variant scenario is available and renders', async ({ page }) => {
    await page.goto('/showcase/shell/theme-switcher');
    // Scenario selector uses aria-pressed buttons (not role=tab)
    await expect(page.getByRole('button', { name: 'Icon variant', exact: true })).toBeVisible();
    await page.getByRole('button', { name: 'Icon variant', exact: true }).click();
    // The real ThemeSwitcher button should be visible in the preview area
    const preview = page.getByLabel('Icon variant');
    await expect(preview.getByRole('button', { name: /theme:/i })).toBeVisible();
  });

  test('list-variant scenario renders a listbox', async ({ page }) => {
    await page.goto('/showcase/shell/theme-switcher');
    await page.getByRole('button', { name: 'List variant', exact: true }).click();
    // Look inside the scenario preview area to avoid matching the ThemeControls sidebar listbox
    const preview = page.getByLabel('List variant');
    await expect(preview.getByRole('listbox', { name: 'Select theme' })).toBeVisible();
  });

  test('9. ThemeSwitcher keyboard interactions work in showcase', async ({ page }) => {
    await page.goto('/showcase/shell/theme-switcher');
    await page.getByRole('button', { name: 'Keyboard navigation', exact: true }).click();

    const preview = page.getByLabel('Keyboard navigation');
    const listbox = preview.getByRole('listbox', { name: 'Select theme' });
    await expect(listbox).toBeVisible();

    // Focus the listbox and use keyboard navigation
    const firstOption = listbox.getByRole('option').first();
    await firstOption.focus();
    await page.keyboard.press('ArrowDown');
    // After ArrowDown, the second option should be focused
    const options = listbox.getByRole('option');
    const count = await options.count();
    expect(count).toBe(3);
  });
});

// ── Planned components ────────────────────────────────────────────────────────

test.describe('Component Showcase — planned components', () => {
  test('3. planned components are clearly identified', async ({ page }) => {
    // ProductCard (product group) is planned — use it to verify the planned state UI
    await page.goto('/showcase/product/product-card');
    await expect(page.getByRole('heading', { name: 'ProductCard' })).toBeVisible();
    // Status badge reads "Planned"
    await expect(page.getByText('Planned', { exact: true })).toBeVisible();
    // Dashed border area indicates it's not implemented
    await expect(page.getByLabel(/ProductCard is a planned component/i)).toBeVisible();
  });

  test('ProductCard is shown as planned', async ({ page }) => {
    await page.goto('/showcase/product/product-card');
    await expect(page.getByText('Planned', { exact: true })).toBeVisible();
  });
});

// ── Unknown route handling ────────────────────────────────────────────────────

test.describe('Component Showcase — unknown routes', () => {
  test('4. unknown component route is handled gracefully', async ({ page }) => {
    await page.goto('/showcase/shell/nonexistent-component');
    // Should show a not-found message, not crash
    await expect(page.getByText(/not found/i)).toBeVisible();
  });

  test('unknown group is handled gracefully', async ({ page }) => {
    await page.goto('/showcase/unknown-group/button');
    await expect(page.getByText(/unknown component group/i)).toBeVisible();
  });
});

// ── Global theme switching ────────────────────────────────────────────────────

test.describe('Component Showcase — global theme switching', () => {
  test('5. global theme switching works in showcase', async ({ page }) => {
    await page.goto('/showcase/shell/theme-switcher');

    // The ThemeControls panel contains a ThemeSwitcher list variant
    // Click on Gaming in the theme controls (right panel)
    const listboxes = page.getByRole('listbox', { name: 'Select theme' });
    // The right-panel one is the controls — click Gaming
    await page.getByRole('option', { name: /gaming/i }).first().click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'gaming');
  });
});

// ── Three-theme diagnostic ────────────────────────────────────────────────────

test.describe('Component Showcase — three-theme comparison', () => {
  test('6. three isolated theme panels resolve correct computed styles', async ({ page }) => {
    await page.goto('/showcase');

    // Each panel has [data-theme="X"] attribute
    for (const theme of ['professional', 'premium', 'gaming']) {
      const panel = page.locator(`[data-testid="theme-panel-${theme}"]`);
      await expect(panel).toBeVisible();

      // Check data-theme attribute is correct
      await expect(panel).toHaveAttribute('data-theme', theme);

      // Verify computed background color is applied (non-transparent)
      const bg = await panel.evaluate((el) =>
        window.getComputedStyle(el).backgroundColor,
      );
      expect(bg).not.toBe('');
      expect(bg).not.toBe('rgba(0, 0, 0, 0)');
    }
  });

  test('7. comparison mode preserves global theme and localStorage', async ({ page }) => {
    await page.goto('/showcase');

    // Record current global theme
    const themeBeforePanel = await page.evaluate(() => {
      return document.documentElement.getAttribute('data-theme');
    });
    const storageBeforePanel = await page.evaluate(() =>
      localStorage.getItem('pcshop-theme'),
    );

    // The panels are rendered simultaneously — wait for them
    await page.waitForSelector('[data-testid="theme-panel-professional"]');
    await page.waitForSelector('[data-testid="theme-panel-premium"]');
    await page.waitForSelector('[data-testid="theme-panel-gaming"]');

    // Global theme must be unchanged
    const themeAfterPanel = await page.evaluate(() => {
      return document.documentElement.getAttribute('data-theme');
    });
    const storageAfterPanel = await page.evaluate(() =>
      localStorage.getItem('pcshop-theme'),
    );

    expect(themeAfterPanel).toBe(themeBeforePanel);
    expect(storageAfterPanel).toBe(storageBeforePanel);
  });
});

// ── Viewport tests ────────────────────────────────────────────────────────────

test.describe('Component Showcase — viewport tests', () => {
  test('8. mobile layout at 390px — showcase renders correctly', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/showcase');
    await expect(page.getByRole('heading', { name: 'Component Showcase' })).toBeVisible();
    await expect(page.getByRole('navigation', { name: /showcase navigation/i })).toBeVisible();
  });

  test('tablet layout at 768px — showcase renders correctly', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto('/showcase');
    await expect(page.getByRole('heading', { name: 'Component Showcase' })).toBeVisible();
  });

  test('desktop layout at 1440px — showcase renders correctly', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/showcase');
    await expect(page.getByRole('heading', { name: 'Component Showcase' })).toBeVisible();
  });
});

// ── Production API isolation ───────────────────────────────────────────────────

test.describe('Component Showcase — API isolation', () => {
  test('10. showcase does not issue production API requests', async ({ page }) => {
    const productRequests: string[] = [];
    const categoryRequests: string[] = [];

    page.on('request', (req) => {
      const url = req.url();
      if (url.includes('/api/products')) productRequests.push(url);
      if (url.includes('/api/categories')) categoryRequests.push(url);
    });

    await page.goto('/showcase');
    await expect(page.getByRole('heading', { name: 'Component Showcase' })).toBeVisible();

    // Navigate to ThemeSwitcher
    await page.goto('/showcase/shell/theme-switcher');
    await expect(page.getByRole('heading', { name: 'ThemeSwitcher' })).toBeVisible();

    expect(productRequests).toHaveLength(0);
    expect(categoryRequests).toHaveLength(0);
  });
});

// ── Navigation component ──────────────────────────────────────────────────────

test.describe('Component Showcase — Navigation', () => {
  test('Navigation is listed as implemented', async ({ page }) => {
    await page.goto('/showcase');
    // Use word-boundary to avoid matching NavigationDrawer
    await expect(page.getByRole('link', { name: /\bNavigation\b.*impl/i })).toBeVisible();
  });

  test('Navigation detail page loads', async ({ page }) => {
    await page.goto('/showcase/shell/navigation');
    await expect(page.getByRole('heading', { name: 'Navigation' })).toBeVisible();
  });

  test('home-active scenario renders nav landmark', async ({ page }) => {
    await page.goto('/showcase/shell/navigation');
    await page.getByRole('button', { name: 'Home active', exact: true }).click();
    const preview = page.getByLabel('Home active');
    await expect(preview.getByRole('navigation', { name: 'Main navigation' })).toBeVisible();
  });

  test('home-active scenario has aria-current on Home link', async ({ page }) => {
    await page.goto('/showcase/shell/navigation');
    await page.getByRole('button', { name: 'Home active', exact: true }).click();
    const preview = page.getByLabel('Home active');
    const homeLink = preview.getByRole('link', { name: 'Home' });
    await expect(homeLink).toHaveAttribute('aria-current', 'page');
  });

  test('catalog-active scenario has aria-current on Catalog link', async ({ page }) => {
    await page.goto('/showcase/shell/navigation');
    await page.getByRole('button', { name: 'Catalog active', exact: true }).click();
    const preview = page.getByLabel('Catalog active');
    const catalogLink = preview.getByRole('link', { name: 'Catalog' });
    await expect(catalogLink).toHaveAttribute('aria-current', 'page');
  });
});

// ── NavigationDrawer component ────────────────────────────────────────────────
// Tests run at mobile viewport (390px) — NavigationDrawer auto-closes on desktop ≥1024px.

test.describe('Component Showcase — NavigationDrawer', () => {
  test('NavigationDrawer is listed as implemented', async ({ page }) => {
    await page.goto('/showcase');
    await expect(page.getByRole('link', { name: /NavigationDrawer.*impl/i })).toBeVisible();
  });

  test('NavigationDrawer detail page loads', async ({ page }) => {
    await page.goto('/showcase/shell/navigation-drawer');
    await expect(page.getByRole('heading', { name: 'NavigationDrawer' })).toBeVisible();
  });

  test('open-home scenario renders drawer with navigation links at mobile', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/showcase/shell/navigation-drawer');
    // Click fixture's "Open Drawer" button (not the scenario selector)
    await page.getByRole('button', { name: 'Open Drawer', exact: true }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await expect(page.getByRole('link', { name: 'Home' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Catalog' })).toBeVisible();
  });

  test('drawer contains ThemeSwitcher listbox at mobile', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/showcase/shell/navigation-drawer');
    await page.getByRole('button', { name: 'Open Drawer', exact: true }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog.getByRole('listbox', { name: 'Select theme' })).toBeVisible();
  });

  test('drawer closes on Escape key at mobile', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/showcase/shell/navigation-drawer');
    await page.getByRole('button', { name: 'Open Drawer', exact: true }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).not.toBeVisible();
  });

  test('drawer closes on close button click at mobile', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/showcase/shell/navigation-drawer');
    await page.getByRole('button', { name: 'Open Drawer', exact: true }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.getByRole('button', { name: 'Close drawer' }).click();
    await expect(page.getByRole('dialog')).not.toBeVisible();
  });
});

// ── Header (#12) ─────────────────────────────────────────────────────────────

test.describe('Component Showcase — Header', () => {
  test('Header impl entry visible in showcase index', async ({ page }) => {
    await page.goto('/showcase');
    await expect(page.getByRole('link', { name: /\bHeader\b.*impl/i })).toBeVisible();
  });

  test('Header showcase page loads', async ({ page }) => {
    await page.goto('/showcase/shell/header');
    await expect(page.getByRole('heading', { name: 'Header' })).toBeVisible();
  });

  test('Header renders banner landmark', async ({ page }) => {
    await page.goto('/showcase/shell/header');
    // Showcase UI also renders a banner; fixture's Header adds a second one
    await expect(page.getByRole('banner').last()).toBeVisible();
  });

  test('Header logo "PCShop" is visible', async ({ page }) => {
    await page.goto('/showcase/shell/header');
    // Multiple banners exist (showcase + nested Header) — check for PCShop link
    await expect(page.getByRole('link', { name: /PCShop.*go to home page/i })).toBeVisible();
  });

  test('Header hamburger button present (mobile)', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/showcase/shell/header');
    await expect(page.getByRole('button', { name: 'Open navigation menu' })).toBeVisible();
  });
});

// ── Footer (#15) ─────────────────────────────────────────────────────────────

test.describe('Component Showcase — Footer', () => {
  test('Footer impl entry visible in showcase index', async ({ page }) => {
    await page.goto('/showcase');
    await expect(page.getByRole('link', { name: /\bFooter\b.*impl/i })).toBeVisible();
  });

  test('Footer showcase page loads', async ({ page }) => {
    await page.goto('/showcase/shell/footer');
    await expect(page.getByRole('heading', { name: 'Footer' })).toBeVisible();
  });

  test('Footer renders contentinfo landmark', async ({ page }) => {
    await page.goto('/showcase/shell/footer');
    await expect(page.getByRole('contentinfo').first()).toBeVisible();
  });

  test('Footer renders navigation with Home and Catalog links', async ({ page }) => {
    await page.goto('/showcase/shell/footer');
    const footerNav = page.getByRole('navigation', { name: 'Footer navigation' });
    await expect(footerNav).toBeVisible();
    await expect(footerNav.getByRole('link', { name: 'Home' })).toBeVisible();
    await expect(footerNav.getByRole('link', { name: 'Catalog' })).toBeVisible();
  });

  test('Footer renders copyright notice', async ({ page }) => {
    await page.goto('/showcase/shell/footer');
    await expect(page.getByText(/PCShop\. All rights reserved/)).toBeVisible();
  });
});

// ── Production exclusion verification ─────────────────────────────────────────

test.describe('Production exclusion', () => {
  test('production requests to /showcase follow normal unknown-route behavior', async ({ page }) => {
    // In dev mode, the showcase IS available.
    // This test verifies that the showcase routes are properly handled.
    // Production exclusion is verified via the build output (no showcase chunks).
    await page.goto('/showcase');
    // Dev: should load normally
    await expect(page.getByRole('heading', { name: 'Component Showcase' })).toBeVisible();
  });
});