import axios from 'axios';

import { logger } from '../../../logger-utils/createLogger.ts';
import { failure, success, type Result } from '../../../result-utils/result.ts';
import { validate } from '../../../validation-utils/validate.ts';
import {
  GeocodingResponseSchema,
  type GetCoordinatesResult,
} from './validationSchemas/GeocodingResponseSchema.ts';

import type { GetCoordinatesArgs } from './types/getCoordinatesTypes.ts';

export async function getCoordinates({
  location,
  countryCode,
}: GetCoordinatesArgs): Promise<Result<GetCoordinatesResult, unknown>> {
  try {
    const response = await axios.get(
      'https://geocoding-api.open-meteo.com/v1/search',
      {
        params: {
          name: location,
          countryCode,
          count: 1,
        },
      },
    );

    const geocodingValidationResult = validate(
      GeocodingResponseSchema,
      response.data,
    );

    if (geocodingValidationResult.ok === false) {
      logger.error(
        'Response failed validation against GeocodingResponseSchema',
        {
          error: geocodingValidationResult.error.message,
        },
      );

      return failure(geocodingValidationResult.error);
    }

    const { latitude, longitude } = geocodingValidationResult.value;

    logger.info(
      'Successfully retrieved location coordinates from Open Meteo API',
      {
        location,
        countryCode,
        latitude,
        longitude,
      },
    );

    return success({ latitude, longitude });
  } catch (error: unknown) {
    logger.error('Unexpected error in getCoordinates', { error });

    return failure(error);
  }
}
