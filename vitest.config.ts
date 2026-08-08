import { defineConfig } from 'vitest/config';

export default defineConfig({
  /*
  Stores Vite/Vitest transform cache, so unchanged TypeScript files and imports do not need to be reprocessed on every test run.
  */
  cacheDir: '.vite-cache',

  test: {
    globals: true,
    environment: 'jsdom',
    include: ['src/**/*.test.ts', 'src/**/*.test.tsx'],
    coverage: {
      provider: 'v8',
      include: ['src/**/*.ts', 'src/**/*.tsx'],
      exclude: ['src/front-end/routeTree.gen.ts'],
      thresholds: {
        lines: 80,
        functions: 80,
        branches: 75,
        statements: 80,
      },
    },
  },
});
