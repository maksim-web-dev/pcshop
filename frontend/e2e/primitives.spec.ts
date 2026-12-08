import { test, expect } from '@playwright/test';

// ── Spinner tests ─────────────────────────────────────────────────────────────

test.describe('Spinner — showcase route', () => {
  test('1. /showcase/primitives/spinner loads without JS errors', async ({ page }) => {
    const jsErrors: string[] = [];
    page.on('pageerror', (err) => jsErrors.push(err.message));

    await page.goto('/showcase/primitives/spinner');
    await expect(page.getByRole('heading', { name: 'Spinner' })).toBeVisible();

    expect(jsErrors).toHaveLength(0);
  });

  test('2. Spinner has role="status" in the DOM on default-inline scenario', async ({ page }) => {
    await page.goto('/showcase/primitives/spinner');

    // First scenario (default-inline) is active by default
    const preview = page.getByLabel('Inline — all sizes');
    await expect(preview).toBeVisible();

    // Standalone spinners (not aria-hidden) must have role="status"
    const statusSpinner = preview.locator('[role="status"]').first();
    await expect(statusSpinner).toBeVisible();
  });

  test('3. Spinner inside button loading state has aria-hidden="true" (no role="status")', async ({ page }) => {
    await page.goto('/showcase/primitives/spinner');

    // Navigate to the in-button-loading scenario
    await page.getByRole('button', { name: 'Inside Button (loading state)', exact: true }).click();

    const preview = page.getByLabel('Inside Button (loading state)');
    await expect(preview).toBeVisible();

    // The spinner inside a loading button should have aria-hidden="true"
    const hiddenSpinner = preview.locator('[aria-hidden="true"]').first();
    await expect(hiddenSpinner).toBeVisible();

    // No role="status" should be present inside the spinner when aria-hidden
    const statusCount = await preview.locator('[role="status"]').count();
    expect(statusCount).toBe(0);
  });

  test('4. Spinner page heading is "Spinner"', async ({ page }) => {
    await page.goto('/showcase/primitives/spinner');
    await expect(page.getByRole('heading', { name: 'Spinner' })).toBeVisible();
  });

  test('overlay-variant scenario renders without JS errors', async ({ page }) => {
    const jsErrors: string[] = [];
    page.on('pageerror', (err) => jsErrors.push(err.message));

    await page.goto('/showcase/primitives/spinner');
    await page.getByRole('button', { name: 'Overlay variant (contained)', exact: true }).click();

    const preview = page.getByLabel('Overlay variant (contained)');
    await expect(preview).toBeVisible();

    expect(jsErrors).toHaveLength(0);
  });
});

// ── Button tests ──────────────────────────────────────────────────────────────

