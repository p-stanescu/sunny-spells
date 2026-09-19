import { logger } from '../../../../logger-utils/createLogger.ts';
import { failure, type Result } from '../../../../result-utils/result.ts';

import { getCoordinates } from '../location-coordinates/getCoordinates.ts';
import { getCurrentTemperatureByCoordinates } from './getCurrentTemperatureByCoordinates.ts';

import type {
  GetCurrentTemperatureForLocationArgs,
  GetCurrentTemperatureForLocationResult,
} from './types/currentTemperatureForLocationTypes.ts';

export async function getCurrentTemperatureForLocation({
  location,
  countryCode,
}: GetCurrentTemperatureForLocationArgs): Promise<
  Result<GetCurrentTemperatureForLocationResult, unknown>
> {
  try {
    const coordinatesResult = await getCoordinates({ location, countryCode });

    if (coordinatesResult.ok === false) {
      return failure(coordinatesResult.error);
    }

    const currentTemperature = await getCurrentTemperatureByCoordinates({
      coordinates: coordinatesResult.value,
    });

    if (currentTemperature.ok === false) {
      return failure(currentTemperature.error);
    }

    logger.info('Successfully retrieved current temperature for location', {
      location,
      countryCode,
      currentTemperature: currentTemperature.value,
    });

    return currentTemperature;
  } catch (error: unknown) {
    logger.error('Unexpected error in getCurrentTemperatureForLocation', {
      error,
    });

    return failure(error);
  }
}
