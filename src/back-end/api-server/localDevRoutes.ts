import { Hono } from 'hono';

import { createWeatherDataCache } from '../application/weather-data-cache/createWeatherDataCache.ts';
import { putJsonToLocalFile } from '../object-storage/localDevCacheStorage/putJsonToLocalFile.ts';

export const localDevRouter = new Hono();

localDevRouter.get('/weather-cache', async (c) => {
  c.header('Cache-Control', 'no-store');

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
