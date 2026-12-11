import { type Page, expect } from '@playwright/test';

export type ThemeName = 'professional' | 'premium' | 'gaming';

const DISABLE_MOTION_CSS = `
  *, *::before, *::after {
    animation-duration: 0s !important;
    animation-delay: 0s !important;
    transition-duration: 0s !important;
    transition-delay: 0s !important;
    caret-color: transparent !important;
    scroll-behavior: auto !important;
  }
  .pcshop-spin, .pcshop-shimmer {
    animation: none !important;
  }
`;

/**
 * Set theme, navigate, inject animation-disabling styles, wait for fonts,
 * assert data-theme, scroll to top.
 *
 * Call mockPlaceholderImages() BEFORE this function (before navigation).
 * Uses addInitScript so localStorage is set before the page's own scripts run —
 * avoids the Firefox "The operation is insecure" error that occurs when evaluating
 * localStorage on about:blank (the initial empty page context).
 *
 * Note: addInitScript persists for the entire Page lifetime and re-runs on every
 * subsequent navigation. Each test should use a fresh page (Playwright's default
 * per-test isolation) to avoid theme state leaking between tests.
 */
export async function prepareForScreenshot(
  page: Page,
  theme: ThemeName,
  url: string,
  viewport: { width: number; height: number },
): Promise<void> {
  await page.setViewportSize(viewport);
  // addInitScript runs before page scripts on every navigation — safe for all origins
  await page.addInitScript((t: string) => localStorage.setItem('pcshop-theme', t), theme);
  await page.goto(url);
  await page.addStyleTag({ content: DISABLE_MOTION_CSS });
  // Wait for all web fonts to finish loading
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
}

/**
 * Intercept placehold.co image requests and serve deterministic SVG placeholders.
 * Must be called BEFORE page.goto() (before prepareForScreenshot).
 * Prevents flakiness from external CDN availability.
 */
export async function mockPlaceholderImages(page: Page): Promise<void> {
  await page.route('**/placehold.co/**', (route) => {
    const url = route.request().url();
    const textMatch = url.match(/[?&]text=([^&]+)/);
    const rawText = textMatch
      ? decodeURIComponent(textMatch[1]).replace(/\+/g, ' ')
      : 'Product Image';
    const text = rawText.length > 32 ? rawText.slice(0, 32) + '…' : rawText;

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
  <rect width="600" height="400" fill="#e5e7eb"/>
  <text x="300" y="200" font-family="sans-serif" font-size="18" fill="#6b7280" text-anchor="middle" dominant-baseline="middle">${text}</text>
</svg>`;

    route.fulfill({
      status: 200,
      contentType: 'image/svg+xml',
      body: svg,
    });
  });
}