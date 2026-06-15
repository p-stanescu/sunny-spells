import { logger } from '../../../logger-utils/createLogger.ts';
import { failure, success, type Result } from '../../../result-utils/result.ts';
import { getCurrentTemperaturesForCoordinates } from '../../openMeteo/temperature/getCurrentTemperaturesForCoordinates.ts';
import { putJsonToR2 } from '../../r2-storage/putJsonToR2.ts';
import { geoLocationData } from '../geo-location-data/geoLocationData.ts';
import { createGeoLocationWeatherData } from './createGeoLocationWeatherData.ts';
import { getCoordinatesFromGeoLocationData } from './getCoordinatesFromGeoLocationData.ts';

import type {
  CreateWeatherDataCacheArgs,
  CreateWeatherDataCacheResult,
} from './types/createWeatherDataCacheTypes.ts';

/*
TODO

For cache construction, prefer transforming the existing tree shape directly:

geoLocationData.nationalParks
  -> each national park
  -> each point
  -> attach next temperature
  -> build weather national park

Avoid the flatten → transform → slice/rebuild approach unless there’s a strong reason. It adds unnecessary indexing and reconstruction complexity.
*/

export async function createWeatherDataCache({
  bucket,
}: CreateWeatherDataCacheArgs): Promise<
  Result<CreateWeatherDataCacheResult, unknown>
> {
  try {
    const authoredGeoLocationData = geoLocationData;

    const coordinates = getCoordinatesFromGeoLocationData(
      authoredGeoLocationData,
    );

    const currentTemperatures = await getCurrentTemperaturesForCoordinates({
      coordinates,
    });

    if (currentTemperatures.ok === false) {
      return currentTemperatures;
    }

    if (coordinates.length !== currentTemperatures.value.length) {
      const error = new Error(
        'The number of current temperatures does not match the number of geographic coordinates',
      );

      logger.error(error.message, {
        coordinateCount: coordinates.length,
        currentTemperatureCount: currentTemperatures.value.length,
        error,
      });

      return failure(error);
    }

    const generatedAt = new Date().toISOString();

    const geoLocationWeatherData = createGeoLocationWeatherData({
      geoLocationData: authoredGeoLocationData,
      currentTemperatures: currentTemperatures.value,
      generatedAt,
    });

    const putJsonToR2Result = await putJsonToR2({
      bucket,
      key: 'geo-location-weather-data.json',
      value: geoLocationWeatherData,
    });

    if (putJsonToR2Result.ok === false) {
      return putJsonToR2Result;
    }

    logger.info('Successfully created and stored weather data cache', {
      generatedAt,
      coordinateCount: coordinates.length,
      key: 'geo-location-weather-data.json',
    });

    return success(geoLocationWeatherData);
  } catch (error: unknown) {
    logger.error('Unexpected error in createWeatherDataCache', { error });

    return failure(error);
  }
}
