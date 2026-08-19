import axios from 'axios';

import type { GeoLocationWeatherData } from '../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { GeoLocationWeatherDataSchema } from '../../../back-end/application/weather-data-cache/validation-schemas/weatherDataCacheValidationSchemas.ts';
import { failure, success, type Result } from '../../../result-utils/result.ts';
import { validate } from '../../../validation-utils/validate.ts';
import { getSignedAssetUrl } from '../signed-asset-url/getSignedAssetUrl.ts';

/**
 * Retrieves and validates the shared temperature-data snapshot.
 *
 * @returns A result containing the validated weather data, or an `Error`
 * when the signed asset URL or the weather data response is invalid.
 */
export async function getWeatherDataCache(): Promise<
  Result<GeoLocationWeatherData, unknown>
> {
  try {
    const signedAssetUrlResult = await getSignedAssetUrl();

    if (signedAssetUrlResult.ok === false) {
      return failure(signedAssetUrlResult.error);
    }

    const response = await axios.get<unknown>(signedAssetUrlResult.value);

    const validationResult = validate(
      GeoLocationWeatherDataSchema,
      response.data,
    );

    if (validationResult.ok === false) {
      return failure(new Error('Weather data cache response was invalid'));
    }

    return success(validationResult.value);
  } catch (error: unknown) {
    return failure(error);
  }
}
