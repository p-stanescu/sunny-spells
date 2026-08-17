import { tanstackRouter } from '@tanstack/router-plugin/vite';
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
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
          target: env.LOCAL_API_SERVER_URL,
          changeOrigin: true,
        },
        '/sunny-spells': {
          target: env.LOCAL_API_SERVER_URL,
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/sunny-spells/, '/dev'),
        },
      },
    },
  };
});
