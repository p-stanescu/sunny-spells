import { defineConfig, devices } from '@playwright/test';
import { loadEnv } from 'vite';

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
  // Print results, then discard artifacts and last-run metadata.
  reporter: [['list'], ['./scripts/testing/playwrightCleanupReporter.ts']],
  preserveOutput: 'never',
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
      name: 'Pixel 7',
      use: {
        ...devices['Pixel 7'],
      },
    },
  ],
  webServer: {
    command: 'pnpm dev:app',
    // Override Playwright's '1' so Vite enables the map test wrapper.
    env: { PLAYWRIGHT_TEST: 'true' },
    url: APPLICATION_URL,
    timeout: 120_000,
  },
});
