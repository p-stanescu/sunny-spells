import { tanstackRouter } from '@tanstack/router-plugin/vite';
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin';
import react from '@vitejs/plugin-react';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import { VitePWA, type VitePWAOptions } from 'vite-plugin-pwa';

import {
  apiBasePath,
  apiOrigin,
  deployment,
  r2Origin,
} from './deployment.config.ts';

// Wrangler and Pages headers cannot import env files; generate them on every build.
const deploymentFiles: Plugin = {
  name: 'deployment-files',
  apply: 'build',
  generateBundle() {
    const headers = readFileSync(
      new URL('./util-scripts/build/_headers.template', import.meta.url),
      'utf8',
    )
      .replaceAll('{{API_ORIGIN}}', apiOrigin)
      .replaceAll('{{R2_ORIGIN}}', r2Origin);

    this.emitFile({ type: 'asset', fileName: '_headers', source: headers });
  },
  writeBundle() {
    const wrangler = {
      name: deployment.PAGES_PROJECT_NAME,
      pages_build_output_dir: './dist',
      compatibility_date: deployment.PAGES_COMPATIBILITY_DATE,
    };
    writeFileSync(
      new URL('./wrangler.json', import.meta.url),
      JSON.stringify(wrangler, null, 2) + '\n',
    );
  },
};

const routerOptions = {
  autoCodeSplitting: true,
  routesDirectory: './src/front-end/routes',
  generatedRouteTree: './src/front-end/routeTree.gen.ts',
};

const pwaOptions = {
  registerType: 'autoUpdate',
  manifest: {
    id: '/',
    name: 'Sunny Spells',
    short_name: 'Sunny Spells',
    description: 'Discover UK national parks and their weather.',
    theme_color: '#F6F8EF',
    background_color: '#F6F8EF',
    icons: [
      {
        src: '/icons/pwa-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icons/pwa-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  },
} satisfies Partial<VitePWAOptions>;

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), 'LOCAL_API_SERVER_URL');
  const testMap = command === 'serve' && process.env.PLAYWRIGHT_TEST === 'true';

  return {
    // Keep Vanilla Extract's internal Vite server in the same mode as the build.
    mode,
    plugins: [
      deploymentFiles,
      tanstackRouter(routerOptions),
      react(),
      vanillaExtractPlugin(),
      VitePWA(pwaOptions),
    ],

    // Expose the real map to browser tests only when their dev server requests it.
    resolve: {
      alias: testMap
        ? {
            './create-map/createMap.ts': fileURLToPath(
              new URL(
                './src/front-end/features/map/e2e-tests/test-helpers/createMapForTests.ts',
                import.meta.url,
              ),
            ),
          }
        : {},
    },

    server: {
      proxy:
        mode === 'development'
          ? {
              [apiBasePath]: {
                target: env.LOCAL_API_SERVER_URL,
                changeOrigin: true,
                rewrite: (path) => `/dev${path.slice(apiBasePath.length)}`,
              },
            }
          : {},
    },
  };
});
