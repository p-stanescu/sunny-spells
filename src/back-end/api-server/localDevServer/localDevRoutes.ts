import { Hono } from 'hono';
import fileSystem from 'node:fs/promises';

import { putJsonToLocalFile } from '../../adapters/object-storage/local-file/putJsonToLocalFile.ts';
import { getTemperaturesForCoordinates } from '../../adapters/openMeteo/temperature/getTemperaturesForCoordinates.ts';
import { createWeatherDataCache } from '../../application/weather-data-cache/createWeatherDataCache.ts';
import type { GeoLocationWeatherData } from '../../application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { apiBasePath } from '../apiRouteConfiguration.ts';
import { checkFileExists } from './utils/checkFileExists.ts';

export const localDevRouter = new Hono();

localDevRouter.get('/weather-cache', async (context) => {
  context.header('Cache-Control', 'no-store');

  const cacheHit = await checkFileExists(
    'src/back-end/api-server/localDevServer/localWeatherDataCache/weatherDataCache.json',
  );

  if (cacheHit) {
    const fileContents = await fileSystem.readFile(
      'src/back-end/api-server/localDevServer/localWeatherDataCache/weatherDataCache.json',
      'utf-8',
    );

    const cachedWeatherData = JSON.parse(
      fileContents,
    ) as GeoLocationWeatherData;

    return context.json(cachedWeatherData);
  }

  const result = await createWeatherDataCache({
    getTemperaturesForCoordinates,
    putToStorage: putJsonToLocalFile,
  });

  if (result.ok === false) {
    return context.json(
      {
        ok: false,
        error: 'Local weather data cache could not be created',
      },
      500,
    );
  }

  return context.json(result.value);
});

localDevRouter.get('/r2-signed-url', (context) => {
  context.header('Cache-Control', 'no-store');

  return context.json({
    url: `${apiBasePath}/weather-cache`,
    expiresAt: new Date(Date.now() + 6 * 60 * 60 * 1_000).toISOString(),
  });
});
