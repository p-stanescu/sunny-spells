import { logger } from '../../logger-utils/createLogger.ts';
import { putJsonToR2 } from '../adapters/object-storage/r2/putJsonToR2.ts';
import type { R2ObjectLocation } from '../adapters/object-storage/r2/types/r2StorageTypes.ts';
import { WEATHER_DATA_CACHE_OBJECT_KEY } from '../adapters/object-storage/r2/weatherDataCacheObjectKey.ts';
import { getTemperaturesForCoordinates } from '../adapters/openMeteo/temperature/getTemperaturesForCoordinates.ts';
import { createWeatherDataCache } from '../application/weather-data-cache/createWeatherDataCache.ts';
import type { PutJsonToStorage } from '../application/weather-data-cache/types/createWeatherDataCacheTypes.ts';
import type { WeatherDataCacheJobEnvironment } from './types/weatherDataCacheJobTypes.ts';

/**
 *
 * Cloudflare scheduled Worker handler.
 *
 * Cloudflare calls this function automatically when the cron trigger
 * configured in Terraform runs each day at 07:00 UTC.
 *
 * The `controller`, `env` and `ctx` arguments are passed in by the
 * Cloudflare Workers runtime:
 *
 * - `controller` contains information about the scheduled event, such as
 *   the cron expression and scheduled time.
 * - `env` contains the Worker bindings and environment variables configured
 *   in Terraform, including the R2 bucket binding.
 * - `ctx` is the Worker execution context.
 *
 */
export async function weatherDataCacheWorker(
  _controller: ScheduledController,
  env: WeatherDataCacheJobEnvironment,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _ctx: ExecutionContext,
): Promise<void> {
  try {
    if (
      env.WEATHER_DATA_BUCKET === undefined ||
      env.WEATHER_DATA_BUCKET === null
    ) {
      throw new Error('WEATHER_DATA_BUCKET binding is required.');
    }

    const r2ObjectLocation: R2ObjectLocation = {
      bucket: env.WEATHER_DATA_BUCKET,
      key: WEATHER_DATA_CACHE_OBJECT_KEY,
    };

    /*
    Bind the R2-specific location here so the application storage contract
    only needs the weather data and remains independent of Cloudflare R2.
    */
    const putToStorage: PutJsonToStorage = (objectData) =>
      putJsonToR2(r2ObjectLocation, objectData);

    const weatherDataCacheResult = await createWeatherDataCache({
      getTemperaturesForCoordinates,
      putToStorage,
    });

    if (weatherDataCacheResult.ok === false) {
      throw weatherDataCacheResult.error;
    }

    logger.info('Weather data cache job completed successfully');
  } catch (error: unknown) {
    logger.error('Weather data cache job failed', { error });

    throw error;
  }
}

/**
 *
 * Default Cloudflare Worker export.
 *
 * Terraform uploads the bundle and Cloudflare reads its default export.
 *
 * The exported object must expose a `scheduled` property so Cloudflare
 * knows which handler to call when the configured cron trigger runs.
 *
 */
export default {
  scheduled: weatherDataCacheWorker,
} satisfies ExportedHandler<WeatherDataCacheJobEnvironment>;
