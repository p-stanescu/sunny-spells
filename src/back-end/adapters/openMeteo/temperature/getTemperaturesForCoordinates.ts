import axios from 'axios';

import { logger } from '../../../../logger-utils/createLogger.ts';
import {
  failure,
  success,
  type Result,
} from '../../../../result-utils/result.ts';
import { validate } from '../../../../validation-utils/validate.ts';
import type { GetTemperaturesForCoordinatesArgs } from '../../../application/weather-data-cache/types/createWeatherDataCacheTypes.ts';
import { formatCoordinatesForQueryParameters } from './formatCoordinatesForQueryParameters.ts';
import {
  type GetTemperaturesForCoordinatesResult,
  TemperaturesForCoordinatesResponseSchema,
} from './validation-schemas/TemperaturesForCoordinatesResponseSchema.ts';

export async function getTemperaturesForCoordinates({
  coordinates,
}: GetTemperaturesForCoordinatesArgs): Promise<
  Result<GetTemperaturesForCoordinatesResult, unknown>
> {
  try {
    const coordinateCount = coordinates.length;

    if (coordinateCount === 0) {
      const error = new Error(
        'At least one coordinate is required to get temperatures',
      );

      logger.error(error.message, {
        error,
      });
      return failure(error);
    }

    const [latitudeQueryParameter, longitudeQueryParameter] =
      formatCoordinatesForQueryParameters(coordinates);

    const response = await axios.get('https://api.open-meteo.com/v1/forecast', {
      params: {
        latitude: latitudeQueryParameter,
        longitude: longitudeQueryParameter,
        // Temperature is measured 2 metres above the ground as standard
        current: 'temperature_2m',
      },
    });

    const responseSchema = TemperaturesForCoordinatesResponseSchema.length(
      coordinateCount,
      {
        error:
          'The number of temperatures does not match the number of geographic coordinates',
      },
    );

    const temperaturesValidationResult = validate(
      responseSchema,
      response.data,
    );

    if (temperaturesValidationResult.ok === false) {
      logger.error(
        'Open Meteo response failed validation for temperature data shape or coordinate count',
        {
          error: temperaturesValidationResult.error.message,
        },
      );

      return failure(temperaturesValidationResult.error);
    }

    const temperatures = temperaturesValidationResult.value;

    logger.info('Successfully retrieved temperatures from Open Meteo API', {
      coordinateCount,
    });

    return success(temperatures);
  } catch (error: unknown) {
    logger.error('Unexpected error in getTemperaturesForCoordinates', {
      error,
    });

    return failure(error);
  }
}
