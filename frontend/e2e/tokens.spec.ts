import { test, expect, type Page } from '@playwright/test';

// ── Token helpers ─────────────────────────────────────────────────────────────

/** Read a raw CSS custom property value from the root element. */
async function getCssVar(page: Page, token: string): Promise<string> {
  return page.evaluate(
    (t) => getComputedStyle(document.documentElement).getPropertyValue(t).trim(),
    token,
  );
}

/**
 * Resolve a CSS custom property to its final value by following var() chains.
 * Handles up to 10 hops — sufficient for the two-level primitive→semantic chain.
 * Returns the resolved literal value (e.g. '#F9FAFB' or '200ms').
 */
async function resolveToken(page: Page, token: string): Promise<string> {
  return page.evaluate((t) => {
    const styles = getComputedStyle(document.documentElement);
    let val = styles.getPropertyValue(t).trim();
    for (let i = 0; i < 10 && val.startsWith('var('); i++) {
      const m = val.match(/^var\((--[\w-]+)\)/);
      if (!m) break;
      val = styles.getPropertyValue(m[1]).trim();
    }
    return val;
  }, token);
}

/** Set theme in localStorage and reload. */
async function setThemeAndReload(page: Page, theme: string): Promise<void> {
  await page.evaluate((t) => localStorage.setItem('pcshop-theme', t), theme);
  await page.reload();
}

// ── Tests ─────────────────────────────────────────────────────────────────────

