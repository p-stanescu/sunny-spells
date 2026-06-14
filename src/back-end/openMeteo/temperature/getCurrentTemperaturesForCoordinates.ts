import axios from 'axios';

import { logger } from '../../../logger-utils/createLogger.ts';
import { failure, success, type Result } from '../../../result-utils/result.ts';
import { validate } from '../../../validation-utils/validate.ts';
import {
  CurrentTemperaturesResponseSchema,
  type GetCurrentTemperaturesForCoordinatesResult,
} from './validation-schemas/CurrentTemperatureResponseSchema.ts';

import type { GetCurrentTemperaturesForCoordinatesArgs } from './types/currentTemperaturesForCoordinatesTypes.ts';

export async function getCurrentTemperaturesForCoordinates({
  coordinates,
}: GetCurrentTemperaturesForCoordinatesArgs): Promise<
  Result<GetCurrentTemperaturesForCoordinatesResult, unknown>
> {
  try {
    if (coordinates.length === 0) {
      const error = new Error(
        'At least one coordinate is required to get current temperatures',
      );

      logger.error(error.message, {
        error,
      });
      return failure(error);
    }

    const response = await axios.get('https://api.open-meteo.com/v1/forecast', {
      params: {
        latitude: coordinates.map(({ lat }) => lat).join(','),
        longitude: coordinates.map(({ lon }) => lon).join(','),
        // Temperature is measured 2 metres above the ground as standard
        current: 'temperature_2m',
      },
    });

    const currentTemperaturesValidationResult = validate(
      CurrentTemperaturesResponseSchema,
      response.data,
    );

    if (currentTemperaturesValidationResult.ok === false) {
      logger.error(
        'Response failed validation against CurrentTemperaturesResponseSchema',
        {
          error: currentTemperaturesValidationResult.error.message,
        },
      );

      return failure(currentTemperaturesValidationResult.error);
    }

    const currentTemperatures = currentTemperaturesValidationResult.value;

    logger.info(
      'Successfully retrieved current temperatures from Open Meteo API',
      {
        coordinateCount: coordinates.length,
      },
    );

    return success(currentTemperatures);
  } catch (error: unknown) {
    logger.error('Unexpected error in getCurrentTemperaturesForCoordinates', {
      error,
    });

    return failure(error);
  }
}
