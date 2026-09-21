import { Hono } from 'hono';
import { access, readFile } from 'node:fs/promises';

import { getTemperaturesForCoordinates } from '../../adapters/openMeteo/temperature/getTemperaturesForCoordinates.ts';
import { createWeatherDataCache } from '../../application/weather-data-cache/createWeatherDataCache.ts';
import type { GeoLocationWeatherData } from '../../application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { putJsonToLocalFile } from './localDevCacheStorage/putJsonToLocalFile.ts';

export const localDevRouter = new Hono();

const LOCAL_WEATHER_DATA_CACHE_FILE_PATH =
  'src/back-end/api-server/localDevServer/localWeatherDataCache/weatherDataCache.json';

const LOCAL_WEATHER_DATA_CACHE_URL = '/sunny-spells/weather-cache';

function isFileNotFoundError(error: unknown): error is NodeJS.ErrnoException {
  return (
    error instanceof Error && (error as NodeJS.ErrnoException).code === 'ENOENT'
  );
}

async function fileExists(filePath: string): Promise<boolean> {
  try {
    await access(filePath);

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

  const cacheHit = await fileExists(LOCAL_WEATHER_DATA_CACHE_FILE_PATH);

  if (cacheHit) {
    const fileContents = await readFile(
      LOCAL_WEATHER_DATA_CACHE_FILE_PATH,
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

  return context.json({ url: LOCAL_WEATHER_DATA_CACHE_URL });
});
