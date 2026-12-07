import { build } from 'esbuild';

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
  logLevel: 'info',
});
