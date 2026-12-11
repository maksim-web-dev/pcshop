import { defineConfig, devices } from '@playwright/test';

/**
 * Visual regression CAPTURE configuration.
 *
 * Writes new screenshot candidates to e2e/visual/__candidates__/.
 * Candidates are UNAPPROVED — do NOT commit as baselines without human review.
 *
 * Usage:
 *   npm run test:visual:capture    — capture / overwrite all candidates
 *   npm run test:visual:reproducibility — capture twice, compare runs (see repro.mjs)
 *
 * To promote candidates to baselines after human approval:
 *   cp -r e2e/visual/__candidates__/ e2e/visual/__baselines__/
 *   git add e2e/visual/__baselines__/
 *
 * Reference environment:
 *   Browser:        Firefox (Playwright-managed)
 *   Playwright:     1.65.2
 *   Device scale:   1 (DPR 1)
 *   Locale:         en-US
 *   Timezone:       UTC
 */
export default defineConfig({
  testDir: './e2e/visual',
  snapshotDir: './e2e/visual/__candidates__',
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
      // Threshold is not evaluated in --update-snapshots mode (always writes new snapshot).
      // Set to 0 for config parity with compare mode; has no runtime effect during capture.
      maxDiffPixels: 0,
    },
  },
  projects: [
    {
      name: 'visual-firefox-capture',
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