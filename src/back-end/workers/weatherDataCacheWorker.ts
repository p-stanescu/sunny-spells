import { logger } from '../../logger-utils/createLogger.ts';
import { createWeatherDataCache } from '../application/weather-data-cache/createWeatherDataCache.ts';
import type { PutJsonToStorage } from '../application/weather-data-cache/types/createWeatherDataCacheTypes.ts';
import { putJsonToR2 } from '../object-storage/r2/putJsonToR2.ts';
import { WEATHER_DATA_CACHE_OBJECT_KEY } from '../object-storage/weatherDataCacheObjectKey.ts';
import { getTemperaturesForCoordinates } from '../openMeteo/temperature/getTemperaturesForCoordinates.ts';
import { isWeatherCacheRunTime } from './isWeatherCacheRunTime.ts';
import type { WeatherDataCacheJobEnvironment } from './types/weatherDataCacheJobTypes.ts';

/**
 *
 * Cloudflare scheduled Worker handler.
 *
 * Cloudflare calls this function automatically when the cron trigger
 * configured in Terraform runs. Only the configured UK local hour does work.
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
  controller: ScheduledController,
  env: WeatherDataCacheJobEnvironment,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _ctx: ExecutionContext,
): Promise<void> {
  if (
    !isWeatherCacheRunTime(
      controller.scheduledTime,
      env.WEATHER_CACHE_LOCAL_HOUR,
    )
  ) {
    logger.info('Weather data cache job skipped outside its UK schedule');

    return;
  }

  if (
    !env.WEATHER_DATA_BUCKET ||
    typeof env.WEATHER_DATA_BUCKET.put !== 'function'
  ) {
    throw new Error('WEATHER_DATA_BUCKET binding is required.');
  }

  const putToStorage: PutJsonToStorage = ({ objectData }) =>
    putJsonToR2({
      bucket: env.WEATHER_DATA_BUCKET,
      key: WEATHER_DATA_CACHE_OBJECT_KEY,
      objectData,
    });

  const weatherDataCacheResult = await createWeatherDataCache({
    getTemperaturesForCoordinates,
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
 * Terraform uploads the bundle and Cloudflare reads its default export.
 *
 * The exported object must expose a `scheduled` property so Cloudflare
 * knows which handler to call when the configured cron trigger runs.
 *
 */
export default {
  scheduled: weatherDataCacheWorker,
} satisfies ExportedHandler<WeatherDataCacheJobEnvironment>;
