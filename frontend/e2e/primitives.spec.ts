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

// ── Input tests ───────────────────────────────────────────────────────────────

test.describe('Input — showcase route', () => {
  // 21. Route loads without JS errors
  test('21. /showcase/primitives/input loads without JS errors', async ({ page }) => {
    const jsErrors: string[] = [];
    page.on('pageerror', (err) => jsErrors.push(err.message));

    await page.goto('/showcase/primitives/input');
    await expect(page.getByRole('heading', { name: 'Input' })).toBeVisible();

    expect(jsErrors, `JS errors: ${jsErrors.join(', ')}`).toHaveLength(0);
  });

  // 22. Default scenario renders with visible label "Username"
  test('22. Default scenario renders with visible label "Username"', async ({ page }) => {
    await page.goto('/showcase/primitives/input');

    // "Default" is the first scenario — active on load
    const preview = page.getByLabel('Default');
    await expect(preview).toBeVisible();

    await expect(preview.getByText('Username')).toBeVisible();
  });

  // 23. Default scenario: input has correct id and label is associated via htmlFor
  test('23. Default scenario: input id and label association via htmlFor', async ({ page }) => {
    await page.goto('/showcase/primitives/input');

    const preview = page.getByLabel('Default');
    await expect(preview).toBeVisible();

    // getByLabel uses the <label htmlFor> association
    const input = preview.getByLabel('Username');
    await expect(input).toBeVisible();
    await expect(input).toHaveAttribute('id', 'default-input');
  });

  // 24. Typing into input updates the controlled value
  test('24. Typing into the default input updates its value', async ({ page }) => {
    await page.goto('/showcase/primitives/input');

    const preview = page.getByLabel('Default');
    await expect(preview).toBeVisible();

    const input = preview.getByLabel('Username');
    await input.fill('testuser');
    await expect(input).toHaveValue('testuser');
  });

  // 25. Error state: role="alert" paragraph is present with error text
  test('25. Error state: role="alert" paragraph present with error text', async ({ page }) => {
    await page.goto('/showcase/primitives/input');

    await page.getByRole('button', { name: 'Error state', exact: true }).click();

    const preview = page.getByLabel('Error state');
    await expect(preview).toBeVisible();

    const alert = preview.getByRole('alert');
    await expect(alert).toBeVisible();
    await expect(alert).toContainText('Please enter a valid email address.');
  });

  // 26. Error state: aria-invalid="true" on the input
  test('26. Error state: aria-invalid="true" is set on the input', async ({ page }) => {
    await page.goto('/showcase/primitives/input');

    await page.getByRole('button', { name: 'Error state', exact: true }).click();

    const preview = page.getByLabel('Error state');
    await expect(preview).toBeVisible();

    const input = preview.locator('#error-input');
    await expect(input).toHaveAttribute('aria-invalid', 'true');
  });

  // 27. Disabled: native disabled attribute is present
  test('27. Disabled: native disabled attribute is present on the input', async ({ page }) => {
    await page.goto('/showcase/primitives/input');

    await page.getByRole('button', { name: 'Disabled', exact: true }).click();

    const preview = page.getByLabel('Disabled');
    await expect(preview).toBeVisible();

    const input = preview.locator('#disabled-input');
    await expect(input).toBeDisabled();
  });

  // 28. Disabled: input height >= 44px
  test('28. Disabled: input height is at least 44px', async ({ page }) => {
    await page.goto('/showcase/primitives/input');

    await page.getByRole('button', { name: 'Disabled', exact: true }).click();

    const preview = page.getByLabel('Disabled');
    await expect(preview).toBeVisible();

    const input = preview.locator('#disabled-input');
    const height = await input.evaluate((el) => el.getBoundingClientRect().height);
    expect(height).toBeGreaterThanOrEqual(44);
  });

  // 29. Required: required attribute present
  test('29. Required field: required attribute is present on the input', async ({ page }) => {
    await page.goto('/showcase/primitives/input');

    await page.getByRole('button', { name: 'Required field', exact: true }).click();

    const preview = page.getByLabel('Required field');
    await expect(preview).toBeVisible();

    const input = preview.locator('#required-input');
    await expect(input).toHaveAttribute('required');
  });

  // 30. Focus ring: after focus, box-shadow (Tailwind ring) is not "none"
  test('30. Focus ring: after focus, Tailwind ring (box-shadow) is applied', async ({ page }) => {
    await page.goto('/showcase/primitives/input');

    const preview = page.getByLabel('Default');
    await expect(preview).toBeVisible();

    const input = preview.locator('#default-input');
    await input.focus();

    // Input uses focus:outline-none + focus:ring-2 (Tailwind ring = box-shadow)
    const boxShadow = await input.evaluate((el) =>
      window.getComputedStyle(el).boxShadow,
    );
    // box-shadow must be set (not "none") when the ring is active
    expect(boxShadow).not.toBe('none');
  });
});

// ── Radio tests ───────────────────────────────────────────────────────────────

