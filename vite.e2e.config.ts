import { fileURLToPath } from 'node:url';
import { defineConfig, mergeConfig } from 'vite';
import applicationConfiguration from './vite.config.ts';

const createMapForTestsPath = fileURLToPath(
  new URL(
    './src/front-end/features/map/e2e-tests/test-helpers/createMapForTests.ts',
    import.meta.url,
  ),
);

export default defineConfig((environment) => {
  const configuration = applicationConfiguration(environment);

  // Register the real map for browser tests without changing application code.
  return mergeConfig(configuration, {
    resolve: {
      alias: { './create-map/createMap.ts': createMapForTestsPath },
    },
  });
});
