import axios from 'axios';

import type { GeoLocationWeatherData } from '../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { GeoLocationWeatherDataSchema } from '../../../back-end/application/weather-data-cache/validation-schemas/weatherDataCacheValidationSchemas.ts';
import { validate } from '../../../shared-utils/validation/validate.ts';
import { getR2SignedUrl } from '../r2-signed-url/getR2SignedUrl.ts';

/**
 * Retrieves and validates the shared temperature-data snapshot.
 *
 * @returns The validated weather data.
 */
export async function getWeatherDataCache(): Promise<GeoLocationWeatherData> {
  const signedUrl = await getR2SignedUrl();

  const response = await axios.get<unknown>(signedUrl);

  const validationResult = validate(
    GeoLocationWeatherDataSchema,
    response.data,
  );

  if (validationResult.ok === false) {
    /*
    TanStack Query needs a rejected promise to mark this request as failed.
    Returning an error object would count as successful data. The consuming
    feature hook maps the query's error state to its user-facing error type.
    */
    throw validationResult.error;
  }

  return validationResult.value;
}