test.describe('Radio — showcase route', () => {
  // 31. Route loads without JS errors
  test('31. /showcase/primitives/radio loads without JS errors', async ({ page }) => {
    const jsErrors: string[] = [];
    page.on('pageerror', (err) => jsErrors.push(err.message));

    await page.goto('/showcase/primitives/radio');
    await expect(page.getByRole('heading', { name: 'Radio' })).toBeVisible();

    expect(jsErrors, `JS errors: ${jsErrors.join(', ')}`).toHaveLength(0);
  });

  // 32. Single selected: radio input has checked state
  test('32. Single selected: radio input is checked', async ({ page }) => {
    await page.goto('/showcase/primitives/radio');

    // "Single selected" is the first scenario — active on load
    const preview = page.getByLabel('Single selected');
    await expect(preview).toBeVisible();

    const radio = preview.locator('#single-selected');
    await expect(radio).toBeChecked();
  });

  // 33. Disabled: native disabled attribute present
  test('33. Disabled: native disabled attribute is present on the radio', async ({ page }) => {
    await page.goto('/showcase/primitives/radio');

    await page.getByRole('button', { name: 'Disabled', exact: true }).click();

    // Use the scenario container div directly — the aria-label "Disabled" may also
    // match the disabled input element itself (strict mode violation). Scope via
    // the exact aria-label on the preview wrapper div instead.
    const preview = page.locator('div[aria-label="Disabled"]').first();
    await expect(preview).toBeVisible();

    const radio = preview.locator('#disabled-unselected');
    await expect(radio).toBeDisabled();
  });

  // 34. Controlled group: 3 radios with role="radiogroup" ancestor
  test('34. Controlled group: 3 radios present with role="radiogroup" ancestor', async ({ page }) => {
    await page.goto('/showcase/primitives/radio');

    await page.getByRole('button', { name: 'Controlled group', exact: true }).click();

    const preview = page.getByLabel('Controlled group');
    await expect(preview).toBeVisible();

    const radiogroup = preview.getByRole('radiogroup');
    await expect(radiogroup).toBeVisible();

    const radios = radiogroup.getByRole('radio');
    await expect(radios).toHaveCount(3);
  });

  // 35. Controlled group: "32 GB" radio is checked by default
  test('35. Controlled group: "32 GB" radio is checked by default', async ({ page }) => {
    await page.goto('/showcase/primitives/radio');

    await page.getByRole('button', { name: 'Controlled group', exact: true }).click();

    const preview = page.getByLabel('Controlled group');
    await expect(preview).toBeVisible();

    const radio32 = preview.locator('#memory-showcase-32');
    await expect(radio32).toBeChecked();
  });

  // 36. Controlled group: clicking "16 GB" changes the selection
  test('36. Controlled group: clicking "16 GB" updates the checked radio', async ({ page }) => {
    await page.goto('/showcase/primitives/radio');

    await page.getByRole('button', { name: 'Controlled group', exact: true }).click();

    const preview = page.getByLabel('Controlled group');
    await expect(preview).toBeVisible();

    // "32 GB" is initially checked
    const radio32 = preview.locator('#memory-showcase-32');
    await expect(radio32).toBeChecked();

    // Click "16 GB" label to select it
    const radio16 = preview.locator('#memory-showcase-16');
    await radio16.click();

    // After re-render, "16 GB" is checked and "32 GB" is not
    await expect(radio16).toBeChecked();
    await expect(radio32).not.toBeChecked();
  });

  // 37. Controlled group: Arrow key navigation changes focus within the group
  test('37. Controlled group: ArrowDown key moves focus to next radio', async ({ page }) => {
    await page.goto('/showcase/primitives/radio');

    await page.getByRole('button', { name: 'Controlled group', exact: true }).click();

    const preview = page.getByLabel('Controlled group');
    await expect(preview).toBeVisible();

    // Focus the checked "32 GB" radio (native browser behavior: Tab moves to the
    // checked radio in the group)
    const radio32 = preview.locator('#memory-showcase-32');
    await radio32.focus();

    // Press ArrowDown — native radio behavior moves focus to the next radio
    await page.keyboard.press('ArrowDown');

    // After ArrowDown from "32 GB", focus (and checked state) moves to "64 GB"
    const radio64 = preview.locator('#memory-showcase-64');
    await expect(radio64).toBeFocused();
  });

  // 38. Controlled group: radio wrapper height >= 44px (touch target)
  test('38. Controlled group: radio row height is at least 44px', async ({ page }) => {
    await page.goto('/showcase/primitives/radio');

    await page.getByRole('button', { name: 'Controlled group', exact: true }).click();

    const preview = page.getByLabel('Controlled group');
    await expect(preview).toBeVisible();

    // The Radio component renders a div with min-h-[44px]; check the wrapper
    // by targeting the label for "16 GB" and measuring its parent row
    const radio16 = preview.locator('#memory-showcase-16');
    const rowHeight = await radio16.evaluate((el) => {
      // The radio is inside a 20x20 container inside a flex row div
      const row = el.closest('.flex.items-center') as HTMLElement | null;
      return row ? row.getBoundingClientRect().height : 0;
    });
    expect(rowHeight).toBeGreaterThanOrEqual(44);
  });
});

// ── Select tests ──────────────────────────────────────────────────────────────

