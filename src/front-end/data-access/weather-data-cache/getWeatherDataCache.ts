import axios from 'axios';

import type { GeoLocationWeatherData } from '../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { GeoLocationWeatherDataSchema } from '../../../back-end/application/weather-data-cache/validation-schemas/weatherDataCacheValidationSchemas.ts';
import { failure, success, type Result } from '../../../result-utils/result.ts';
import { validate } from '../../../validation-utils/validate.ts';
import { getR2SignedUrl } from '../r2-signed-url/getR2SignedUrl.ts';

/**
 * Retrieves and validates the shared temperature-data snapshot.
 *
 * @returns A result containing the validated weather data, or an `Error`
 * when the R2 signed URL or the weather data response is invalid.
 */
export async function getWeatherDataCache(): Promise<
  Result<GeoLocationWeatherData, unknown>
> {
  try {
    const r2SignedUrlResult = await getR2SignedUrl();

    if (r2SignedUrlResult.ok === false) {
      return failure(r2SignedUrlResult.error);
    }

    const response = await axios.get<unknown>(r2SignedUrlResult.value);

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
