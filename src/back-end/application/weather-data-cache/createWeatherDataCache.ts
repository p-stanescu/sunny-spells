import { logger } from '../../../logger-utils/createLogger.ts';
import { failure, success, type Result } from '../../../result-utils/result.ts';
import { getCurrentTemperaturesForCoordinates } from '../../openMeteo/temperature/getCurrentTemperaturesForCoordinates.ts';
import { putJsonToR2 } from '../../r2-storage/putJsonToR2.ts';
import { geoLocationData } from '../geo-location-data/geoLocationData.ts';
import { createGeoLocationWeatherData } from './createGeoLocationWeatherData.ts';
import { extractCoordinatesFromGeoLocationPoints } from './extractCoordinatesFromGeoLocationPoints.ts';
import { extractGeoLocationPointsFromGeoLocationData } from './extractGeoLocationPointsFromGeoLocationData.ts';

import type { CreateWeatherDataCacheArgs } from './types/createWeatherDataCacheTypes.ts';
import type { GeoLocationWeatherData } from './types/weatherDataCacheTypes.ts';

export async function createWeatherDataCache({
  bucket,
}: CreateWeatherDataCacheArgs): Promise<
  Result<GeoLocationWeatherData, unknown>
> {
  try {
    const geoLocationPoints =
      extractGeoLocationPointsFromGeoLocationData(geoLocationData);

    const coordinates =
      extractCoordinatesFromGeoLocationPoints(geoLocationPoints);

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
      currentTemperatures: currentTemperatureValues,
      generatedAt,
    });

    const putJsonToR2Result = await putJsonToR2({
      bucket,
      key: 'geo-location-weather-data.json',
      value: geoLocationWeatherData,
    });

    if (putJsonToR2Result.ok === false) {
      return putJsonToR2Result;
    }

    logger.info('Successfully created and stored weather data cache', {
      generatedAt,
      coordinateCount: coordinates.length,
      key: 'geo-location-weather-data.json',
    });

    return success(geoLocationWeatherData);
  } catch (error: unknown) {
    logger.error('Unexpected error in createWeatherDataCache', { error });

    return failure(error);
  }
}
