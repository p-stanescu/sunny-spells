import { tanstackRouter } from '@tanstack/router-plugin/vite';
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';
import { VitePWA, type VitePWAOptions } from 'vite-plugin-pwa';
import { createLocalProxies } from './scripts/vite/createLocalProxies.ts';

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

export default defineConfig(() => {
  const plugins = [
    tanstackRouter(routerOptions),
    react(),
    vanillaExtractPlugin(),
    VitePWA(pwaOptions),
  ];

  const env = loadEnv('development', process.cwd(), '');

  const localDevServer = {
    host: env.FRONTEND_HOST,
    port: Number(env.FRONTEND_PORT),
    strictPort: true,
    headers: localSecureHeaders,
    proxy: createLocalProxies(env.API_BASE_PATH, env.BACKEND_PORT),
  };

  return { plugins, server: localDevServer };
});
