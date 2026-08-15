import { logger } from '../../../logger-utils/createLogger.ts';

import { failure, success, type Result } from '../../../result-utils/result.ts';
import { validate } from '../../../validation-utils/validate.ts';
import type { CreateWeatherDataCacheArgs } from './types/createWeatherDataCacheTypes.ts';
import type { GeoLocationWeatherData } from './types/weatherDataCacheTypes.ts';
import { GeoLocationWeatherDataSchema } from './validation-schemas/weatherDataCacheValidationSchemas.ts';

import { getCurrentTemperaturesForCoordinates } from '../../openMeteo/temperature/getCurrentTemperaturesForCoordinates.ts';
import { geoLocationData } from '../geo-location-data/geoLocationData.ts';
import { createWeatherData } from './createWeatherData.ts';
import { extractCoordinates } from './extractCoordinates.ts';
import { extractGeoLocationPoints } from './extractGeoLocationPoints.ts';

export async function createWeatherDataCache({
  putToStorage,
  key,
}: CreateWeatherDataCacheArgs): Promise<
  Result<GeoLocationWeatherData, unknown>
> {
  const geoLocationPoints = extractGeoLocationPoints(geoLocationData);

  const coordinates = extractCoordinates(geoLocationPoints);
  try {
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

    const weatherData = createWeatherData({
      geoLocationData,
      geoLocationPoints,
      currentTemperatures: currentTemperatureValues,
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
      key,
      objectData: validatedWeatherData,
    });

    if (putToStorageResult.ok === false) {
      return failure(putToStorageResult.error);
    }

    logger.info('Successfully created and stored weather data cache', {
      generatedAt,
      coordinateCount: coordinates.length,
      key,
    });

    return success(validatedWeatherData);
  } catch (error: unknown) {
    logger.error('Unexpected error in createWeatherDataCache', { error });

    return failure(error);
  }
}
