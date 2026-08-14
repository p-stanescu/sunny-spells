import { access, readFile } from 'node:fs/promises';

import { Hono } from 'hono';

import { createWeatherDataCache } from '../../application/weather-data-cache/createWeatherDataCache.ts';
import type { GeoLocationWeatherData } from '../../application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { putJsonToLocalFile } from './localDevCacheStorage/putJsonToLocalFile.ts';

export const localDevRouter = new Hono();

const LOCAL_WEATHER_DATA_CACHE_FILE_PATH =
  'src/back-end/api-server/localDevServer/localWeatherDataCache/weatherDataCache.json';

async function fileExists(filePath: string): Promise<boolean> {
  try {
    await access(filePath);

    return true;
  } catch {
    return false;
  }
}

function localWeatherDataCacheHasNationalParkBoundaries(
  weatherDataCache: GeoLocationWeatherData,
): boolean {
  return weatherDataCache.nationalParks.northYorkMoors?.boundary !== undefined;
}

localDevRouter.get('/weather-cache', async (c) => {
  c.header('Cache-Control', 'no-store');

  const cacheHit = await fileExists(LOCAL_WEATHER_DATA_CACHE_FILE_PATH);

  if (cacheHit) {
    const fileContents = await readFile(
      LOCAL_WEATHER_DATA_CACHE_FILE_PATH,
      'utf-8',
    );

    const cachedWeatherData = JSON.parse(
      fileContents,
    ) as GeoLocationWeatherData;

    if (localWeatherDataCacheHasNationalParkBoundaries(cachedWeatherData)) {
      return c.json({
        cacheHit: true,
        data: cachedWeatherData,
      });
    }
  }

  const result = await createWeatherDataCache({
    putToStorage: putJsonToLocalFile,
    bucket: null,
    key: 'weatherDataCache.json',
  });

  if (result.ok === false) {
    return c.json(
      {
        ok: false,
        error: 'Local weather data cache could not be created',
      },
      500,
    );
  }

  return c.json({
    cacheHit: false,
    data: result.value,
  });
});
