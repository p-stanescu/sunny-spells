import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin';
import { loadEnv } from 'vite';
import { defineConfig } from 'vitest/config';

const env = loadEnv('development', process.cwd(), '');

export default defineConfig({
  plugins: [vanillaExtractPlugin()],
  /*
  Stores Vite/Vitest transform cache, so unchanged TypeScript files and imports do not need to be reprocessed on every test run.
  */
  cacheDir: '.vite-cache',

  test: {
    env: {
      API_BASE_PATH: env.API_BASE_PATH,
      VITE_API_BASE_URL: env.VITE_API_BASE_URL,
    },
    globals: true,
    environment: 'jsdom',
    include: ['src/**/*.test.ts', 'src/**/*.test.tsx'],
    coverage: {
      provider: 'v8',
      include: ['src/**/*.ts', 'src/**/*.tsx'],
      exclude: [
        'src/**/*.css.ts',
        // Measure application code, excluding tests and their fixtures/helpers.
        'src/**/tests/**',
        'src/**/e2e-tests/**',
        'src/front-end/main.tsx',
        'src/front-end/router.tsx',
        'src/front-end/routeTree.gen.ts',
      ],
      thresholds: {
        lines: 80,
        functions: 80,
        branches: 75,
        statements: 80,
      },
    },
  },
});
