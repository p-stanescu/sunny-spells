import { defineConfig, devices } from '@playwright/test';

const APPLICATION_URL = 'http://127.0.0.1:4173';

export default defineConfig({
  testDir: './src/front-end/features',
  testMatch: '**/e2e-tests/**/*.spec.ts',
  // Keep snapshot suites on disk, but run only the active feature tests.
  testIgnore: '**/snapshotTesting/**',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  // Missing baselines must fail ordinary runs; updates are an explicit action.
  updateSnapshots: 'none',
  // Use text output only; do not generate an HTML playwright-report directory.
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: APPLICATION_URL,
    // Block service workers so requests consistently reach the test mocks.
    serviceWorkers: 'block',
  },
  expect: {
    toHaveScreenshot: {
      maxDiffPixelRatio: 0.01,
    },
  },
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        viewport: {
          width: 1280,
          height: 900,
        },
      },
    },
  ],
  webServer: {
    command: process.env.TEST_PRODUCTION_BUILD
      ? 'pnpm exec vite preview --host 127.0.0.1 --port 4173'
      : 'TEST_MAP=1 pnpm dev:app --host 127.0.0.1 --port 4173',
    url: APPLICATION_URL,
    reuseExistingServer: !process.env.CI && !process.env.TEST_PRODUCTION_BUILD,
    timeout: 120_000,
  },
});