test.describe('Select — showcase route', () => {
  // 39. Route loads without JS errors
  test('39. /showcase/primitives/select loads without JS errors', async ({ page }) => {
    const jsErrors: string[] = [];
    page.on('pageerror', (err) => jsErrors.push(err.message));

    await page.goto('/showcase/primitives/select');
    await expect(page.getByRole('heading', { name: 'Select' })).toBeVisible();

    expect(jsErrors, `JS errors: ${jsErrors.join(', ')}`).toHaveLength(0);
  });

  // 40. Default scenario renders with visible label "Category"
  test('40. Default scenario renders with visible label "Category"', async ({ page }) => {
    await page.goto('/showcase/primitives/select');

    // "Default" is the first scenario — active on load
    const preview = page.getByLabel('Default');
    await expect(preview).toBeVisible();

    // Use exact: true to avoid matching "Select a category" option text
    await expect(preview.getByText('Category', { exact: true })).toBeVisible();
  });

  // 41. Select has correct id and label is associated via htmlFor
  test('41. Default scenario: select id and label association via htmlFor', async ({ page }) => {
    await page.goto('/showcase/primitives/select');

    const preview = page.getByLabel('Default');
    await expect(preview).toBeVisible();

    // getByLabel uses the <label htmlFor> association
    const select = preview.getByLabel('Category');
    await expect(select).toBeVisible();
    await expect(select).toHaveAttribute('id', 'default-select');
  });

  // 42. Selecting an option updates the select value
  test('42. Selecting "CPUs" option updates the select value', async ({ page }) => {
    await page.goto('/showcase/primitives/select');

    const preview = page.getByLabel('Default');
    await expect(preview).toBeVisible();

    const select = preview.locator('#default-select');
    await select.selectOption({ label: 'CPUs' });
    await expect(select).toHaveValue('cpu');
  });

  // 43. Error state: role="alert" paragraph visible
  test('43. Error state: role="alert" paragraph is present with error text', async ({ page }) => {
    await page.goto('/showcase/primitives/select');

    await page.getByRole('button', { name: 'Error state', exact: true }).click();

    const preview = page.getByLabel('Error state');
    await expect(preview).toBeVisible();

    const alert = preview.getByRole('alert');
    await expect(alert).toBeVisible();
    await expect(alert).toContainText('Please select a category to continue.');
  });

  // 44. Error state: aria-invalid="true" on the select
  test('44. Error state: aria-invalid="true" is set on the select', async ({ page }) => {
    await page.goto('/showcase/primitives/select');

    await page.getByRole('button', { name: 'Error state', exact: true }).click();

    const preview = page.getByLabel('Error state');
    await expect(preview).toBeVisible();

    const select = preview.locator('#error-select');
    await expect(select).toHaveAttribute('aria-invalid', 'true');
  });

  // 45. Disabled: native disabled attribute present
  test('45. Disabled: native disabled attribute is present on the select', async ({ page }) => {
    await page.goto('/showcase/primitives/select');

    await page.getByRole('button', { name: 'Disabled', exact: true }).click();

    const preview = page.getByLabel('Disabled');
    await expect(preview).toBeVisible();

    const select = preview.locator('#disabled-select');
    await expect(select).toBeDisabled();
  });

  // 46. Select height >= 44px
  test('46. Select height is at least 44px', async ({ page }) => {
    await page.goto('/showcase/primitives/select');

    const preview = page.getByLabel('Default');
    await expect(preview).toBeVisible();

    const select = preview.locator('#default-select');
    const height = await select.evaluate((el) => el.getBoundingClientRect().height);
    expect(height).toBeGreaterThanOrEqual(44);
  });
});

// ── Nested theme isolation regression ─────────────────────────────────────────

test.describe('47. Nested theme isolation regression — Gaming global + professional/gaming scoped panels', () => {
  test('47. Professional-scoped btn-primary has no gradient; Gaming-scoped btn-primary has gradient', async ({ page }) => {
    await page.goto('/showcase/primitives/button');
    await expect(page.getByRole('heading', { name: 'Button' })).toBeVisible();

    // Switch global theme to Gaming
    await page.getByRole('option', { name: /gaming/i }).first().click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'gaming');

    // Enable three-theme comparison mode
    const comparisonToggle = page.getByRole('button', { name: 'Three-theme comparison', exact: true });
    await comparisonToggle.click();
    await expect(page.getByRole('button', { name: 'Comparison ON', exact: true })).toBeVisible();

    // Professional-scoped panel: .btn-primary should have no linear-gradient
    const professionalPanel = page.locator('[data-testid="comparison-panel-professional"]');
    await expect(professionalPanel).toBeVisible();
    const professionalPrimaryBtn = professionalPanel.locator('.btn-primary').first();
    await expect(professionalPrimaryBtn).toBeVisible();

    const professionalBgImage = await professionalPrimaryBtn.evaluate((el) =>
      window.getComputedStyle(el).backgroundImage,
    );
    expect(professionalBgImage, 'Professional-scoped btn-primary should not have linear-gradient').not.toMatch(/linear-gradient/i);

    // Gaming-scoped panel: .btn-primary should have linear-gradient
    const gamingPanel = page.locator('[data-testid="comparison-panel-gaming"]');
    await expect(gamingPanel).toBeVisible();
    const gamingPrimaryBtn = gamingPanel.locator('.btn-primary').first();
    await expect(gamingPrimaryBtn).toBeVisible();

    const gamingBgImage = await gamingPrimaryBtn.evaluate((el) =>
      window.getComputedStyle(el).backgroundImage,
    );
    expect(gamingBgImage, 'Gaming-scoped btn-primary should have linear-gradient').toMatch(/linear-gradient/i);
  });
});

// ── Badge tests ───────────────────────────────────────────────────────────────