test.describe('Token infrastructure', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/dev/tokens');
  });

  test('primitives.css — primitive tokens are available', async ({ page }) => {
    const white = await getCssVar(page, '--primitive-white');
    expect(white).toBeTruthy();
    expect(white.toUpperCase()).toContain('FFF');

    const void_ = await getCssVar(page, '--primitive-gaming-void');
    expect(void_).toBeTruthy();
    expect(void_.toUpperCase()).toBe('#0A0A0F');
  });

  test('professional theme — semantic tokens resolve to expected values', async ({ page }) => {
    await setThemeAndReload(page, 'professional');

    // Background
    const bgPage = await resolveToken(page, '--color-bg-page');
    expect(bgPage.toUpperCase()).toBe('#F9FAFB');

    // Primary text
    const textPrimary = await resolveToken(page, '--color-text-primary');
    expect(textPrimary.toUpperCase()).toBe('#111827');

    // Primary CTA
    const actionPrimary = await resolveToken(page, '--color-action-primary-bg');
    expect(actionPrimary.toUpperCase()).toBe('#2563EB');

    // Focus ring (literal value — no var() chain)
    const focusRingWidth = await getCssVar(page, '--focus-ring-width');
    expect(focusRingWidth).toBe('2px');
  });

  test('premium theme — semantic tokens resolve to expected values', async ({ page }) => {
    await setThemeAndReload(page, 'premium');

    // Background
    const bgPage = await resolveToken(page, '--color-bg-page');
    expect(bgPage.toUpperCase()).toBe('#FAFAF8');

    // Primary text
    const textPrimary = await resolveToken(page, '--color-text-primary');
    expect(textPrimary.toUpperCase()).toBe('#1A1A1A');

    // Primary CTA (graphite in premium)
    const actionPrimary = await resolveToken(page, '--color-action-primary-bg');
    expect(actionPrimary.toUpperCase()).toBe('#1A1A1A');

    // Display font family
    const fontDisplay = await getCssVar(page, '--font-display');
    expect(fontDisplay).toMatch(/Playfair/i);

    // Border radius
    const radiusCard = await resolveToken(page, '--radius-card');
    expect(radiusCard).toBeTruthy();
  });

  test('gaming theme — semantic tokens resolve to expected values', async ({ page }) => {
    await setThemeAndReload(page, 'gaming');

    // Background
    const bgPage = await resolveToken(page, '--color-bg-page');
    expect(bgPage.toUpperCase()).toBe('#0A0A0F');

    // Primary text (hardcoded in gaming.css — no var() chain)
    const textPrimary = await getCssVar(page, '--color-text-primary');
    expect(textPrimary.toUpperCase()).toBe('#F0F0FF');

    // Display font family
    const fontDisplay = await getCssVar(page, '--font-display');
    expect(fontDisplay).toMatch(/Rajdhani/i);

    // Gaming CTA gradient — start color (purple-600)
    const actionPrimary = await resolveToken(page, '--color-action-primary-bg');
    expect(actionPrimary.toUpperCase()).toBe('#7C3AED');

    // Gaming CTA gradient — end color (purple-900)
    const bgEnd = await resolveToken(page, '--color-action-primary-bg-end');
    expect(bgEnd.toUpperCase()).toBe('#3B0764');
  });

  test('representative Tailwind utility classes — resolved correctly', async ({ page }) => {
    await setThemeAndReload(page, 'professional');
    // Wait for the lazy-loaded TokenPreview chunk to render the ThemeSwitcher listbox
    await page.waitForSelector('[role="option"]');

    // The selected ThemeSwitcher option has Tailwind class `bg-action-primary`,
    // which maps to var(--color-action-primary-bg) → #2563EB in professional theme.
    // This verifies the Tailwind → CSS token → computed color pipeline end-to-end.
    const bgColor = await page.evaluate(() => {
      const el = document.querySelector('[role="option"][aria-selected="true"]');
      if (!el) return '';
      return getComputedStyle(el).backgroundColor;
    });
    // rgb(37, 99, 235) = #2563EB (professional action-primary / blue-600)
    expect(bgColor).toMatch(/rgb\(37,\s*99,\s*235\)/);
  });

  test('component tokens — header heights are defined', async ({ page }) => {
    const mobile = await getCssVar(page, '--header-height-mobile');
    expect(mobile).toBe('56px');

    await setThemeAndReload(page, 'premium');
    const premiumDesktop = await getCssVar(page, '--header-height-desktop');
    expect(premiumDesktop).toBe('72px');

    await setThemeAndReload(page, 'professional');
    const profDesktop = await getCssVar(page, '--header-height-desktop');
    expect(profDesktop).toBe('64px');
  });

  test('component tokens — hero min heights differ per theme', async ({ page }) => {
    await setThemeAndReload(page, 'gaming');
    expect(await getCssVar(page, '--hero-min-height-desktop')).toBe('580px');

    await setThemeAndReload(page, 'premium');
    expect(await getCssVar(page, '--hero-min-height-desktop')).toBe('520px');

    await setThemeAndReload(page, 'professional');
    expect(await getCssVar(page, '--hero-min-height-desktop')).toBe('420px');
  });

  test('component tokens — filter panel widths differ per theme', async ({ page }) => {
    await setThemeAndReload(page, 'premium');
    expect(await getCssVar(page, '--filter-panel-width')).toBe('240px');

    await setThemeAndReload(page, 'professional');
    expect(await getCssVar(page, '--filter-panel-width')).toBe('280px');

    await setThemeAndReload(page, 'gaming');
    expect(await getCssVar(page, '--filter-panel-width')).toBe('260px');
  });

  test('component token overrides — gaming differs from professional default', async ({ page }) => {
    // Professional
    await setThemeAndReload(page, 'professional');
    const profWidth = await getCssVar(page, '--filter-panel-width');

    // Gaming
    await setThemeAndReload(page, 'gaming');
    const gamingWidth = await getCssVar(page, '--filter-panel-width');

    // The values are defined (not empty) and differ between themes
    expect(profWidth).toBeTruthy();
    expect(gamingWidth).toBeTruthy();
    expect(profWidth).not.toBe(gamingWidth);
  });

  test('z-index tokens are correct', async ({ page }) => {
    expect(await getCssVar(page, '--z-modal')).toBe('400');
    expect(await getCssVar(page, '--z-toast')).toBe('500');
    expect(await getCssVar(page, '--z-raised')).toBe('10');
  });

  test('motion tokens are correct', async ({ page }) => {
    expect(await getCssVar(page, '--motion-duration-base')).toBe('200ms');
    expect(await getCssVar(page, '--motion-duration-fast')).toBe('100ms');
    expect(await getCssVar(page, '--motion-duration-slow')).toBe('300ms');
  });

  test('reduced-motion — transitions are suppressed', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/dev/tokens');

    // The transition duration on any element should be 0s when prefers-reduced-motion
    const duration = await page.evaluate(() => {
      const el = document.createElement('div');
      el.className = 'transition-all duration-base';
      document.body.appendChild(el);
      const val = getComputedStyle(el).transitionDuration;
      document.body.removeChild(el);
      return val;
    });
    // index.css uses 0.01ms !important — browsers may report "0s" or "0.00001s".
    // Both are effectively suppressed. Assert near-zero (< 1ms = 0.001s).
    expect(parseFloat(duration)).toBeLessThan(0.001);
  });
});