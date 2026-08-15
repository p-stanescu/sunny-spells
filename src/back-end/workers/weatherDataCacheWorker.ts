import { logger } from '../../logger-utils/createLogger.ts';
import { createWeatherDataCache } from '../application/weather-data-cache/createWeatherDataCache.ts';
import type { PutJsonToStorage } from '../application/weather-data-cache/types/createWeatherDataCacheTypes.ts';
import { putJsonToR2 } from '../object-storage/r2/putJsonToR2.ts';
import type { WeatherDataCacheJobEnvironment } from './types/weatherDataCacheJobTypes.ts';

const WEATHER_DATA_CACHE_OBJECT_KEY = 'geo-location-weather-data.json';

/**
 *
 * Cloudflare scheduled Worker handler.
 *
 * Cloudflare calls this function automatically when the cron trigger
 * configured for the Worker runs. The configuration is found in the Cloudflare
 * toml file.
 *
 * The `controller`, `env` and `ctx` arguments are passed in by the
 * Cloudflare Workers runtime:
 *
 * - `controller` contains information about the scheduled event, such as
 *   the cron expression and scheduled time.
 * - `env` contains the Worker bindings and environment variables configured
 *   in `wrangler.toml`, including the R2 bucket binding.
 * - `ctx` is the Worker execution context.
 *
 */
export async function weatherDataCacheWorker(
  _controller: ScheduledController,
  env: WeatherDataCacheJobEnvironment,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _ctx: ExecutionContext,
): Promise<void> {
  const putToStorage: PutJsonToStorage = ({ objectData }) =>
    putJsonToR2({
      bucket: env.WEATHER_DATA_BUCKET,
      key: WEATHER_DATA_CACHE_OBJECT_KEY,
      objectData,
    });

  const weatherDataCacheResult = await createWeatherDataCache({
    putToStorage,
  });

  if (weatherDataCacheResult.ok === false) {
    logger.error('Weather data cache job failed', {
      error: weatherDataCacheResult.error,
    });

    throw weatherDataCacheResult.error;
  }

  logger.info('Weather data cache job completed successfully');
}

/**
 *
 * Default Cloudflare Worker export.
 *
 * Wrangler loads the file listed in `wrangler.toml` as `main`, then
 * Cloudflare reads the module's default export.
 *
 * The exported object must expose a `scheduled` property so Cloudflare
 * knows which handler to call when the configured cron trigger runs.
 *
 */
export default {
  scheduled: weatherDataCacheWorker,
} satisfies ExportedHandler<WeatherDataCacheJobEnvironment>;