test.describe('Badge — showcase route', () => {
  test('48. /showcase/primitives/badge loads without JS errors', async ({ page }) => {
    const jsErrors: string[] = [];
    page.on('pageerror', (err) => jsErrors.push(err.message));

    await page.goto('/showcase/primitives/badge');
    await expect(page.getByRole('heading', { name: 'Badge' })).toBeVisible();

    expect(jsErrors, `JS errors: ${jsErrors.join(', ')}`).toHaveLength(0);
  });

  test('49. All variants scenario renders 5 badges', async ({ page }) => {
    await page.goto('/showcase/primitives/badge');

    const preview = page.getByLabel('All variants');
    await expect(preview).toBeVisible();

    // 5 badges: Default, Success, Warning, Error, Info
    for (const label of ['Default', 'Success', 'Warning', 'Error', 'Info']) {
      await expect(preview.getByText(label, { exact: true })).toBeVisible();
    }
  });

  test('50. All sizes scenario renders Small and Medium badges', async ({ page }) => {
    await page.goto('/showcase/primitives/badge');

    await page.getByRole('button', { name: 'All sizes', exact: true }).click();

    const preview = page.getByLabel('All sizes');
    await expect(preview).toBeVisible();

    await expect(preview.getByText('Small', { exact: true })).toBeVisible();
    await expect(preview.getByText('Medium', { exact: true })).toBeVisible();
  });

  test('51. Badge has no interactive role (not a button, not a link)', async ({ page }) => {
    await page.goto('/showcase/primitives/badge');

    const preview = page.getByLabel('All variants');
    await expect(preview).toBeVisible();

    // Badge must not be interactive — no buttons or links in the preview
    const buttonCount = await preview.getByRole('button').count();
    const linkCount = await preview.getByRole('link').count();

    expect(buttonCount).toBe(0);
    expect(linkCount).toBe(0);
  });

  test('52. Badge is a <span> element', async ({ page }) => {
    await page.goto('/showcase/primitives/badge');

    const preview = page.getByLabel('All variants');
    await expect(preview).toBeVisible();

    // The first badge should be a <span>
    const badge = preview.locator('span').filter({ hasText: 'Default' }).first();
    const tagName = await badge.evaluate((el) => el.tagName);
    expect(tagName).toBe('SPAN');
  });

  test('53. Category examples renders 5 category badges', async ({ page }) => {
    await page.goto('/showcase/primitives/badge');

    await page.getByRole('button', { name: 'Category examples', exact: true }).click();

    const preview = page.getByLabel('Category examples');
    await expect(preview).toBeVisible();

    for (const cat of ['CPUs', 'GPUs', 'Memory', 'Storage', 'Accessories']) {
      await expect(preview.getByText(cat, { exact: true })).toBeVisible();
    }
  });

  test('54. Status examples renders In stock, Low stock, Out of stock badges', async ({ page }) => {
    await page.goto('/showcase/primitives/badge');

    await page.getByRole('button', { name: 'Status examples', exact: true }).click();

    const preview = page.getByLabel('Status examples');
    await expect(preview).toBeVisible();

    await expect(preview.getByText('In stock')).toBeVisible();
    await expect(preview.getByText('Low stock')).toBeVisible();
    await expect(preview.getByText('Out of stock')).toBeVisible();
  });
});

// ── Card tests ────────────────────────────────────────────────────────────────

test.describe('Card — showcase route', () => {
  test('55. /showcase/primitives/card loads without JS errors', async ({ page }) => {
    const jsErrors: string[] = [];
    page.on('pageerror', (err) => jsErrors.push(err.message));

    await page.goto('/showcase/primitives/card');
    await expect(page.getByRole('heading', { name: 'Card' })).toBeVisible();

    expect(jsErrors, `JS errors: ${jsErrors.join(', ')}`).toHaveLength(0);
  });

  test('56. Static div card has no role="button"', async ({ page }) => {
    await page.goto('/showcase/primitives/card');

    const preview = page.getByLabel('Static div');
    await expect(preview).toBeVisible();

    // Static card must not expose role="button"
    const buttonCount = await preview.getByRole('button').count();
    expect(buttonCount).toBe(0);
  });

  test('57. Article card renders as an <article> element', async ({ page }) => {
    await page.goto('/showcase/primitives/card');

    await page.getByRole('button', { name: 'Article card', exact: true }).click();

    const preview = page.getByLabel('Article card');
    await expect(preview).toBeVisible();

    const article = preview.locator('article').first();
    await expect(article).toBeVisible();
    await expect(preview.getByText('Article heading')).toBeVisible();
  });

  test('58. List items scenario renders 3 <li> cards', async ({ page }) => {
    await page.goto('/showcase/primitives/card');

    await page.getByRole('button', { name: 'List items', exact: true }).click();

    const preview = page.getByLabel('List items');
    await expect(preview).toBeVisible();

    const listItems = preview.locator('li');
    await expect(listItems).toHaveCount(3);
  });

  test('59. Interactive card has role="button" and tabIndex=0', async ({ page }) => {
    await page.goto('/showcase/primitives/card');

    await page.getByRole('button', { name: 'Interactive card', exact: true }).click();

    const preview = page.getByLabel('Interactive card', { exact: true });
    await expect(preview).toBeVisible();

    const card = preview.getByRole('button', { name: 'Interactive card example' });
    await expect(card).toBeVisible();
    await expect(card).toHaveAttribute('tabindex', '0');
  });

  test('60. Interactive card click increments counter', async ({ page }) => {
    await page.goto('/showcase/primitives/card');

    await page.getByRole('button', { name: 'Interactive card', exact: true }).click();

    const preview = page.getByLabel('Interactive card', { exact: true });
    await expect(preview).toBeVisible();

    await expect(preview.getByText(/clicked 0 times/i)).toBeVisible();

    const card = preview.getByRole('button', { name: 'Interactive card example' });
    await card.click();

    await expect(preview.getByText(/clicked 1 time/i)).toBeVisible();
  });

  test('61. Interactive card Enter key activates the card', async ({ page }) => {
    await page.goto('/showcase/primitives/card');

    await page.getByRole('button', { name: 'Keyboard interaction', exact: true }).click();

    const preview = page.getByLabel('Keyboard interaction');
    await expect(preview).toBeVisible();

    await expect(preview.getByText(/activated 0 times/i)).toBeVisible();

    const card = preview.getByRole('button', { name: 'Keyboard-navigable card' });
    await card.focus();
    await page.keyboard.press('Enter');

    await expect(preview.getByText(/activated 1 time/i)).toBeVisible();
  });

  test('62. Interactive card Space key activates the card', async ({ page }) => {
    await page.goto('/showcase/primitives/card');

    await page.getByRole('button', { name: 'Keyboard interaction', exact: true }).click();

    const preview = page.getByLabel('Keyboard interaction');
    await expect(preview).toBeVisible();

    const card = preview.getByRole('button', { name: 'Keyboard-navigable card' });
    await card.focus();
    await page.keyboard.press('Space');

    await expect(preview.getByText(/activated 1 time/i)).toBeVisible();
  });

  test('63. Card with button: nested button fires click independently', async ({ page }) => {
    await page.goto('/showcase/primitives/card');

    await page.getByRole('button', { name: 'Card with button', exact: true }).click();

    const preview = page.getByLabel('Card with button');
    await expect(preview).toBeVisible();

    const btn = preview.getByRole('button', { name: 'Activate button' });
    await btn.click();

    await expect(preview.getByRole('button', { name: 'Activated!' })).toBeVisible();
  });
});

