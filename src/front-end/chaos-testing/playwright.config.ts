import { resolve } from 'node:path';
import { defineConfig } from '@playwright/test';
import { loadEnv } from 'vite';

const projectRoot = process.cwd();

const env = loadEnv('development', projectRoot, '');

const baseURL = `http://localhost:${env.FRONTEND_PORT}`;

export default defineConfig({
  timeout: 60_000,
  outputDir: resolve('test-results/chaos'),
  use: {
    baseURL,
    geolocation: { latitude: 53.35, longitude: -1.83 },
    permissions: ['geolocation'],
  },
  webServer: [
    {
      command: 'pnpm dev:api',
      cwd: projectRoot,
      url: `http://127.0.0.1:${env.BACKEND_PORT}${env.API_BASE_PATH}/r2-signed-url?asset=weather-data-cache`,
      reuseExistingServer: true,
    },
    {
      command: 'pnpm dev:app --host localhost',
      cwd: projectRoot,
      url: baseURL,
      reuseExistingServer: true,
    },
  ],
});
