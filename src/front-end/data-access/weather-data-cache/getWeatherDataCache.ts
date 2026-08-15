import axios from 'axios';
import { z } from 'zod';

import type { GeoLocationWeatherData } from '../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { GeoLocationWeatherDataSchema } from '../../../back-end/application/weather-data-cache/validation-schemas/weatherDataCacheValidationSchemas.ts';

const weatherDataCacheResponseSchema = z.object({
  cacheHit: z.boolean(),
  data: GeoLocationWeatherDataSchema,
});

/**
 * Retrieves and validates the shared temperature-data snapshot.
 *
 * @returns The validated weather data from the backend cache endpoint.
 * @throws An `Error` when the request fails or the response is invalid.
 */
export async function getWeatherDataCache(): Promise<GeoLocationWeatherData> {
  const response = await axios.get<unknown>('/dev/weather-cache');

  const validationResult = weatherDataCacheResponseSchema.safeParse(
    response.data,
  );

  if (!validationResult.success) {
    throw new Error('Weather data cache response was invalid');
  }

  const weatherData = validationResult.data.data;

  return weatherData;
}
