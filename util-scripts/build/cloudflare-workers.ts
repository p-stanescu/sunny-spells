import { build } from 'esbuild';

import { apiBasePath } from './deployment.config.ts';

await build({
  entryPoints: {
    'api-worker': 'src/back-end/workers/apiWorker.ts',
    'weather-data-cache-worker':
      'src/back-end/workers/weatherDataCacheWorker.ts',
  },
  bundle: true,
  platform: 'browser',
  format: 'esm',
  outdir: 'dist-workers',
  outExtension: { '.js': '.mjs' },
  // Embed only the API path; Workers never read the environment file or its credentials.
  define: {
    'process.env.API_BASE_PATH': JSON.stringify(apiBasePath),
  },
  logLevel: 'info',
});
