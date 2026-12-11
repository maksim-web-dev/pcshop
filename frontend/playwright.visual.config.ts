import { defineConfig, devices } from '@playwright/test';

/**
 * Visual regression configuration — separate from the functional Firefox E2E suite.
 *
 * Commands:
 *   Capture candidates:  npx playwright test --config playwright.visual.config.ts --update-snapshots
 *   Compare vs baseline: npx playwright test --config playwright.visual.config.ts
 *   View report:         npx playwright show-report visual-report
 *
 * Reference environment:
 *   Browser:        Firefox (Playwright-managed, same version as functional suite)
 *   Playwright:     1.65.2
 *   Device scale:   1 (DPR 1)
 *   Locale:         en-US
 *   Timezone:       UTC
 *   Fonts:          Google Fonts CDN (Inter, DM Sans, Playfair Display, Rajdhani) — see known limitations
 *   Images:         placehold.co intercepted with deterministic SVG (via mockPlaceholderImages helper)
 *
 * Known limitations:
 *   - Google Fonts loaded from CDN (TD-10). Screenshots may differ if CDN font rendering changes.
 *     Mitigated by document.fonts.ready wait; not fully mitigated against CDN unavailability.
 *   - placehold.co images are intercepted with local SVG placeholders — not production asset appearance.
 *
 * Candidate/baseline separation:
 *   Snapshots are created by --update-snapshots and stored in e2e/visual/__screenshots__/.
 *   These are CANDIDATES until human-approved and committed to git.
 *   After AI review (Step 62) and human approval, commit e2e/visual/__screenshots__/ as official baselines.
 *   Subsequent comparison runs (without --update-snapshots) compare against committed baselines.
 */
export default defineConfig({
  testDir: './e2e/visual',
  snapshotDir: './e2e/visual/__screenshots__',
  snapshotPathTemplate: '{snapshotDir}/{arg}{ext}',
  fullyParallel: false,
  workers: 1,
  retries: 0,
  timeout: 60_000,
  reporter: [['html', { outputFolder: 'visual-report' }], ['list']],
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'off',
    locale: 'en-US',
    timezoneId: 'UTC',
  },
  expect: {
    toHaveScreenshot: {
      maxDiffPixels: 100,
    },
  },
  projects: [
    {
      name: 'visual-firefox',
      use: {
        ...devices['Desktop Firefox'],
      },
    },
  ],
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:3000',
    reuseExistingServer: true,
  },
});