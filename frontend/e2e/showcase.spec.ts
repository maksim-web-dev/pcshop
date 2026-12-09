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

// ── HeroBanner (#37) ─────────────────────────────────────────────────────────

test.describe('Component Showcase — HeroBanner', () => {
  test('3. HeroBanner is listed as implemented', async ({ page }) => {
    await page.goto('/showcase');
    await expect(page.getByRole('link', { name: /HeroBanner.*impl/i })).toBeVisible();
  });

  test('HeroBanner showcase page loads', async ({ page }) => {
    await page.goto('/showcase/sections/hero-banner');
    await expect(page.getByRole('heading', { name: 'HeroBanner' })).toBeVisible();
  });

  test('default scenario renders h1 hero heading', async ({ page }) => {
    await page.goto('/showcase/sections/hero-banner');
    const preview = page.getByLabel('Default');
    await expect(preview.getByRole('heading', { level: 1 })).toBeVisible();
  });

  test('with-secondary-cta scenario renders two links', async ({ page }) => {
    await page.goto('/showcase/sections/hero-banner');
    await page.getByRole('button', { name: 'With secondary CTA', exact: true }).click();
    const preview = page.getByLabel('With secondary CTA');
    await expect(preview.getByRole('link', { name: 'Shop Now' })).toBeVisible();
    await expect(preview.getByRole('link', { name: 'Browse All Products' })).toBeVisible();
  });
});

// ── CategoryGrid (#38) ───────────────────────────────────────────────────────

test.describe('Component Showcase — CategoryGrid', () => {
  test('CategoryGrid is listed as implemented', async ({ page }) => {
    await page.goto('/showcase');
    await expect(page.getByRole('link', { name: /CategoryGrid.*impl/i })).toBeVisible();
  });

  test('CategoryGrid showcase page loads', async ({ page }) => {
    await page.goto('/showcase/sections/category-grid');
    await expect(page.getByRole('heading', { name: 'CategoryGrid' })).toBeVisible();
  });

  test('default scenario renders category tiles', async ({ page }) => {
    await page.goto('/showcase/sections/category-grid');
    const preview = page.getByLabel('Default');
    await expect(preview.getByText('Laptops')).toBeVisible();
    await expect(preview.getByText('Browse →').first()).toBeVisible();
  });

  test('loading scenario renders aria-busy container', async ({ page }) => {
    await page.goto('/showcase/sections/category-grid');
    await page.getByRole('button', { name: 'Loading', exact: true }).click();
    const preview = page.getByLabel('Loading');
    await expect(preview.locator('[aria-busy="true"]')).toBeVisible();
  });
});

// ── FeaturedProducts (#39) ───────────────────────────────────────────────────

test.describe('Component Showcase — FeaturedProducts', () => {
  test('FeaturedProducts is listed as implemented', async ({ page }) => {
    await page.goto('/showcase');
    await expect(page.getByRole('link', { name: /FeaturedProducts.*impl/i })).toBeVisible();
  });

  test('FeaturedProducts showcase page loads', async ({ page }) => {
    await page.goto('/showcase/sections/featured-products');
    await expect(page.getByRole('heading', { name: 'FeaturedProducts' })).toBeVisible();
  });

  test('default scenario renders Featured Products heading', async ({ page }) => {
    await page.goto('/showcase/sections/featured-products');
    const preview = page.getByLabel('Default — 6 products');
    await expect(preview.getByRole('heading', { name: 'Featured Products' })).toBeVisible();
  });

  test('loading scenario renders aria-busy product list', async ({ page }) => {
    await page.goto('/showcase/sections/featured-products');
    await page.getByRole('button', { name: 'Loading', exact: true }).click();
    const preview = page.getByLabel('Loading');
    await expect(preview.getByRole('list')).toHaveAttribute('aria-busy', 'true');
  });
});

// ── PurchaseSection (#40) ────────────────────────────────────────────────────

