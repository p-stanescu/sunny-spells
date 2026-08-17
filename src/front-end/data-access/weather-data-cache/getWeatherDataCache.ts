import axios from 'axios';

import type { GeoLocationWeatherData } from '../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { GeoLocationWeatherDataSchema } from '../../../back-end/application/weather-data-cache/validation-schemas/weatherDataCacheValidationSchemas.ts';
import { validate } from '../../../validation-utils/validate.ts';
import { getSignedAssetUrl } from '../signed-asset-url/getSignedAssetUrl.ts';

/**
 * Retrieves and validates the shared temperature-data snapshot.
 *
 * @returns The validated weather data from the backend cache endpoint.
 * @throws An `Error` when the request fails or the response is invalid.
 */
export async function getWeatherDataCache(): Promise<GeoLocationWeatherData> {
  const weatherDataCacheUrl = await getSignedAssetUrl();

  const response = await axios.get<unknown>(weatherDataCacheUrl);

  const validationResult = validate(
    GeoLocationWeatherDataSchema,
    response.data,
  );

  if (validationResult.ok === false) {
    throw new Error('Weather data cache response was invalid');
  }

  return validationResult.value;
}
