import { defineConfig, devices } from '@playwright/test';
import { loadEnv } from 'vite';

const env = loadEnv('development', process.cwd(), '');
const APPLICATION_URL = `http://localhost:${env.FRONTEND_PORT}`;

const phonesAndTablets = [
  'Pixel 9',
  'Pixel 9 Pro XL',
  'iPhone SE (3rd gen)',
  'iPhone 16 Pro Max',
  'Nexus 7',
  'Nexus 10',
  'iPad Mini',
  'iPad Pro 11',
];

const layoutDevices = [
  ...phonesAndTablets.flatMap((name) => [name, `${name} landscape`]),
  'Desktop Chrome',
];

export default defineConfig({
  testDir: './src/front-end/features',
  fullyParallel: true,
  reporter: 'list',
  use: {
    baseURL: APPLICATION_URL,
    // Block service workers so requests consistently reach the test mocks.
    serviceWorkers: 'block',
  },
  projects: [
    {
      name: 'Pixel 7',
      testMatch: '**/e2e-tests/behavioural/**/*.spec.ts',
      use: devices['Pixel 7'],
    },
    ...layoutDevices.map((name) => ({
      name: `layout - ${name}`,
      testMatch: '**/e2e-tests/layout/**/*.spec.ts',
      use: devices[name],
    })),
  ],
  webServer: {
    command: 'pnpm dev:app --bypass-lock',
    // Override Playwright's '1' so Vite enables the map test wrapper.
    env: { PLAYWRIGHT_TEST: 'true' },
    url: APPLICATION_URL,
    timeout: 120_000,
  },
});
