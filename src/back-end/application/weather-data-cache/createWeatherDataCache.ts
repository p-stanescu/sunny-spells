import { logger } from '../../../logger-utils/createLogger.ts';

import { failure, success, type Result } from '../../../result-utils/result.ts';
import { validate } from '../../../validation-utils/validate.ts';
import type { CreateWeatherDataCacheArgs } from './types/createWeatherDataCacheTypes.ts';
import type { GeoLocationWeatherData } from './types/weatherDataCacheTypes.ts';
import { GeoLocationWeatherDataSchema } from './validation-schemas/weatherDataCacheValidationSchemas.ts';

import { geoLocationData } from '../geo-location-data/geoLocationData.ts';
import { createWeatherData } from './createWeatherData.ts';
import { extractCoordinates } from './extractCoordinates.ts';

export async function createWeatherDataCache({
  getTemperaturesForCoordinates,
  putToStorage,
}: CreateWeatherDataCacheArgs): Promise<
  Result<GeoLocationWeatherData, unknown>
> {
  const coordinates = extractCoordinates(geoLocationData);
  try {
    const temperaturesResult = await getTemperaturesForCoordinates({
      coordinates,
    });

    if (temperaturesResult.ok === false) {
      return failure(temperaturesResult.error);
    }

    const { value: temperatures } = temperaturesResult;

    const generatedAt = new Date().toISOString();

    const weatherData = createWeatherData({
      geoLocationData,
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