// ── Skeleton tests ────────────────────────────────────────────────────────────

test.describe('Skeleton — showcase route', () => {
  test('64. /showcase/primitives/skeleton loads without JS errors', async ({ page }) => {
    const jsErrors: string[] = [];
    page.on('pageerror', (err) => jsErrors.push(err.message));

    await page.goto('/showcase/primitives/skeleton');
    await expect(page.getByRole('heading', { name: 'Skeleton' })).toBeVisible();

    expect(jsErrors, `JS errors: ${jsErrors.join(', ')}`).toHaveLength(0);
  });

  test('65. Single text line skeleton is aria-hidden="true"', async ({ page }) => {
    await page.goto('/showcase/primitives/skeleton');

    const preview = page.getByLabel('Single text line');
    await expect(preview).toBeVisible();

    const skeleton = preview.locator('[aria-hidden="true"]').first();
    await expect(skeleton).toBeVisible();
  });

  test('66. Rectangular skeleton has non-zero height', async ({ page }) => {
    await page.goto('/showcase/primitives/skeleton');

    await page.getByRole('button', { name: 'Rectangular', exact: true }).click();

    const preview = page.getByLabel('Rectangular');
    await expect(preview).toBeVisible();

    const skeleton = preview.locator('[aria-hidden="true"]').first();
    const height = await skeleton.evaluate((el) => el.getBoundingClientRect().height);
    expect(height).toBeGreaterThan(0);
  });

  test('67. Circular skeleton has rounded-full class', async ({ page }) => {
    await page.goto('/showcase/primitives/skeleton');

    await page.getByRole('button', { name: 'Circular', exact: true }).click();

    const preview = page.getByLabel('Circular');
    await expect(preview).toBeVisible();

    const circular = preview.locator('.rounded-full').first();
    await expect(circular).toBeVisible();
  });

  test('68. Multi-line text skeleton renders 4 line spans', async ({ page }) => {
    await page.goto('/showcase/primitives/skeleton');

    await page.getByRole('button', { name: 'Multiple text lines', exact: true }).click();

    const preview = page.getByLabel('Multiple text lines');
    await expect(preview).toBeVisible();

    // The multi-line variant renders a wrapper <span> with line <span> children
    const lineSpans = preview.locator('span[aria-hidden="true"] > span');
    await expect(lineSpans).toHaveCount(4);
  });

  test('69. No animation skeleton has no backgroundImage (uses solid bg-color)', async ({ page }) => {
    await page.goto('/showcase/primitives/skeleton');

    await page.getByRole('button', { name: 'No animation', exact: true }).click();

    const preview = page.getByLabel('No animation');
    await expect(preview).toBeVisible();

    // With animate={false}, the skeleton uses backgroundColor only
    const skeleton = preview.locator('[aria-hidden="true"] > span').first();
    const bgImage = await skeleton.evaluate((el) =>
      window.getComputedStyle(el).backgroundImage,
    );
    expect(bgImage).toBe('none');
  });

  test('70. Product layout loading renders at least 4 skeleton elements', async ({ page }) => {
    await page.goto('/showcase/primitives/skeleton');

    await page.getByRole('button', { name: 'Product layout loading', exact: true }).click();

    const preview = page.getByLabel('Product layout loading');
    await expect(preview).toBeVisible();

    const skeletons = preview.locator('[aria-hidden="true"]');
    const count = await skeletons.count();
    expect(count).toBeGreaterThanOrEqual(4);
  });
});

// ── Step 38 regression tests ──────────────────────────────────────────────────

