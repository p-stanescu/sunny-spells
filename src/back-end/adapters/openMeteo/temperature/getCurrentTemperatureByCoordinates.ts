import axios from 'axios';

import { logger } from '../../../../logger-utils/createLogger.ts';
import {
  failure,
  success,
  type Result,
} from '../../../../result-utils/result.ts';
import { validate } from '../../../../validation-utils/validate.ts';
import {
  CurrentTemperatureResponseSchema,
  type GetCurrentTemperatureByCoordinatesResult,
} from './validation-schemas/CurrentTemperatureResponseSchema.ts';

import type { GetCurrentTemperatureByCoordinatesArgs } from './types/currentTemperatureTypesByCoordinates.ts';

export async function getCurrentTemperatureByCoordinates({
  coordinates,
}: GetCurrentTemperatureByCoordinatesArgs): Promise<
  Result<GetCurrentTemperatureByCoordinatesResult, unknown>
> {
  try {
    const response = await axios.get('https://api.open-meteo.com/v1/forecast', {
      params: {
        latitude: coordinates.lat,
        longitude: coordinates.lon,
        // Temperature is measured 2 meters above the ground as standard
        current: 'temperature_2m',
      },
    });

    const currentTemperatureValidationResult = validate(
      CurrentTemperatureResponseSchema,
      response.data,
    );

    if (currentTemperatureValidationResult.ok === false) {
      logger.error(
        'Response failed validation against CurrentTemperatureResponseSchema',
        {
          error: currentTemperatureValidationResult.error.message,
        },
      );

      return failure(currentTemperatureValidationResult.error);
    }

    const currentTemperature = currentTemperatureValidationResult.value;

    logger.info(
      'Successfully retrieved current temperature from Open Meteo API',
      {
        currentTemperature,
      },
    );

    return success(currentTemperature);
  } catch (error: unknown) {
    logger.error('Unexpected error in getCurrentTemperatureByCoordinates', {
      error,
    });

    return failure(error);
  }
}
