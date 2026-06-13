import { logger } from '../../../logger-utils/createLogger.ts';
import { failure, type Result, success } from '../../../result-utils/result.ts';
import { getCurrentTemperatureForLocation } from '../../openMeteo/temperature/getCurrentTemperatureForLocation.ts';

import type { GetCurrentTemperatureArgs } from './types/getCurrentTemperatureTypes.ts';

/*

No dependency injection yet - add later if there is an increase in complexity

Use return type as contract between use case and Open Meteo adapter for now

*/

export async function getCurrentTemperature({
  location,
  countryCode,
}: GetCurrentTemperatureArgs): Promise<Result<number, unknown>> {
  try {
    const currentTemperature = await getCurrentTemperatureForLocation({
      location,
      countryCode,
    });

    if (currentTemperature.ok === false) {
      logger.error(
        'Failed to get current temperature from getCurrentTemperatureForLocation',
        {
          error: currentTemperature.error,
        },
      );

      return currentTemperature;
    }

    logger.info('Successfully retrieved current temperature', {
      location: location,
      countryCode: countryCode,
      currentTemperature: currentTemperature.value,
    });

    return success(currentTemperature.value);
  } catch (error: unknown) {
    logger.error('Unexpected error in getCurrentTemperature', { error });

    return failure(error);
  }
}