test.describe('Step 38 regressions', () => {
  test('71. Radio: clicking label text (not circle) triggers selection change', async ({ page }) => {
    await page.goto('/showcase/primitives/radio');

    await page.getByRole('button', { name: 'Controlled group', exact: true }).click();

    const preview = page.getByLabel('Controlled group');
    await expect(preview).toBeVisible();

    // "32 GB" is initially checked
    const radio32 = preview.locator('#memory-showcase-32');
    await expect(radio32).toBeChecked();

    // Click the text span of the "16 GB" option (not the radio circle)
    // span.select-none is the label text span inside the Radio component's <label> wrapper
    await preview.locator('span.select-none', { hasText: '16 GB' }).click();

    await expect(radio32).not.toBeChecked();
    const radio16 = preview.locator('#memory-showcase-16');
    await expect(radio16).toBeChecked();
  });

  test('72. Button loading state has sr-only "Loading" text in DOM', async ({ page }) => {
    await page.goto('/showcase/primitives/button');

    await page.getByRole('button', { name: 'Loading state', exact: true }).click();

    const preview = page.getByLabel('Loading state');
    await expect(preview).toBeVisible();

    // sr-only "Loading" span must be present for screen reader announcement
    const srOnly = preview.locator('.sr-only').filter({ hasText: 'Loading' }).first();
    await expect(srOnly).toBeAttached();
  });
});

// ── Dialog tests ──────────────────────────────────────────────────────────────

test.describe('Dialog — showcase route', () => {
  test('73. /showcase/primitives/dialog loads without JS errors', async ({ page }) => {
    const jsErrors: string[] = [];
    page.on('pageerror', (err) => jsErrors.push(err.message));

    await page.goto('/showcase/primitives/dialog');
    await expect(page.getByRole('heading', { name: 'Dialog' })).toBeVisible();

    expect(jsErrors).toHaveLength(0);
  });

  test('74. Dialog opens with role="dialog" and aria-modal="true"', async ({ page }) => {
    await page.goto('/showcase/primitives/dialog');

    const preview = page.getByLabel('Basic dialog');
    await preview.getByRole('button', { name: 'Open dialog' }).click();

    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAttribute('aria-modal', 'true');
  });

  test('75. Dialog title is accessible via aria-labelledby', async ({ page }) => {
    await page.goto('/showcase/primitives/dialog');

    const preview = page.getByLabel('Basic dialog');
    await preview.getByRole('button', { name: 'Open dialog' }).click();

    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();

    const labelledById = await dialog.getAttribute('aria-labelledby');
    expect(labelledById).toBeTruthy();

    // useId() generates ids with colons (e.g. ":r1:") — use attribute selector, not #id
    const titleEl = page.locator(`[id="${labelledById}"]`);
    await expect(titleEl).toHaveText('Basic Dialog');
  });

  test('76. Dialog close button dismisses the dialog', async ({ page }) => {
    await page.goto('/showcase/primitives/dialog');

    const preview = page.getByLabel('Basic dialog');
    await preview.getByRole('button', { name: 'Open dialog' }).click();

    await expect(page.getByRole('dialog')).toBeVisible();

    await page.getByRole('button', { name: /close dialog/i }).click();

    await expect(page.getByRole('dialog')).not.toBeVisible();
  });

  test('77. Escape key dismisses the dialog', async ({ page }) => {
    await page.goto('/showcase/primitives/dialog');

    const preview = page.getByLabel('Basic dialog');
    await preview.getByRole('button', { name: 'Open dialog' }).click();

    await expect(page.getByRole('dialog')).toBeVisible();

    await page.keyboard.press('Escape');

    await expect(page.getByRole('dialog')).not.toBeVisible();
  });

  test('78. Backdrop click dismisses the dialog', async ({ page }) => {
    await page.goto('/showcase/primitives/dialog');

    const preview = page.getByLabel('Basic dialog');
    await preview.getByRole('button', { name: 'Open dialog' }).click();

    await expect(page.getByRole('dialog')).toBeVisible();

    // Click the fixed overlay wrapper (not the dialog panel itself)
    await page.locator('.fixed.inset-0.z-modal').click({ position: { x: 10, y: 10 } });

    await expect(page.getByRole('dialog')).not.toBeVisible();
  });

  test('79. Dialog with actions footer renders Cancel and Confirm buttons', async ({ page }) => {
    await page.goto('/showcase/primitives/dialog');

    await page.getByRole('button', { name: 'Dialog with actions', exact: true }).click();

    const preview = page.getByLabel('Dialog with actions');
    await preview.getByRole('button', { name: 'Open confirmation' }).click();

    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('button', { name: 'Cancel' })).toBeVisible();
    await expect(dialog.getByRole('button', { name: 'Confirm' })).toBeVisible();
  });

  test('80. Dialog Confirm action dismisses and shows result', async ({ page }) => {
    await page.goto('/showcase/primitives/dialog');

    await page.getByRole('button', { name: 'Dialog with actions', exact: true }).click();

    const preview = page.getByLabel('Dialog with actions');
    await preview.getByRole('button', { name: 'Open confirmation' }).click();

    await page.getByRole('dialog').getByRole('button', { name: 'Confirm' }).click();

    await expect(page.getByRole('dialog')).not.toBeVisible();
    await expect(preview.getByText('Result: confirmed')).toBeVisible();
  });

  test('81. Dialog is portaled — rendered in document.body', async ({ page }) => {
    await page.goto('/showcase/primitives/dialog');

    const preview = page.getByLabel('Basic dialog');
    await preview.getByRole('button', { name: 'Open dialog' }).click();

    // The fixed overlay wrapper is a direct child of body (ReactDOM.createPortal)
    const overlayIsChildOfBody = await page.locator('.fixed.inset-0.z-modal').evaluate(
      (el) => el.parentElement?.tagName === 'BODY'
    );
    expect(overlayIsChildOfBody).toBe(true);
  });
});

