import { defineConfig } from '@playwright/test';

import config from './playwright.config.ts';

const APPLICATION_URL = 'http://127.0.0.1:4175';

export default defineConfig({
  ...config,
  testMatch: [
    '**/tests/e2e-tests/deep-links.spec.ts',
    '**/tests/e2e-tests/security-headers.spec.ts',
  ],
  use: { ...config.use, baseURL: APPLICATION_URL },
  webServer: {
    command:
      'pnpm exec wrangler pages dev dist --ip 127.0.0.1 --port 4175 --inspector-port 0',
    url: APPLICATION_URL,
    reuseExistingServer: false,
    env: {
      WRANGLER_SEND_METRICS: 'false',
      WRANGLER_LOG_PATH: '.vite-cache/pages-tests.log',
    },
  },
});
