import axios from 'axios';

import { logger } from '../../../loggerUtils/createLogger.ts';
import { failure, type Result } from '../../../resultUtils/result.ts';

import type {
  GetCurrentTemperatureArgs,
  GetCurrentTemperatureResult,
} from './types/currentTemperatureTypes.ts';

export async function getCurrentTemperature({
  latitude,
  longitude,
}: GetCurrentTemperatureArgs): Promise<
  Result<GetCurrentTemperatureResult, unknown>
> {
  try {
    const response = await axios.get('https://api.open-meteo.com/v1/forecast', {
      params: {
        latitude,
        longitude,
        // Temperature is measured 2 meters above ground
        current: 'temperature_2m',
      },
    });
  } catch (error: unknown) {
    logger.error('Unexpected error in getOpenMeteoCurrentWeather', { error });

    return failure(error);
  }
}
