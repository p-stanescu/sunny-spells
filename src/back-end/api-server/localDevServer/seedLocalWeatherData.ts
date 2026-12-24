import { existsSync, readFileSync } from 'node:fs';
import { URL } from 'node:url';
import { getPlatformProxy } from 'wrangler';

import { getTemperaturesForCoordinates } from '../../adapters/openMeteo/temperature/getTemperaturesForCoordinates.ts';
import { putJsonToR2 } from '../../adapters/object-storage/r2/putJsonToR2.ts';
import { createWeatherDataCache } from '../../application/weather-data-cache/createWeatherDataCache.ts';
import type { WeatherDataCacheJobEnvironment } from '../../workers/types/weatherDataCacheJobTypes.ts';

const { env, dispose } = await getPlatformProxy<WeatherDataCacheJobEnvironment>(
  {
    configPath: 'wrangler.local.jsonc',
    envFiles: ['.env.development'],
    remoteBindings: false,
  },
);

try {
  const { WEATHER_DATA_BUCKET: bucket, WEATHER_DATA_CACHE_OBJECT_KEY: key } =
    env;

  if (!key) {
    throw new Error('Set WEATHER_DATA_CACHE_OBJECT_KEY in .env.development');
  }

  if (!(await bucket.head(key))) {
    const previousCache = new URL(
      './localWeatherDataCache/weatherDataCache.json',
      import.meta.url,
    );

    if (existsSync(previousCache)) {
      await bucket.put(key, readFileSync(previousCache, 'utf8'), {
        httpMetadata: { contentType: 'application/json' },
      });
    } else {
      const result = await createWeatherDataCache({
        getTemperaturesForCoordinates,
        putToStorage: (data) => putJsonToR2({ bucket, key }, data),
      });
      if (result.ok === false) throw result.error;
    }
  }
} finally {
  await dispose();
}
