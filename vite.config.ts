import { tanstackRouter } from '@tanstack/router-plugin/vite';
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [
      tanstackRouter({
        target: 'react',
        autoCodeSplitting: true,
        codeSplittingOptions: {
          splitBehavior: ({ routeId }) => {
            if (routeId === '/map') {
              return [['component']];
            }

            return [];
          },
        },
        routesDirectory: './src/front-end/routes',
        generatedRouteTree: './src/front-end/routeTree.gen.ts',
      }),
      react(),
      vanillaExtractPlugin(),
      VitePWA({
        registerType: 'autoUpdate',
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
          start_url: '/',
          scope: '/',
          display: 'standalone',
          theme_color: '#F6F8EF',
          background_color: '#F6F8EF',
          icons: [
            {
              src: '/icons/pwa-192x192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/icons/pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any',
            },
          ],
        },
      }),
    ],

    server: {
      proxy: {
        '/sunny-spells': {
          target: env.LOCAL_API_SERVER_URL,
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/sunny-spells/, '/dev'),
        },
      },
    },
  };
});
