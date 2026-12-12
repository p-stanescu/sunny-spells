import { tanstackRouter } from '@tanstack/router-plugin/vite';
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { defineConfig, loadEnv } from 'vite';
import { VitePWA, type VitePWAOptions } from 'vite-plugin-pwa';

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

const localSecureHeaders = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'X-Frame-Options': 'DENY',
  'Permissions-Policy': 'geolocation=(self), camera=(), microphone=()',
  // Allow Vite's injected scripts, styles and live reload.
  'Content-Security-Policy':
    "default-src 'self'; base-uri 'none'; object-src 'none'; frame-ancestors 'none'; frame-src 'none'; form-action 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; style-src-attr 'unsafe-inline'; img-src 'self' data: blob: https://tiles.openfreemap.org; connect-src 'self' https://tiles.openfreemap.org ws://localhost:*; worker-src 'self'",
};

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const isBrowserTest = process.env.PLAYWRIGHT_TEST === 'true';

  // Vite only uses this proxy when serving locally, not when building.
  const localProxyServer = {
    [env.API_BASE_PATH]: {
      target: `http://localhost:${env.BACKEND_PORT}`,
      changeOrigin: true,
    },
  };

  return {
    // Keep Vanilla Extract's internal Vite server in the same mode as the build.
    mode,
    plugins: [
      tanstackRouter(routerOptions),
      react(),
      vanillaExtractPlugin(),
      VitePWA(pwaOptions),
    ],

    // Expose the real map to browser tests only when their dev server requests it.
    resolve: {
      alias: isBrowserTest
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
      host: isBrowserTest ? 'localhost' : env.FRONTEND_HOST,
      port: Number(env.FRONTEND_PORT),
      strictPort: true,
      // Keep infrastructure files and local caches outside the dev server.
      fs: { allow: ['index.html', 'src/front-end', 'node_modules'] },
      headers: localSecureHeaders,
      proxy: localProxyServer,
    },
  };
});