// ── Drawer tests ──────────────────────────────────────────────────────────────

test.describe('Drawer — showcase route', () => {
  test('82. /showcase/primitives/drawer loads without JS errors', async ({ page }) => {
    const jsErrors: string[] = [];
    page.on('pageerror', (err) => jsErrors.push(err.message));

    await page.goto('/showcase/primitives/drawer');
    await expect(page.getByRole('heading', { name: 'Drawer' })).toBeVisible();

    expect(jsErrors).toHaveLength(0);
  });

  test('83. Drawer opens with role="dialog" and aria-modal="true"', async ({ page }) => {
    await page.goto('/showcase/primitives/drawer');

    const preview = page.getByLabel('Right drawer (default)');
    await preview.getByRole('button', { name: 'Open right drawer' }).click();

    const drawer = page.getByRole('dialog');
    await expect(drawer).toBeVisible();
    await expect(drawer).toHaveAttribute('aria-modal', 'true');
  });

  test('84. Drawer title is accessible via aria-labelledby', async ({ page }) => {
    await page.goto('/showcase/primitives/drawer');

    const preview = page.getByLabel('Right drawer (default)');
    await preview.getByRole('button', { name: 'Open right drawer' }).click();

    const drawer = page.getByRole('dialog');
    const labelledById = await drawer.getAttribute('aria-labelledby');
    expect(labelledById).toBeTruthy();

    // useId() generates ids with colons — use attribute selector, not #id
    const titleEl = page.locator(`[id="${labelledById}"]`);
    await expect(titleEl).toHaveText('Right Drawer');
  });

  test('85. Drawer close button dismisses the drawer', async ({ page }) => {
    await page.goto('/showcase/primitives/drawer');

    const preview = page.getByLabel('Right drawer (default)');
    await preview.getByRole('button', { name: 'Open right drawer' }).click();

    await expect(page.getByRole('dialog')).toBeVisible();

    await page.getByRole('button', { name: /close drawer/i }).click();

    await expect(page.getByRole('dialog')).not.toBeVisible();
  });

  test('86. Escape key dismisses the drawer', async ({ page }) => {
    await page.goto('/showcase/primitives/drawer');

    const preview = page.getByLabel('Right drawer (default)');
    await preview.getByRole('button', { name: 'Open right drawer' }).click();

    await expect(page.getByRole('dialog')).toBeVisible();

    await page.keyboard.press('Escape');

    await expect(page.getByRole('dialog')).not.toBeVisible();
  });

  test('87. Left drawer opens from the left edge', async ({ page }) => {
    await page.goto('/showcase/primitives/drawer');

    await page.getByRole('button', { name: 'Left drawer', exact: true }).click();

    const preview = page.getByLabel('Left drawer');
    await preview.getByRole('button', { name: 'Open left drawer' }).click();

    const drawer = page.getByRole('dialog');
    await expect(drawer).toBeVisible();

    // Left drawer panel should have left-0 class (positioned at left edge)
    await expect(drawer).toHaveClass(/left-0/);
  });

  test('88. Drawer is portaled — rendered in document.body', async ({ page }) => {
    await page.goto('/showcase/primitives/drawer');

    const preview = page.getByLabel('Right drawer (default)');
    await preview.getByRole('button', { name: 'Open right drawer' }).click();

    // The fixed overlay wrapper is a direct child of body (ReactDOM.createPortal)
    const overlayIsChildOfBody = await page.locator('.fixed.inset-0.z-modal').evaluate(
      (el) => el.parentElement?.tagName === 'BODY'
    );
    expect(overlayIsChildOfBody).toBe(true);
  });

  test('89. Drawer with actions — Apply filters closes and shows result', async ({ page }) => {
    await page.goto('/showcase/primitives/drawer');

    await page.getByRole('button', { name: 'Drawer with actions', exact: true }).click();

    const preview = page.getByLabel('Drawer with actions');
    await preview.getByRole('button', { name: 'Open filter drawer' }).click();

    await page.getByRole('dialog').getByRole('button', { name: 'Apply filters' }).click();

    await expect(page.getByRole('dialog')).not.toBeVisible();
    await expect(preview.getByText('Result: applied')).toBeVisible();
  });
});

// ── SearchInput — showcase route ──────────────────────────────────────────────