test.describe('Button — showcase route', () => {
  test('5. /showcase/primitives/button loads with correct heading', async ({ page }) => {
    await page.goto('/showcase/primitives/button');
    await expect(page.getByRole('heading', { name: 'Button' })).toBeVisible();
  });

  test('20a. /showcase/primitives/button loads without JS errors', async ({ page }) => {
    const jsErrors: string[] = [];
    page.on('pageerror', (err) => jsErrors.push(err.message));

    await page.goto('/showcase/primitives/button');
    await expect(page.getByRole('heading', { name: 'Button' })).toBeVisible();

    expect(jsErrors).toHaveLength(0);
  });

  test('6. all-variants scenario renders three buttons', async ({ page }) => {
    await page.goto('/showcase/primitives/button');

    // "All variants" is the first scenario — active by default
    const preview = page.getByLabel('All variants');
    await expect(preview).toBeVisible();

    const buttons = preview.getByRole('button');
    await expect(buttons).toHaveCount(3);
  });

  test('7. Gaming theme: primary button has background-image matching linear-gradient', async ({ page }) => {
    await page.goto('/showcase/primitives/button');

    // Switch to gaming theme via the theme listbox in the controls panel
    await page.getByRole('option', { name: /gaming/i }).first().click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'gaming');

    const preview = page.getByLabel('All variants');
    await expect(preview).toBeVisible();

    // Locate the primary button — it has class btn-primary
    const primaryBtn = preview.locator('.btn-primary').first();
    await expect(primaryBtn).toBeVisible();

    const bgImage = await primaryBtn.evaluate((el) =>
      window.getComputedStyle(el).backgroundImage,
    );
    expect(bgImage).toMatch(/linear-gradient/i);
  });

  test('8. Professional theme: primary button has no linear-gradient background-image', async ({ page }) => {
    await page.goto('/showcase/primitives/button');

    // Switch to professional theme
    await page.getByRole('option', { name: /professional/i }).first().click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'professional');

    const preview = page.getByLabel('All variants');
    await expect(preview).toBeVisible();

    const primaryBtn = preview.locator('.btn-primary').first();
    await expect(primaryBtn).toBeVisible();

    const bgImage = await primaryBtn.evaluate((el) =>
      window.getComputedStyle(el).backgroundImage,
    );
    // Professional theme should have no gradient — either "none" or no linear-gradient token
    expect(bgImage).not.toMatch(/linear-gradient/i);
  });

  test('8b. Premium theme: primary button has no linear-gradient background-image', async ({ page }) => {
    await page.goto('/showcase/primitives/button');

    // Premium is the default theme — confirm by checking data-theme
    const currentTheme = await page.evaluate(() =>
      document.documentElement.getAttribute('data-theme'),
    );
    // If not premium, switch to it
    if (currentTheme !== 'premium') {
      await page.getByRole('option', { name: /premium/i }).first().click();
      await expect(page.locator('html')).toHaveAttribute('data-theme', 'premium');
    }

    const preview = page.getByLabel('All variants');
    await expect(preview).toBeVisible();

    const primaryBtn = preview.locator('.btn-primary').first();
    await expect(primaryBtn).toBeVisible();

    const bgImage = await primaryBtn.evaluate((el) =>
      window.getComputedStyle(el).backgroundImage,
    );
    expect(bgImage).not.toMatch(/linear-gradient/i);
  });

  test('9. disabled-state scenario: aria-disabled="true" present, no HTML disabled attribute', async ({ page }) => {
    await page.goto('/showcase/primitives/button');

    await page.getByRole('button', { name: 'Disabled state', exact: true }).click();

    const preview = page.getByLabel('Disabled state');
    await expect(preview).toBeVisible();

    // Every button in the disabled scenario must carry aria-disabled="true"
    const disabledButtons = preview.locator('[aria-disabled="true"]');
    const count = await disabledButtons.count();
    expect(count).toBeGreaterThan(0);

    // No button should have the HTML disabled attribute
    const htmlDisabledCount = await preview.locator('button[disabled]').count();
    expect(htmlDisabledCount).toBe(0);
  });

  test('10. loading-state scenario: aria-busy="true" and aria-disabled="true" both present', async ({ page }) => {
    await page.goto('/showcase/primitives/button');

    await page.getByRole('button', { name: 'Loading state', exact: true }).click();

    const preview = page.getByLabel('Loading state');
    await expect(preview).toBeVisible();

    const loadingButtons = preview.locator('[aria-busy="true"]');
    const busyCount = await loadingButtons.count();
    expect(busyCount).toBeGreaterThan(0);

    // Every loading button must also have aria-disabled="true"
    for (let i = 0; i < busyCount; i++) {
      await expect(loadingButtons.nth(i)).toHaveAttribute('aria-disabled', 'true');
    }
  });

  test('11. Button sm/md min-height is at least 44px (computed style)', async ({ page }) => {
    await page.goto('/showcase/primitives/button');

    await page.getByRole('button', { name: 'All sizes', exact: true }).click();

    const preview = page.getByLabel('All sizes');
    await expect(preview).toBeVisible();

    // "Small" and "Medium" buttons
    const smallBtn = preview.getByRole('button', { name: 'Small' });
    const medBtn = preview.getByRole('button', { name: 'Medium' });

    for (const btn of [smallBtn, medBtn]) {
      const height = await btn.evaluate((el) => el.getBoundingClientRect().height);
      expect(height).toBeGreaterThanOrEqual(44);
    }
  });

  test('12. Button lg min-height is at least 48px (computed style)', async ({ page }) => {
    await page.goto('/showcase/primitives/button');

    await page.getByRole('button', { name: 'All sizes', exact: true }).click();

    const preview = page.getByLabel('All sizes');
    await expect(preview).toBeVisible();

    const lgBtn = preview.getByRole('button', { name: 'Large' });
    const height = await lgBtn.evaluate((el) => el.getBoundingClientRect().height);
    expect(height).toBeGreaterThanOrEqual(48);
  });

  test('13. keyboard-interaction scenario: click counter increments on click', async ({ page }) => {
    await page.goto('/showcase/primitives/button');

    await page.getByRole('button', { name: 'Keyboard interaction', exact: true }).click();

    const preview = page.getByLabel('Keyboard interaction');
    await expect(preview).toBeVisible();

    // The active button starts at "Clicked 0 times"
    const counterBtn = preview.getByRole('button', { name: /clicked 0 times/i });
    await expect(counterBtn).toBeVisible();

    await counterBtn.click();
    await expect(preview.getByRole('button', { name: /clicked 1 time/i })).toBeVisible();

    await preview.getByRole('button', { name: /clicked 1 time/i }).click();
    await expect(preview.getByRole('button', { name: /clicked 2 times/i })).toBeVisible();
  });

  test('19. Focus ring visible on keyboard Tab to button (outline is non-none)', async ({ page }) => {
    await page.goto('/showcase/primitives/button');

    const preview = page.getByLabel('All variants');
    await expect(preview).toBeVisible();

    // Tab into the preview area to focus the first button
    await preview.getByRole('button').first().focus();

    const outline = await preview.getByRole('button').first().evaluate((el) => {
      const style = window.getComputedStyle(el);
      return style.outlineStyle;
    });
    // After focus, outline style must not be "none" (focus ring must be visible)
    // Note: the CSS rule may be on :focus-visible; use getComputedStyle after programmatic focus
    // We accept any non-"" value — browsers may compute as "auto" or a width
    // The test verifies the CSS property is not explicitly "none"
    expect(outline).not.toBe('none');
  });
});

