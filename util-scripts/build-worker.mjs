import { build } from 'esbuild';
import { fileURLToPath } from 'node:url';

const workers = {
  api: {
    entry: 'src/back-end/workers/apiWorker.ts',
    output: 'dist-workers/api-worker.mjs',
  },
  'weather-cache': {
    entry: 'src/back-end/workers/weatherDataCacheWorker.ts',
    output: 'dist-workers/weather-data-cache-worker.mjs',
  },
};

const workerName = process.argv[2];

if (!Object.hasOwn(workers, workerName)) {
  throw new Error('Choose a Worker to build: api or weather-cache.');
}

const worker = workers[workerName];

await build({
  absWorkingDir: fileURLToPath(new URL('../', import.meta.url)),
  entryPoints: [worker.entry],
  outfile: worker.output,
  bundle: true,
  platform: 'browser',
  format: 'esm',
  logLevel: 'info',
});
