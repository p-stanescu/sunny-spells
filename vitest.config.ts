import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [vanillaExtractPlugin()],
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
      exclude: [
        'src/**/*.css.ts',
        'src/**/tests/**',
        'src/back-end/api-server/localDevServer/index.ts',
        'src/back-end/api-server/localDevServer/localServer.ts',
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
