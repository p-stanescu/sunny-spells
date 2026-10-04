import { build } from 'esbuild';
import { fileURLToPath } from 'node:url';

/*
Bundles one of the TypeScript Cloudflare Worker entry points into a single
JavaScript module. Terraform reads the generated module from dist-workers and
uploads it to Cloudflare as part of the infrastructure deployment.
*/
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
