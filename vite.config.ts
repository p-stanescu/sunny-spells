import { tanstackRouter } from '@tanstack/router-plugin/vite';
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { defineConfig, loadEnv } from 'vite';
import { VitePWA, type VitePWAOptions } from 'vite-plugin-pwa';

import { deploymentFiles } from './util-scripts/build/deploymentFiles.ts';
import { createSecurityHeaders } from './util-scripts/security-headers/createSecurityHeaders.ts';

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
  // Development loads .env.development; builds use the environment supplied by build.sh.
  const envDir = mode === 'development' ? process.cwd() : false;
  const env = loadEnv(mode, envDir, '');
  const testMap = command === 'serve' && process.env.PLAYWRIGHT_TEST === 'true';

  return {
    // Keep Vanilla Extract's internal Vite server in the same mode as the build.
    mode,
    envDir,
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
      headers: createSecurityHeaders('development'),
      // Vite only uses this proxy when serving locally, not when building.
      proxy: {
        [env.VITE_API_BASE_URL]: {
          target: env.LOCAL_API_SERVER_URL,
          changeOrigin: true,
          rewrite: (path) => path.replace(env.VITE_API_BASE_URL, '/dev'),
        },
      },
    },
  };
});
