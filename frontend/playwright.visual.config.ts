import { defineConfig, devices } from '@playwright/test';

/**
 * Visual regression COMPARISON configuration — compares against approved baselines.
 *
 * Reads snapshots from e2e/visual/__baselines__/.
 * NEVER updates baselines. Fails explicitly if baselines are missing.
 *
 * Usage:
 *   npm run test:visual:compare    — compare current app against approved baselines
 *   npm run test:visual:report     — view last comparison report
 *
 * Baseline workflow:
 *   1. Run npm run test:visual:capture to generate candidates.
 *   2. Run npm run test:visual:reproducibility to verify stability.
 *   3. Human reviews candidates in e2e/visual/__candidates__/.
 *   4. Human approves: copy candidates to __baselines__/ and commit.
 *   5. npm run test:visual:compare now passes.
 *
 * Reference environment:
 *   Browser:        Firefox (Playwright-managed)
 *   Playwright:     1.65.2
 *   Device scale:   1 (DPR 1)
 *   Locale:         en-US
 *   Timezone:       UTC
 *
 * Known limitations:
 *   - TD-10: Google Fonts from CDN — screenshots may differ if CDN rendering changes.
 *   - placehold.co images are intercepted with deterministic SVG placeholders.
 */
export default defineConfig({
  testDir: './e2e/visual',
  snapshotDir: './e2e/visual/__baselines__',
  snapshotPathTemplate: '{snapshotDir}/{arg}{ext}',
  updateSnapshots: 'none',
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