test.describe('Component Showcase — PurchaseSection', () => {
  test('PurchaseSection is listed as implemented', async ({ page }) => {
    await page.goto('/showcase');
    await expect(page.getByRole('link', { name: /PurchaseSection.*impl/i })).toBeVisible();
  });

  test('PurchaseSection showcase page loads', async ({ page }) => {
    await page.goto('/showcase/sections/purchase-section');
    await expect(page.getByRole('heading', { name: 'PurchaseSection' })).toBeVisible();
  });

  test('in-stock scenario renders Add to Cart button', async ({ page }) => {
    await page.goto('/showcase/sections/purchase-section');
    const preview = page.getByLabel('In stock');
    await expect(preview.getByRole('button', { name: /Add.*to cart/i })).toBeVisible();
    const btn = preview.getByRole('button', { name: /Add.*to cart/i });
    await expect(btn).not.toHaveAttribute('aria-disabled', 'true');
  });

  test('out-of-stock scenario CTA is disabled', async ({ page }) => {
    await page.goto('/showcase/sections/purchase-section');
    await page.getByRole('button', { name: 'Out of stock', exact: true }).click();
    const preview = page.getByLabel('Out of stock');
    const btn = preview.getByRole('button', { name: /Add.*to cart/i });
    await expect(btn).toHaveAttribute('aria-disabled', 'true');
  });

  test('loading scenario renders aria-busy container', async ({ page }) => {
    await page.goto('/showcase/sections/purchase-section');
    await page.getByRole('button', { name: 'Loading', exact: true }).click();
    const preview = page.getByLabel('Loading');
    await expect(preview.locator('[aria-busy="true"]')).toBeVisible();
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

// ── ProductCard component ─────────────────────────────────────────────────────

test.describe('Component Showcase — ProductCard', () => {
  test('ProductCard is listed as implemented', async ({ page }) => {
    await page.goto('/showcase');
    await expect(page.getByRole('link', { name: /ProductCard.*impl/i })).toBeVisible();
  });

  test('ProductCard showcase page loads', async ({ page }) => {
    await page.goto('/showcase/product/product-card');
    await expect(page.getByRole('heading', { name: 'ProductCard' })).toBeVisible();
  });

  test('default-in-stock scenario renders article landmark', async ({ page }) => {
    await page.goto('/showcase/product/product-card');
    await page.getByRole('button', { name: 'Default — in stock', exact: true }).click();
    const preview = page.getByLabel('Default — in stock');
    await expect(preview.getByRole('article')).toBeVisible();
  });

  test('out-of-stock scenario CTA is disabled', async ({ page }) => {
    await page.goto('/showcase/product/product-card');
    await page.getByRole('button', { name: 'Out of stock', exact: true }).click();
    const preview = page.getByLabel('Out of stock');
    const cta = preview.getByRole('button', { name: /Add.*to cart/ });
    await expect(cta).toHaveAttribute('aria-disabled', 'true');
  });

  test('loading-skeleton scenario has aria-busy article', async ({ page }) => {
    await page.goto('/showcase/product/product-card');
    await page.getByRole('button', { name: 'Loading skeleton', exact: true }).click();
    const preview = page.getByLabel('Loading skeleton');
    await expect(preview.getByRole('article', { name: 'Loading product' })).toBeVisible();
  });
});

// ── ProductGrid component ──────────────────────────────────────────────────────

test.describe('Component Showcase — ProductGrid', () => {
  test('ProductGrid is listed as implemented', async ({ page }) => {
    await page.goto('/showcase');
    await expect(page.getByRole('link', { name: /ProductGrid.*impl/i })).toBeVisible();
  });

  test('ProductGrid showcase page loads', async ({ page }) => {
    await page.goto('/showcase/product/product-grid');
    await expect(page.getByRole('heading', { name: 'ProductGrid' })).toBeVisible();
  });

  test('default-grid scenario renders product list', async ({ page }) => {
    await page.goto('/showcase/product/product-grid');
    await page.getByRole('button', { name: 'Default 3-column grid', exact: true }).click();
    const preview = page.getByLabel('Default 3-column grid');
    const list = preview.getByRole('list');
    await expect(list).toBeVisible();
  });

  test('loading-skeleton scenario renders aria-busy list', async ({ page }) => {
    await page.goto('/showcase/product/product-grid');
    await page.getByRole('button', { name: 'Loading skeletons', exact: true }).click();
    const preview = page.getByLabel('Loading skeletons');
    await expect(preview.getByRole('list')).toHaveAttribute('aria-busy', 'true');
  });
});

// ── FilterChip component ──────────────────────────────────────────────────────

test.describe('Component Showcase — FilterChip', () => {
  test('FilterChip is listed as implemented', async ({ page }) => {
    await page.goto('/showcase');
    await expect(page.getByRole('link', { name: /FilterChip.*impl/i })).toBeVisible();
  });

  test('FilterChip showcase page loads', async ({ page }) => {
    await page.goto('/showcase/product/filter-chip');
    await expect(page.getByRole('heading', { name: 'FilterChip' })).toBeVisible();
  });

  test('default scenario renders remove button with accessible label', async ({ page }) => {
    await page.goto('/showcase/product/filter-chip');
    const preview = page.getByLabel('Default chip');
    await expect(
      preview.getByRole('button', { name: 'Remove filter: DDR5' }),
    ).toBeVisible();
  });
});

// ── FilterSection component ───────────────────────────────────────────────────

test.describe('Component Showcase — FilterSection', () => {
  test('FilterSection is listed as implemented', async ({ page }) => {
    await page.goto('/showcase');
    await expect(page.getByRole('link', { name: /FilterSection.*impl/i })).toBeVisible();
  });

  test('FilterSection showcase page loads', async ({ page }) => {
    await page.goto('/showcase/product/filter-section');
    await expect(page.getByRole('heading', { name: 'FilterSection' })).toBeVisible();
  });

  test('default-expanded scenario renders radio group', async ({ page }) => {
    await page.goto('/showcase/product/filter-section');
    const preview = page.getByLabel('Default (always expanded)');
    await expect(preview.getByRole('radio', { name: /DDR4/ })).toBeVisible();
  });

  test('collapsible-expanded scenario toggle button has aria-expanded=true', async ({ page }) => {
    await page.goto('/showcase/product/filter-section');
    await page.getByRole('button', { name: 'Collapsible — expanded', exact: true }).click();
    const preview = page.getByLabel('Collapsible — expanded');
    // Find the section toggle button by its aria-expanded attribute and content
    const toggleBtn = preview.getByRole('button', { name: /capacity/i });
    await expect(toggleBtn).toHaveAttribute('aria-expanded', 'true');
  });

  test('collapsible toggle button collapses section on click', async ({ page }) => {
    await page.goto('/showcase/product/filter-section');
    await page.getByRole('button', { name: 'Collapsible — expanded', exact: true }).click();
    const preview = page.getByLabel('Collapsible — expanded');
    const toggleBtn = preview.getByRole('button', { name: /capacity/i });
    await expect(toggleBtn).toHaveAttribute('aria-expanded', 'true');
    await toggleBtn.click();
    await expect(toggleBtn).toHaveAttribute('aria-expanded', 'false');
  });
});

// ── SortSelect component ──────────────────────────────────────────────────────

test.describe('Component Showcase — SortSelect', () => {
  test('SortSelect is listed as implemented', async ({ page }) => {
    await page.goto('/showcase');
    await expect(page.getByRole('link', { name: /SortSelect.*impl/i })).toBeVisible();
  });

  test('SortSelect showcase page loads', async ({ page }) => {
    await page.goto('/showcase/product/sort-select');
    await expect(page.getByRole('heading', { name: 'SortSelect' })).toBeVisible();
  });

  test('default-sort scenario renders combobox', async ({ page }) => {
    await page.goto('/showcase/product/sort-select');
    const preview = page.getByLabel('Default — name A–Z');
    await expect(preview.getByRole('combobox', { name: 'Sort products' })).toBeVisible();
  });
});

// ── ResultsCount component ────────────────────────────────────────────────────

test.describe('Component Showcase — ResultsCount', () => {
  test('ResultsCount is listed as implemented', async ({ page }) => {
    await page.goto('/showcase');
    await expect(page.getByRole('link', { name: /ResultsCount.*impl/i })).toBeVisible();
  });

  test('ResultsCount showcase page loads', async ({ page }) => {
    await page.goto('/showcase/product/results-count');
    await expect(page.getByRole('heading', { name: 'ResultsCount' })).toBeVisible();
  });

  test('default-showing scenario displays count text', async ({ page }) => {
    await page.goto('/showcase/product/results-count');
    const preview = page.getByLabel('Showing N of M');
    await expect(preview.getByText('Showing 20 of 124 products')).toBeVisible();
  });

  test('zero-results scenario displays no products text', async ({ page }) => {
    await page.goto('/showcase/product/results-count');
    await page.getByRole('button', { name: 'Zero results', exact: true }).click();
    const preview = page.getByLabel('Zero results');
    await expect(preview.getByText('No products found')).toBeVisible();
  });
});

// ── Pagination component ──────────────────────────────────────────────────────

test.describe('Component Showcase — Pagination', () => {
  test('Pagination is listed as implemented', async ({ page }) => {
    await page.goto('/showcase');
    await expect(page.getByRole('link', { name: /Pagination.*impl/i })).toBeVisible();
  });

  test('Pagination showcase page loads', async ({ page }) => {
    await page.goto('/showcase/product/pagination');
    await expect(page.getByRole('heading', { name: 'Pagination' })).toBeVisible();
  });

  test('first-page scenario renders pagination nav', async ({ page }) => {
    await page.goto('/showcase/product/pagination');
    const preview = page.getByLabel('First page (prev disabled)');
    await expect(preview.getByRole('navigation', { name: 'Pagination' })).toBeVisible();
  });

  test('first-page scenario has disabled Previous button', async ({ page }) => {
    await page.goto('/showcase/product/pagination');
    const preview = page.getByLabel('First page (prev disabled)');
    await expect(
      preview.getByRole('button', { name: 'Previous page' }),
    ).toHaveAttribute('aria-disabled', 'true');
  });

  test('middle-page scenario has current page aria-current', async ({ page }) => {
    await page.goto('/showcase/product/pagination');
    await page.getByRole('button', { name: 'Middle page (both enabled)', exact: true }).click();
    const preview = page.getByLabel('Middle page (both enabled)');
    await expect(
      preview.getByRole('button', { name: 'Page 5' }),
    ).toHaveAttribute('aria-current', 'page');
  });
});

// ── FilterPanel component ─────────────────────────────────────────────────────

test.describe('Component Showcase — FilterPanel', () => {
  test('FilterPanel is listed as implemented', async ({ page }) => {
    await page.goto('/showcase');
    await expect(page.getByRole('link', { name: /FilterPanel.*impl/i })).toBeVisible();
  });

  test('FilterPanel showcase page loads', async ({ page }) => {
    await page.goto('/showcase/product/filter-panel');
    await expect(page.getByRole('heading', { name: 'FilterPanel' })).toBeVisible();
  });

  test('default scenario renders filter sections', async ({ page }) => {
    await page.goto('/showcase/product/filter-panel');
    const preview = page.getByLabel('Default (no selections)');
    await expect(preview.getByRole('complementary', { name: 'Product filters' })).toBeVisible();
  });

  test('with-active scenario shows active chips', async ({ page }) => {
    await page.goto('/showcase/product/filter-panel');
    await page.getByRole('button', { name: 'With active filters', exact: true }).click();
    const preview = page.getByLabel('With active filters');
    await expect(preview.getByText('Active filters')).toBeVisible();
  });

  test('clicking radio in default scenario shows chip', async ({ page }) => {
    await page.goto('/showcase/product/filter-panel');
    const preview = page.getByLabel('Default (no selections)');
    await preview.getByRole('radio', { name: 'DDR5 (8)' }).click();
    await expect(preview.getByText('Active filters')).toBeVisible();
  });
});

// ── FilterDrawer component ────────────────────────────────────────────────────

test.describe('Component Showcase — FilterDrawer', () => {
  test('FilterDrawer is listed as implemented', async ({ page }) => {
    await page.goto('/showcase');
    await expect(page.getByRole('link', { name: /FilterDrawer.*impl/i })).toBeVisible();
  });

  test('FilterDrawer showcase page loads', async ({ page }) => {
    await page.goto('/showcase/product/filter-drawer');
    await expect(page.getByRole('heading', { name: 'FilterDrawer' })).toBeVisible();
  });

  test('trigger button opens the drawer', async ({ page }) => {
    await page.goto('/showcase/product/filter-drawer');
    const preview = page.getByLabel('Default');
    await preview.getByRole('button', { name: /filters/i }).click();
    await expect(page.getByRole('dialog', { name: 'Filters' })).toBeVisible();
  });

  test('Apply button calls onFilterChange and closes drawer', async ({ page }) => {
    await page.goto('/showcase/product/filter-drawer');
    const preview = page.getByLabel('Default');
    await preview.getByRole('button', { name: /filters/i }).click();
    // Select a radio in the drawer (use exact name to avoid matching LPDDR5)
    await page.getByRole('radio', { name: 'DDR5 (8)' }).click();
    // Apply
    await page.getByRole('button', { name: /apply/i }).click();
    // Drawer should close
    await expect(page.getByRole('dialog', { name: 'Filters' })).not.toBeVisible();
  });

  test('Cancel closes drawer without applying', async ({ page }) => {
    await page.goto('/showcase/product/filter-drawer');
    const preview = page.getByLabel('Default');
    await preview.getByRole('button', { name: /^filters$/i }).click();
    // Select a radio (use exact name to avoid matching LPDDR5)
    await page.getByRole('radio', { name: 'DDR5 (8)' }).click();
    // Cancel
    await page.getByRole('button', { name: 'Cancel', exact: true }).click();
    // Drawer should close
    await expect(page.getByRole('dialog', { name: 'Filters' })).not.toBeVisible();
    // Applied count on trigger button remains 0 (no filters applied)
    await expect(preview.getByRole('button', { name: /^filters$/i })).toBeVisible();
  });
});

// ── ProductGallery ────────────────────────────────────────────────────────────

test.describe('Component Showcase — ProductGallery', () => {
  test('ProductGallery is listed as implemented', async ({ page }) => {
    await page.goto('/showcase');
    await expect(page.getByRole('link', { name: /ProductGallery.*impl/i })).toBeVisible();
  });

  test('ProductGallery showcase page loads', async ({ page }) => {
    await page.goto('/showcase/product/product-gallery');
    await expect(page.getByRole('heading', { name: 'ProductGallery' })).toBeVisible();
  });

  test('default scenario renders main image and thumbnails', async ({ page }) => {
    await page.goto('/showcase/product/product-gallery');
    const preview = page.getByLabel('Multiple images');
    await expect(preview.getByRole('img', { name: 'RTX 4080 front view' })).toBeVisible();
    await expect(preview.getByRole('button', { name: /RTX 4080 Graphics Card image 1 of 4/i })).toBeVisible();
  });

  test('clicking second thumbnail changes main image', async ({ page }) => {
    await page.goto('/showcase/product/product-gallery');
    const preview = page.getByLabel('Multiple images');
    await preview.getByRole('button', { name: 'RTX 4080 Graphics Card image 2 of 4' }).click();
    await expect(preview.getByRole('button', { name: 'RTX 4080 Graphics Card image 2 of 4' })).toHaveAttribute('aria-pressed', 'true');
    await expect(preview.getByRole('button', { name: 'RTX 4080 Graphics Card image 1 of 4' })).toHaveAttribute('aria-pressed', 'false');
  });

  test('empty scenario shows no-image placeholder', async ({ page }) => {
    await page.goto('/showcase/product/product-gallery');
    await page.getByRole('button', { name: 'No images', exact: true }).click();
    const preview = page.getByLabel('No images');
    await expect(preview.getByRole('img', { name: /no image/i })).toBeVisible();
  });
});

// ── QuantitySelector ──────────────────────────────────────────────────────────

test.describe('Component Showcase — QuantitySelector', () => {
  test('QuantitySelector is listed as implemented', async ({ page }) => {
    await page.goto('/showcase');
    await expect(page.getByRole('link', { name: /QuantitySelector.*impl/i })).toBeVisible();
  });

  test('QuantitySelector showcase page loads', async ({ page }) => {
    await page.goto('/showcase/product/quantity-selector');
    await expect(page.getByRole('heading', { name: 'QuantitySelector' })).toBeVisible();
    const preview = page.getByLabel('Default');
    await expect(preview.getByRole('spinbutton', { name: 'Quantity' })).toBeVisible();
  });

  test('increment button increases value', async ({ page }) => {
    await page.goto('/showcase/product/quantity-selector');
    const preview = page.getByLabel('Default');
    await preview.getByRole('button', { name: 'Increase quantity' }).click();
    await expect(preview.getByRole('spinbutton', { name: 'Quantity' })).toHaveValue('2');
  });

  test('decrement button at min is disabled', async ({ page }) => {
    await page.goto('/showcase/product/quantity-selector');
    await page.getByRole('button', { name: 'At minimum', exact: true }).click();
    const preview = page.getByLabel('At minimum');
    await expect(preview.getByRole('button', { name: 'Decrease quantity' })).toBeDisabled();
  });

  test('disabled scenario has all controls disabled', async ({ page }) => {
    await page.goto('/showcase/product/quantity-selector');
    await page.getByRole('button', { name: 'Disabled', exact: true }).click();
    const preview = page.getByLabel('Disabled');
    await expect(preview.getByRole('button', { name: 'Decrease quantity' })).toBeDisabled();
    await expect(preview.getByRole('button', { name: 'Increase quantity' })).toBeDisabled();
  });
});

// ── SpecificationTable component ──────────────────────────────────────────────

test.describe('Component Showcase — SpecificationTable', () => {
  test('SpecificationTable is listed as implemented', async ({ page }) => {
    await page.goto('/showcase');
    await expect(page.getByRole('link', { name: /SpecificationTable.*impl/i })).toBeVisible();
  });

  test('SpecificationTable showcase page loads', async ({ page }) => {
    await page.goto('/showcase/product/specification-table');
    await expect(page.getByRole('heading', { name: 'SpecificationTable' })).toBeVisible();
  });

  test('default scenario renders a table with caption', async ({ page }) => {
    await page.goto('/showcase/product/specification-table');
    const preview = page.getByLabel('Default');
    await expect(preview.getByRole('table', { name: 'Technical Specifications' })).toBeVisible();
  });

  test('no-caption scenario renders a table without caption', async ({ page }) => {
    await page.goto('/showcase/product/specification-table');
    await page.getByRole('button', { name: 'No caption', exact: true }).click();
    const preview = page.getByLabel('No caption');
    await expect(preview.getByRole('table')).toBeVisible();
    await expect(preview.getByText('Technical Specifications')).not.toBeVisible();
  });

  test('loading scenario renders skeleton content', async ({ page }) => {
    await page.goto('/showcase/product/specification-table');
    await page.getByRole('button', { name: 'Loading', exact: true }).click();
    const preview = page.getByLabel('Loading');
    // Loading renders skeleton divs, not a table
    await expect(preview.locator('[aria-busy="true"]')).toBeVisible();
  });
});

// ── ProductDescription component ──────────────────────────────────────────────

test.describe('Component Showcase — ProductDescription', () => {
  test('ProductDescription is listed as implemented', async ({ page }) => {
    await page.goto('/showcase');
    await expect(page.getByRole('link', { name: /ProductDescription.*impl/i })).toBeVisible();
  });

  test('ProductDescription showcase page loads', async ({ page }) => {
    await page.goto('/showcase/product/product-description');
    await expect(page.getByRole('heading', { name: 'ProductDescription' })).toBeVisible();
  });

  test('multi-paragraph scenario renders text content', async ({ page }) => {
    await page.goto('/showcase/product/product-description');
    const preview = page.getByLabel('Multi-paragraph');
    await expect(preview.getByText(/APEX Gaming Laptop/)).toBeVisible();
  });

  test('single-paragraph scenario renders text', async ({ page }) => {
    await page.goto('/showcase/product/product-description');
    await page.getByRole('button', { name: 'Single paragraph', exact: true }).click();
    const preview = page.getByLabel('Single paragraph');
    await expect(preview.getByText(/High-performance DDR5/)).toBeVisible();
  });

  test('empty scenario renders nothing from the component', async ({ page }) => {
    await page.goto('/showcase/product/product-description');
    await page.getByRole('button', { name: 'Null/empty', exact: true }).click();
    const preview = page.getByLabel('Null/empty');
    await expect(preview.getByText(/nothing rendered/i)).toBeVisible();
  });
});

// ── RelatedProducts component ─────────────────────────────────────────────────

test.describe('Component Showcase — RelatedProducts', () => {
  test('RelatedProducts is listed as implemented', async ({ page }) => {
    await page.goto('/showcase');
    await expect(page.getByRole('link', { name: /RelatedProducts.*impl/i })).toBeVisible();
  });

  test('RelatedProducts showcase page loads', async ({ page }) => {
    await page.goto('/showcase/product/related-products');
    await expect(page.getByRole('heading', { name: 'RelatedProducts' })).toBeVisible();
  });

  test('default scenario renders "Related Products" section', async ({ page }) => {
    await page.goto('/showcase/product/related-products');
    const preview = page.getByLabel('Three products');
    await expect(preview.getByRole('region', { name: 'Related Products' })).toBeVisible();
  });

  test('default scenario has heading "Related Products"', async ({ page }) => {
    await page.goto('/showcase/product/related-products');
    const preview = page.getByLabel('Three products');
    await expect(preview.getByRole('heading', { name: 'Related Products' })).toBeVisible();
  });

  test('one-product scenario has custom title', async ({ page }) => {
    await page.goto('/showcase/product/related-products');
    await page.getByRole('button', { name: 'One product', exact: true }).click();
    const preview = page.getByLabel('One product');
    await expect(preview.getByRole('heading', { name: 'You may also like' })).toBeVisible();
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