import { defineConfig, devices } from '@playwright/test';
import { loadEnv } from 'vite';

process.env.PLAYWRIGHT_TEST = 'true';

const env = loadEnv('development', process.cwd(), '');
const APPLICATION_URL = `http://localhost:${env.FRONTEND_PORT}`;

export default defineConfig({
  testDir: './src/front-end/features',
  testMatch: '**/e2e-tests/**/*.spec.ts',
  // Keep snapshot suites on disk, but run only the active feature tests.
  testIgnore: '**/snapshotTesting/**',
  fullyParallel: true,
  // Missing baselines must fail ordinary runs; updates are an explicit action.
  updateSnapshots: 'none',
  // Use text output only; do not generate an HTML playwright-report directory.
  reporter: 'list',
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
    command: 'pnpm dev:app',
    url: APPLICATION_URL,
    reuseExistingServer: true,
    timeout: 120_000,
  },
});
