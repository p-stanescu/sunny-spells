import {
  tanstackRouter,
  type Config as RouterConfig,
} from '@tanstack/router-plugin/vite';
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin';
import react from '@vitejs/plugin-react';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import { VitePWA, type VitePWAOptions } from 'vite-plugin-pwa';

import {
  apiBaseUrl,
  apiOrigin,
  deployment,
  r2Origin,
} from './deployment.config.ts';

// Wrangler and Pages headers cannot import env files; generate them on every build.
const deploymentFiles = (frontendApiOrigin: string): Plugin => ({
  name: 'deployment-files',
  apply: 'build',
  generateBundle() {
    const headers = readFileSync(
      new URL('./util-scripts/build/_headers.template', import.meta.url),
      'utf8',
    )
      .replaceAll('{{API_ORIGIN}}', frontendApiOrigin)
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
});

const routerOptions = {
  autoCodeSplitting: true,
  codeSplittingOptions: {
    splitBehavior: ({ routeId }) => {
      return routeId === '/map' ? [['component']] : [];
    },
  },
  routesDirectory: './src/front-end/routes',
  generatedRouteTree: './src/front-end/routeTree.gen.ts',
} satisfies Partial<RouterConfig>;

const pwaOptions = {
  registerType: 'autoUpdate',
  // Keep the small sprite image/metadata pairs available offline and in sync.
  includeAssets: ['map/temperature-markers/*.{png,json}'],
  workbox: {
    // Download map assets when the map opens, then cache them for reuse.
    globIgnores: [
      '**/map-*.js',
      '**/maplibre-gl-worker-*.js',
      '**/map-*.css',
      '**/nationalParkBoundaries-*.json',
    ],
    runtimeCaching: [
      {
        // Hashed application images are immutable; download them as viewed.
        urlPattern: ({ url, sameOrigin }) =>
          sameOrigin && /^\/assets\/.*\.(?:webp|svg|png)$/.test(url.pathname),
        handler: 'CacheFirst',
        options: {
          cacheName: 'app-images',
          expiration: { maxEntries: 32 },
        },
      },
      {
        // Prefer a fresh signed URL, with a short offline fallback.
        urlPattern: ({ url, sameOrigin }) =>
          (sameOrigin || url.hostname.endsWith('.workers.dev')) &&
          url.pathname.endsWith('/r2-signed-url') &&
          url.searchParams.get('asset') === 'weather-data-cache',
        handler: 'NetworkFirst',
        options: {
          cacheName: 'weather-url',
          networkTimeoutSeconds: 3,
          cacheableResponse: { statuses: [200] },
          expiration: { maxEntries: 1, maxAgeSeconds: 15 * 60 },
        },
      },
      {
        // Keep the latest snapshot when offline, even if its signature changes.
        urlPattern: ({ url }) =>
          url.hostname.endsWith('.r2.cloudflarestorage.com') &&
          url.pathname.endsWith('/geo-location-weather-data.json'),
        handler: 'NetworkFirst',
        options: {
          cacheName: 'weather-data',
          networkTimeoutSeconds: 3,
          cacheableResponse: { statuses: [200] },
          plugins: [
            {
              // Signed query parameters change; the weather object stays the same.
              cacheKeyWillBeUsed: async ({ request }) => {
                const url = new URL(request.url);
                url.search = '';
                return url.href;
              },
            },
          ],
          expiration: { maxEntries: 1, maxAgeSeconds: 15 * 60 },
        },
      },
      {
        urlPattern: ({ url, sameOrigin }) =>
          sameOrigin === true &&
          /\/assets\/(?:map|maplibre-gl-worker|nationalParkBoundaries)-[^/]+\.(?:js|css|json)$/.test(
            url.pathname,
          ),
        handler: 'CacheFirst',
        options: {
          cacheName: 'map-assets',
          expiration: { maxEntries: 6 },
        },
      },
    ],
  },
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

export default defineConfig(({ mode, command, isPreview }) => {
  const env = loadEnv(mode, process.cwd(), ['LOCAL_', 'VITE_']);
  const testMap =
    command === 'serve' && !isPreview && process.env.TEST_MAP === '1';
  const frontendApiBaseUrl =
    env.VITE_API_BASE_URL ??
    (command === 'build' ? apiBaseUrl : deployment.API_BASE_PATH);
  const frontendApiUrl = new URL(frontendApiBaseUrl, apiOrigin);
  if (!['https:', 'http:'].includes(frontendApiUrl.protocol)) {
    throw new Error(
      'VITE_API_BASE_URL must be an HTTP(S) URL or a relative path',
    );
  }

  return {
    // Tests can override the URL; normal builds and local development share the route.
    define: {
      'import.meta.env.VITE_API_BASE_URL': JSON.stringify(frontendApiBaseUrl),
    },
    plugins: [
      deploymentFiles(frontendApiUrl.origin),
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

    // Production previews must not forward requests to the local development API.
    preview: { proxy: {} },

    server: {
      proxy: {
        [deployment.API_BASE_PATH]: {
          target: env.LOCAL_API_SERVER_URL,
          changeOrigin: true,
          rewrite: (path) =>
            `/dev${path.slice(deployment.API_BASE_PATH.length)}`,
        },
      },
    },
  };
});
