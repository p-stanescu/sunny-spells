import { Hono } from 'hono';
import fileSystem from 'node:fs/promises';

import { getTemperaturesForCoordinates } from '../../adapters/openMeteo/temperature/getTemperaturesForCoordinates.ts';
import { createWeatherDataCache } from '../../application/weather-data-cache/createWeatherDataCache.ts';
import type { GeoLocationWeatherData } from '../../application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { putJsonToLocalFile } from './localDevCacheStorage/putJsonToLocalFile.ts';

export const localDevRouter = new Hono();

function isFileNotFoundError(error: unknown): error is NodeJS.ErrnoException {
  const fileSystemError = error as NodeJS.ErrnoException;

  const isFileNotFound = fileSystemError.code === 'ENOENT';

  return isFileNotFound;
}

async function checkFileExists(filePath: string): Promise<boolean> {
  try {
    await fileSystem.access(filePath);

    return true;
  } catch (error: unknown) {
    if (isFileNotFoundError(error)) {
      return false;
    }

    throw error;
  }
}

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

localDevRouter.get('/signed-asset-url', (context) => {
  context.header('Cache-Control', 'no-store');

  return context.json({ url: '/sunny-spells/weather-cache' });
});
