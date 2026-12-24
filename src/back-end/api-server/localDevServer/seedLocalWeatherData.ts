import { getPlatformProxy } from 'wrangler';

import { logger } from '../../../shared-utils/logger/createLogger.ts';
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

  const cachedWeatherData = await bucket.head(key);

  if (cachedWeatherData === null) {
    const result = await createWeatherDataCache({
      getTemperaturesForCoordinates,
      putToStorage: (data) => putJsonToR2({ bucket, key }, data),
    });

    process.exitCode = result.ok ? 0 : 1;
  }
} catch (error: unknown) {
  logger.error('Failed to seed local weather data', { error });

  throw error;
} finally {
  await dispose();
}
