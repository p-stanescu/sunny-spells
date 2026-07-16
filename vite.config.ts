import { tanstackRouter } from '@tanstack/router-plugin/vite';
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    tanstackRouter({
      target: 'react',
      routesDirectory: './src/front-end/routes',
      generatedRouteTree: './src/front-end/routeTree.gen.ts',
    }),
    react(),
    vanillaExtractPlugin(),
  ],

  server: {
    proxy: {
      '/dev': {
        target: 'http://localhost:8787',
        changeOrigin: true,
      },
    },
  },
});
