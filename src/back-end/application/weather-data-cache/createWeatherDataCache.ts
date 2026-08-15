import { logger } from '../../../logger-utils/createLogger.ts';

import { failure, success, type Result } from '../../../result-utils/result.ts';
import type { CreateWeatherDataCacheArgs } from './types/createWeatherDataCacheTypes.ts';
import type { GeoLocationWeatherData } from './types/weatherDataCacheTypes.ts';

import { getCurrentTemperaturesForCoordinates } from '../../openMeteo/temperature/getCurrentTemperaturesForCoordinates.ts';
import { geoLocationData } from '../geo-location-data/geoLocationData.ts';
import { createGeoLocationWeatherData } from './createGeoLocationWeatherData.ts';
import { extractCoordinates } from './extractCoordinates.ts';
import { extractGeoLocationPoints } from './extractGeoLocationPoints.ts';

export async function createWeatherDataCache<TBucket>({
  putToStorage,
  bucket,
  key,
}: CreateWeatherDataCacheArgs<TBucket>): Promise<
  Result<GeoLocationWeatherData, unknown>
> {
  try {
    const geoLocationPoints = extractGeoLocationPoints(geoLocationData);

    const coordinates = extractCoordinates(geoLocationPoints);

    const currentTemperatures = await getCurrentTemperaturesForCoordinates({
      coordinates,
    });

    if (currentTemperatures.ok === false) {
      const error = currentTemperatures.error;

      logger.error('Failed to get current temperatures for coordinates', {
        coordinateCount: coordinates.length,
        error,
      });

      return failure(error);
    }

    const { value: currentTemperatureValues } = currentTemperatures;

    if (coordinates.length !== currentTemperatureValues.length) {
      const error = new Error(
        'The number of current temperatures does not match the number of geographic coordinates',
      );

      logger.error(error.message, {
        coordinateCount: coordinates.length,
        currentTemperatureCount: currentTemperatureValues.length,
        error,
      });

      return failure(error);
    }

    const generatedAt = new Date().toISOString();

    const geoLocationWeatherData = createGeoLocationWeatherData({
      geoLocationData,
      geoLocationPoints,
      currentTemperatures: currentTemperatureValues,
      generatedAt,
    });

    const putToStorageResult = await putToStorage({
      bucket,
      key,
      value: geoLocationWeatherData,
    });

    if (putToStorageResult.ok === false) {
      return putToStorageResult;
    }

    logger.info('Successfully created and stored weather data cache', {
      generatedAt,
      coordinateCount: coordinates.length,
      key,
    });

    return success(geoLocationWeatherData);
  } catch (error: unknown) {
    logger.error('Unexpected error in createWeatherDataCache', { error });

    return failure(error);
  }
}
