import { logger } from '../../../logger-utils/createLogger.ts';

import { failure, success, type Result } from '../../../result-utils/result.ts';
import { validate } from '../../../validation-utils/validate.ts';
import type { CreateWeatherDataCacheArgs } from './types/createWeatherDataCacheTypes.ts';
import type { GeoLocationWeatherData } from './types/weatherDataCacheTypes.ts';
import { GeoLocationWeatherDataSchema } from './validation-schemas/weatherDataCacheValidationSchemas.ts';

import { geoLocationData } from '../geo-location-data/geoLocationData.ts';
import { createWeatherData } from './createWeatherData.ts';
import { extractCoordinates } from './extractCoordinates.ts';
import { extractGeoLocationPoints } from './extractGeoLocationPoints.ts';

export async function createWeatherDataCache({
  getTemperaturesForCoordinates,
  putToStorage,
}: CreateWeatherDataCacheArgs): Promise<
  Result<GeoLocationWeatherData, unknown>
> {
  const geoLocationPoints = extractGeoLocationPoints(geoLocationData);

  const coordinates = extractCoordinates(geoLocationPoints);
  try {
    const temperaturesResult = await getTemperaturesForCoordinates({
      coordinates,
    });

    if (temperaturesResult.ok === false) {
      const error = temperaturesResult.error;

      logger.error('Failed to get temperatures for coordinates', {
        coordinateCount: coordinates.length,
        error,
      });

      return failure(error);
    }

    const { value: temperatures } = temperaturesResult;

    if (coordinates.length !== temperatures.length) {
      const error = new Error(
        'The number of temperatures does not match the number of geographic coordinates',
      );

      logger.error(error.message, {
        coordinateCount: coordinates.length,
        temperatureCount: temperatures.length,
        error,
      });

      return failure(error);
    }

    const generatedAt = new Date().toISOString();

    const weatherData = createWeatherData({
      geoLocationData,
      geoLocationPoints,
      temperatures,
      generatedAt,
    });

    const weatherDataValidationResult = validate(
      GeoLocationWeatherDataSchema,
      weatherData,
    );

    if (weatherDataValidationResult.ok === false) {
      logger.error('Weather data creation failed validation', {
        error: weatherDataValidationResult.error.message,
      });

      return failure(weatherDataValidationResult.error);
    }

    const { value: validatedWeatherData } = weatherDataValidationResult;

    const putToStorageResult = await putToStorage({
      objectData: validatedWeatherData,
    });

    if (putToStorageResult.ok === false) {
      return failure(putToStorageResult.error);
    }

    logger.info('Successfully created and stored weather data cache', {
      generatedAt,
      coordinateCount: coordinates.length,
    });

    return success(validatedWeatherData);
  } catch (error: unknown) {
    logger.error('Unexpected error in createWeatherDataCache', { error });

    return failure(error);
  }
}
