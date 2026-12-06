import { defineConfig, devices } from '@playwright/test';

// The Pages script checks hosting headers and routing through local Wrangler.
const testCloudflarePages = process.env.TEST_CLOUDFLARE_PAGES === '1';
const APPLICATION_URL = testCloudflarePages
  ? 'http://127.0.0.1:4175'
  : 'http://127.0.0.1:4173';

export default defineConfig({
  testDir: './src/front-end',
  testMatch: testCloudflarePages
    ? [
        '**/tests/e2e-tests/deep-links.spec.ts',
        '**/tests/e2e-tests/security-headers.spec.ts',
      ]
    : '**/e2e-tests/**/*.spec.ts',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  // Missing baselines must fail ordinary runs; updates are an explicit action.
  updateSnapshots: 'none',
  // Use text output only; do not generate an HTML playwright-report directory.
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: APPLICATION_URL,
    /*
    Block service workers so PWA caching and request interception do not
    bypass mocked responses. Tests that exercise service workers enable them explicitly.
    */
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
  webServer: testCloudflarePages
    ? {
        command:
          'pnpm exec wrangler pages dev dist --ip 127.0.0.1 --port 4175 --inspector-port 0',
        url: APPLICATION_URL,
        env: {
          WRANGLER_SEND_METRICS: 'false',
          WRANGLER_LOG_PATH: '.vite-cache/pages-tests.log',
        },
      }
    : {
        command: process.env.TEST_PRODUCTION_BUILD
          ? 'pnpm exec vite preview --host 127.0.0.1 --port 4173'
          : 'pnpm dev:app --config vite.e2e.config.ts --host 127.0.0.1 --port 4173',
        url: APPLICATION_URL,
        reuseExistingServer:
          !process.env.CI && !process.env.TEST_PRODUCTION_BUILD,
        timeout: 120_000,
      },
});