// ── IconButton tests ──────────────────────────────────────────────────────────

test.describe('IconButton — showcase route', () => {
  test('14. /showcase/primitives/icon-button loads with correct heading', async ({ page }) => {
    await page.goto('/showcase/primitives/icon-button');
    await expect(page.getByRole('heading', { name: 'IconButton' })).toBeVisible();
  });

  test('20b. /showcase/primitives/icon-button loads without JS errors', async ({ page }) => {
    const jsErrors: string[] = [];
    page.on('pageerror', (err) => jsErrors.push(err.message));

    await page.goto('/showcase/primitives/icon-button');
    await expect(page.getByRole('heading', { name: 'IconButton' })).toBeVisible();

    expect(jsErrors).toHaveLength(0);
  });

  test('15. IconButton icon span has aria-hidden="true" on its wrapper', async ({ page }) => {
    await page.goto('/showcase/primitives/icon-button');

    // "Both variants — all sizes" is the first (default) scenario
    const preview = page.getByLabel('Both variants — all sizes');
    await expect(preview).toBeVisible();

    // The icon wrapper spans are aria-hidden
    const hiddenSpans = preview.locator('span[aria-hidden="true"]');
    const count = await hiddenSpans.count();
    expect(count).toBeGreaterThan(0);
  });

  test('16. IconButton disabled uses HTML disabled attribute, NOT aria-disabled', async ({ page }) => {
    await page.goto('/showcase/primitives/icon-button');

    await page.getByRole('button', { name: 'Disabled state', exact: true }).click();

    const preview = page.getByLabel('Disabled state');
    await expect(preview).toBeVisible();

    // Disabled icon buttons must carry HTML disabled attribute
    const disabledBtns = preview.locator('button[disabled]');
    const disabledCount = await disabledBtns.count();
    expect(disabledCount).toBeGreaterThan(0);

    // Must NOT have aria-disabled (IconButton contract differs from Button)
    const ariaDomCount = await preview.locator('button[aria-disabled]').count();
    expect(ariaDomCount).toBe(0);
  });

  test('17. toggle-expanded scenario: button with aria-expanded="true" becomes visible after click', async ({ page }) => {
    await page.goto('/showcase/primitives/icon-button');

    await page.getByRole('button', { name: 'aria-expanded toggle', exact: true }).click();

    const preview = page.getByLabel('aria-expanded toggle');
    await expect(preview).toBeVisible();

    // Initially aria-expanded should be false
    const toggleBtn = preview.getByRole('button', { name: /expand section/i });
    await expect(toggleBtn).toHaveAttribute('aria-expanded', 'false');

    // Click to expand
    await toggleBtn.click();

    // After click aria-expanded becomes true
    const expandedBtn = preview.getByRole('button', { name: /collapse section/i });
    await expect(expandedBtn).toHaveAttribute('aria-expanded', 'true');

    // The controlled panel content is now visible
    await expect(preview.getByText('Expanded content is now visible.')).toBeVisible();
  });

  test('18. IconButton sm/md touch target is at least 44×44px', async ({ page }) => {
    await page.goto('/showcase/primitives/icon-button');

    const preview = page.getByLabel('Both variants — all sizes');
    await expect(preview).toBeVisible();

    // Both "default" and "ghost" variants render at the same size; .first() avoids strict-mode
    // violation (the scenario renders each label twice — once per variant).
    const smallBtn = preview.getByRole('button', { name: 'Close (small)' }).first();
    const medBtn = preview.getByRole('button', { name: 'Close (medium)' }).first();

    for (const btn of [smallBtn, medBtn]) {
      const box = await btn.evaluate((el) => {
        const rect = el.getBoundingClientRect();
        return { width: rect.width, height: rect.height };
      });
      expect(box.width).toBeGreaterThanOrEqual(44);
      expect(box.height).toBeGreaterThanOrEqual(44);
    }
  });

  test('IconButton lg touch target is at least 48×48px', async ({ page }) => {
    await page.goto('/showcase/primitives/icon-button');

    const preview = page.getByLabel('Both variants — all sizes');
    await expect(preview).toBeVisible();

    // .first() avoids strict-mode violation — default and ghost each render "Close (large)"
    const lgBtn = preview.getByRole('button', { name: 'Close (large)' }).first();
    const box = await lgBtn.evaluate((el) => {
      const rect = el.getBoundingClientRect();
      return { width: rect.width, height: rect.height };
    });
    expect(box.width).toBeGreaterThanOrEqual(48);
    expect(box.height).toBeGreaterThanOrEqual(48);
  });

  test('with-icons scenario: all five icon buttons render', async ({ page }) => {
    await page.goto('/showcase/primitives/icon-button');

    await page.getByRole('button', { name: 'Representative icons', exact: true }).click();

    const preview = page.getByLabel('Representative icons');
    await expect(preview).toBeVisible();

    for (const label of ['Close', 'Expand', 'Wishlist', 'Search', 'Open menu']) {
      await expect(preview.getByRole('button', { name: label })).toBeVisible();
    }
  });
});

// ── All three showcase routes without JS errors ───────────────────────────────

test.describe('20. All three routes render without JS errors', () => {
  for (const [name, path] of [
    ['Spinner', '/showcase/primitives/spinner'],
    ['Button', '/showcase/primitives/button'],
    ['IconButton', '/showcase/primitives/icon-button'],
  ] as const) {
    test(`${name} route — no pageerror events`, async ({ page }) => {
      const jsErrors: string[] = [];
      page.on('pageerror', (err) => jsErrors.push(err.message));

      await page.goto(path);
      await expect(page.getByRole('heading', { name })).toBeVisible();

      expect(jsErrors, `JS errors on ${path}: ${jsErrors.join(', ')}`).toHaveLength(0);
    });
  }
});