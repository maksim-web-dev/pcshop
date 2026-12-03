import { test, expect, type Page } from '@playwright/test';

async function getCssVar(page: Page, token: string): Promise<string> {
  return page.evaluate(
    (t) => getComputedStyle(document.documentElement).getPropertyValue(t).trim(),
    token,
  );
}

async function setTheme(page: Page, theme: string): Promise<void> {
  await page.evaluate((t) => localStorage.setItem('pcshop-theme', t), theme);
  await page.reload();
}

test.describe('Token infrastructure', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('primitives.css — primitive tokens are available', async ({ page }) => {
    const white = await getCssVar(page, '--primitive-white');
    expect(white).toBeTruthy();
    expect(white.toLowerCase()).toContain('fff');

    const void_ = await getCssVar(page, '--primitive-gaming-void');
    expect(void_).toBeTruthy();
  });

  test('professional theme — semantic tokens resolve correctly', async ({ page }) => {
    await setTheme(page, 'professional');

    const bgPage = await getCssVar(page, '--color-bg-page');
    expect(bgPage).toBeTruthy();

    const textPrimary = await getCssVar(page, '--color-text-primary');
    expect(textPrimary).toBeTruthy();

    const actionPrimary = await getCssVar(page, '--color-action-primary-bg');
    expect(actionPrimary).toBeTruthy();

    const focusRingWidth = await getCssVar(page, '--focus-ring-width');
    expect(focusRingWidth).toBe('2px');
  });

  test('premium theme — semantic tokens resolve correctly', async ({ page }) => {
    await setTheme(page, 'premium');

    const bgPage = await getCssVar(page, '--color-bg-page');
    expect(bgPage).toBeTruthy();

    const fontDisplay = await getCssVar(page, '--font-display');
    expect(fontDisplay).toMatch(/Playfair/i);

    const radiusCard = await getCssVar(page, '--radius-card');
    expect(radiusCard).toBeTruthy();
  });

  test('gaming theme — semantic tokens resolve correctly', async ({ page }) => {
    await setTheme(page, 'gaming');

    const bgPage = await getCssVar(page, '--color-bg-page');
    expect(bgPage).toBeTruthy();

    const fontDisplay = await getCssVar(page, '--font-display');
    expect(fontDisplay).toMatch(/Rajdhani/i);

    const bgEnd = await getCssVar(page, '--color-action-primary-bg-end');
    expect(bgEnd).toBeTruthy();
  });

  test('component tokens — header heights are defined', async ({ page }) => {
    const mobile = await getCssVar(page, '--header-height-mobile');
    expect(mobile).toBe('56px');

    await setTheme(page, 'premium');
    const premiumDesktop = await getCssVar(page, '--header-height-desktop');
    expect(premiumDesktop).toBe('72px');

    await setTheme(page, 'professional');
    const profDesktop = await getCssVar(page, '--header-height-desktop');
    expect(profDesktop).toBe('64px');
  });

  test('component tokens — hero min heights differ per theme', async ({ page }) => {
    await setTheme(page, 'gaming');
    const gamingHero = await getCssVar(page, '--hero-min-height-desktop');
    expect(gamingHero).toBe('580px');

    await setTheme(page, 'premium');
    const premiumHero = await getCssVar(page, '--hero-min-height-desktop');
    expect(premiumHero).toBe('520px');

    await setTheme(page, 'professional');
    const profHero = await getCssVar(page, '--hero-min-height-desktop');
    expect(profHero).toBe('420px');
  });

  test('component tokens — filter panel widths differ per theme', async ({ page }) => {
    await setTheme(page, 'premium');
    const premiumFilter = await getCssVar(page, '--filter-panel-width');
    expect(premiumFilter).toBe('240px');

    await setTheme(page, 'professional');
    const profFilter = await getCssVar(page, '--filter-panel-width');
    expect(profFilter).toBe('280px');

    await setTheme(page, 'gaming');
    const gamingFilter = await getCssVar(page, '--filter-panel-width');
    expect(gamingFilter).toBe('260px');
  });

  test('z-index tokens are available', async ({ page }) => {
    const modal = await getCssVar(page, '--z-modal');
    expect(modal).toBe('400');

    const toast = await getCssVar(page, '--z-toast');
    expect(toast).toBe('500');
  });

  test('motion tokens are available', async ({ page }) => {
    const base = await getCssVar(page, '--motion-duration-base');
    expect(base).toBe('200ms');

    const fast = await getCssVar(page, '--motion-duration-fast');
    expect(fast).toBe('100ms');
  });
});