test.describe('SearchInput — showcase route', () => {
  test('90. /showcase/shell/search-input loads without JS errors', async ({ page }) => {
    const jsErrors: string[] = [];
    page.on('pageerror', (err) => jsErrors.push(err.message));

    await page.goto('/showcase/shell/search-input');
    await expect(page.getByRole('heading', { name: 'SearchInput' })).toBeVisible();

    expect(jsErrors).toHaveLength(0);
  });

  test('91. Default scenario renders search form with accessible input', async ({ page }) => {
    await page.goto('/showcase/shell/search-input');

    const preview = page.getByLabel('Default');
    await expect(preview).toBeVisible();

    await expect(preview.getByRole('search')).toBeVisible();
    await expect(preview.getByRole('searchbox', { name: 'Search products' })).toBeVisible();
    await expect(preview.getByRole('button', { name: 'Search' })).toBeVisible();
  });

  test('92. With-clear scenario shows clear button when value is pre-filled', async ({ page }) => {
    await page.goto('/showcase/shell/search-input');

    await page.getByRole('button', { name: 'With value and clear button', exact: true }).click();

    const preview = page.getByLabel('With value and clear button');
    await expect(preview).toBeVisible();

    await expect(preview.getByRole('button', { name: 'Clear search' })).toBeVisible();
  });

  test('93. Clear button clears the input value', async ({ page }) => {
    await page.goto('/showcase/shell/search-input');

    await page.getByRole('button', { name: 'With value and clear button', exact: true }).click();

    const preview = page.getByLabel('With value and clear button');
    const clearBtn = preview.getByRole('button', { name: 'Clear search' });
    await clearBtn.click();

    await expect(preview.getByRole('searchbox')).toHaveValue('');
    await expect(preview.getByRole('button', { name: 'Clear search' })).not.toBeVisible();
  });

  test('94. Loading state disables input and hides clear button', async ({ page }) => {
    await page.goto('/showcase/shell/search-input');

    await page.getByRole('button', { name: 'Loading state', exact: true }).click();

    const preview = page.getByLabel('Loading state');
    await expect(preview).toBeVisible();

    await expect(preview.getByRole('searchbox')).toBeDisabled();
    await expect(preview.getByRole('button', { name: 'Clear search' })).not.toBeVisible();
  });

  test('95. Submitting form via Enter shows submitted text', async ({ page }) => {
    await page.goto('/showcase/shell/search-input');

    const preview = page.getByLabel('Default');
    await expect(preview).toBeVisible();

    const input = preview.getByRole('searchbox');
    await input.fill('RTX 4090');
    await input.press('Enter');

    await expect(preview.getByText(/Submitted:.*RTX 4090/)).toBeVisible();
  });
});

// ── SearchOverlay — showcase route ────────────────────────────────────────────

test.describe('SearchOverlay — showcase route', () => {
  test('96. /showcase/shell/search-overlay loads without JS errors', async ({ page }) => {
    const jsErrors: string[] = [];
    page.on('pageerror', (err) => jsErrors.push(err.message));

    await page.goto('/showcase/shell/search-overlay');
    await expect(page.getByRole('heading', { name: 'SearchOverlay' })).toBeVisible();

    expect(jsErrors).toHaveLength(0);
  });

  test('97. Opening the overlay renders dialog with aria-modal', async ({ page }) => {
    await page.goto('/showcase/shell/search-overlay');

    const preview = page.getByLabel('Interactive');
    await expect(preview).toBeVisible();

    await preview.getByRole('button', { name: 'Open search' }).click();

    const dialog = page.getByRole('dialog', { name: 'Search' });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAttribute('aria-modal', 'true');
  });

  test('98. Close button dismisses the overlay', async ({ page }) => {
    await page.goto('/showcase/shell/search-overlay');

    const preview = page.getByLabel('Interactive');
    await preview.getByRole('button', { name: 'Open search' }).click();

    await expect(page.getByRole('dialog', { name: 'Search' })).toBeVisible();

    await page.getByRole('button', { name: 'Close search' }).click();

    await expect(page.getByRole('dialog', { name: 'Search' })).not.toBeVisible();
  });

  test('99. Escape key dismisses the overlay', async ({ page }) => {
    await page.goto('/showcase/shell/search-overlay');

    const preview = page.getByLabel('Interactive');
    await preview.getByRole('button', { name: 'Open search' }).click();

    await expect(page.getByRole('dialog', { name: 'Search' })).toBeVisible();

    await page.keyboard.press('Escape');

    await expect(page.getByRole('dialog', { name: 'Search' })).not.toBeVisible();
  });

  test('100. Search input is focused when overlay opens', async ({ page }) => {
    await page.goto('/showcase/shell/search-overlay');

    const preview = page.getByLabel('Interactive');
    await preview.getByRole('button', { name: 'Open search' }).click();

    // useFocusTrap focuses the first focusable element (the search input)
    const searchInput = page.getByRole('searchbox', { name: 'Search products' });
    await expect(searchInput).toBeVisible();
    await expect(searchInput).toBeFocused();
  });

  test('101. Submitting a query calls onSubmit and closes the overlay', async ({ page }) => {
    await page.goto('/showcase/shell/search-overlay');

    const preview = page.getByLabel('Interactive');
    await preview.getByRole('button', { name: 'Open search' }).click();

    await page.getByRole('searchbox', { name: 'Search products' }).fill('CPU');
    await page.keyboard.press('Enter');

    await expect(page.getByRole('dialog', { name: 'Search' })).not.toBeVisible();
    await expect(preview.getByText(/Search submitted:.*CPU/)).toBeVisible();
  });

  test('102. Pre-filled scenario opens with initialQuery in input', async ({ page }) => {
    await page.goto('/showcase/shell/search-overlay');

    await page.getByRole('button', { name: 'Pre-filled query', exact: true }).click();

    const preview = page.getByLabel('Pre-filled query');
    await preview.getByRole('button', { name: 'Open search with pre-filled query' }).click();

    await expect(page.getByRole('searchbox', { name: 'Search products' })).toHaveValue('RTX 4090');
  });

  test('103. Overlay is portaled — rendered in document.body', async ({ page }) => {
    await page.goto('/showcase/shell/search-overlay');

    const preview = page.getByLabel('Interactive');
    await preview.getByRole('button', { name: 'Open search' }).click();

    // The fixed overlay wrapper should be a direct child of body
    const isPortaled = await page.locator('.fixed.inset-0.z-modal').evaluate(
      (el) => el.parentElement?.tagName === 'BODY',
    );
    expect(isPortaled).toBe(true);
  });
});