import { logger } from '../../../logger-utils/createLogger.ts';

import { failure, success, type Result } from '../../../result-utils/result.ts';
import type { CreateWeatherDataCacheArgs } from './types/createWeatherDataCacheTypes.ts';
import type { GeoLocationWeatherData } from './types/weatherDataCacheTypes.ts';

import { geoLocationData } from '../geo-location-data/geoLocationData.ts';
import { createWeatherData } from './createWeatherData.ts';
import { extractCoordinates } from './extractCoordinates.ts';

export async function createWeatherDataCache({
  getTemperaturesForCoordinates,
  putToStorage,
}: CreateWeatherDataCacheArgs): Promise<
  Result<GeoLocationWeatherData, unknown>
> {
  try {
    const coordinates = extractCoordinates(geoLocationData);

    const temperaturesResult = await getTemperaturesForCoordinates({
      coordinates,
    });

    if (temperaturesResult.ok === false) {
      return failure(temperaturesResult.error);
    }

    const { value: temperatures } = temperaturesResult;

    const generatedAt = new Date().toISOString();

    const weatherDataResult = createWeatherData({
      geoLocationData,
      temperatures,
      generatedAt,
    });

    if (weatherDataResult.ok === false) {
      return failure(weatherDataResult.error);
    }

    const { value: weatherData } = weatherDataResult;

    const putToStorageResult = await putToStorage({
      objectData: weatherData,
    });

    if (putToStorageResult.ok === false) {
      return failure(putToStorageResult.error);
    }

    logger.info('Successfully created and stored weather data cache', {
      generatedAt,
      coordinateCount: coordinates.length,
    });

    return success(weatherData);
  } catch (error: unknown) {
    // Expected operation failures are logged where they are identified, then
    // returned and propagated as Results. This catch logs only unexpected
    // errors thrown by the orchestration itself.
    logger.error('Unexpected error in createWeatherDataCache', { error });

    return failure(error);
  }
}
