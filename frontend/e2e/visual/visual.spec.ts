import { type Page, test, expect } from '@playwright/test';
import { prepareForScreenshot, mockPlaceholderImages, type ThemeName } from './helpers.js';

// ── Constants ─────────────────────────────────────────────────────────────────

const LAPTOP_TYPE_ID = '44560349-d83e-4240-8019-e0ab4cacfbc2';
const VALID_PRODUCT_ID = '9982194b-34bc-4e0b-b3eb-e6bcba928e3a';

const THEMES: ThemeName[] = ['professional', 'premium', 'gaming'];

const VIEWPORTS = [
  { width: 1440, height: 900, label: '1440' },
  { width: 768, height: 1024, label: '768' },
  { width: 390, height: 844, label: '390' },
] as const;

interface PageConfig {
  slug: string;
  url: string;
  waitForContent: (page: Page) => Promise<void>;
}

// CatalogPage uses a stable productTypeId to show a filled catalog state
const PAGES: PageConfig[] = [
  {
    slug: 'home',
    url: '/',
    waitForContent: async (page) => {
      // Featured products section must be loaded (Add to Cart buttons visible)
      await page.getByRole('button', { name: /add .* to cart/i }).first().waitFor({ timeout: 15_000 });
    },
  },
  {
    slug: 'catalog',
    url: `/catalog?productTypeId=${LAPTOP_TYPE_ID}`,
    waitForContent: async (page) => {
      await expect(page.getByRole('heading', { name: 'Catalog' })).toBeVisible();
      await page.getByRole('button', { name: /add .* to cart/i }).first().waitFor({ timeout: 15_000 });
    },
  },
  {
    slug: 'product',
    url: `/product/${VALID_PRODUCT_ID}`,
    waitForContent: async (page) => {
      await page.getByRole('heading', { name: 'ASUS ROG Strix GT35', level: 1 }).waitFor({ timeout: 15_000 });
      // Related products load in a separate async query; wait for network to settle before screenshot
      await page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
    },
  },
  {
    slug: 'not-found',
    // /non-existent-page hits the catch-all Route → NotFoundPage (not ProductPage's ProductNotFound)
    url: '/non-existent-page',
    waitForContent: async (page) => {
      // Wait for NotFoundPage h1
      await page.getByRole('heading', { name: 'Page Not Found', level: 1 }).waitFor({ timeout: 15_000 });
      // 404 decorative indicator (aria-hidden <p>)
      await expect(page.locator('p[aria-hidden="true"]')).toContainText('404');
      // CTA links
      await expect(page.getByRole('link', { name: 'Browse all products' })).toBeVisible();
      await expect(page.getByRole('link', { name: 'Go to Home', exact: true })).toBeVisible();
      // Document title set by NotFoundPage useEffect
      const title = await page.title();
      expect(title).toBe('404 — Page Not Found | PCShop');
    },
  },
];

// ── Screenshot matrix: 3 themes × 4 pages × 3 viewports = 36 tests ───────────

for (const theme of THEMES) {
  for (const pg of PAGES) {
    for (const vp of VIEWPORTS) {
      test(`${theme}/${pg.slug}/${vp.label}`, async ({ page }) => {
        // Intercept external images BEFORE navigation for determinism
        await mockPlaceholderImages(page);

        // Set viewport, theme, navigate, disable animations, wait for fonts
        await prepareForScreenshot(page, theme, pg.url, { width: vp.width, height: vp.height });

        // Wait for page-specific content to load
        await pg.waitForContent(page);

        // Additional font stability pass after content load
        await page.evaluate(() => document.fonts.ready);

        // Ensure scroll position is at the top
        await page.evaluate(() => window.scrollTo(0, 0));

        // Full-page screenshot candidate.
        // Explicit hyphen-delimited name avoids reliance on Playwright's internal slash→hyphen
        // normalization (undocumented behavior). Files land at:
        // e2e/visual/__screenshots__/{theme}-{slug}-{viewport}.png
        await expect(page).toHaveScreenshot(`${theme}-${pg.slug}-${vp.label}.png`, {
          fullPage: true,
        });
      });
    }
  }
}