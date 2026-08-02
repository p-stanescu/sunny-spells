import axios from 'axios';
import { z } from 'zod';

import type { TemperatureData } from './temperaturePointTypes.ts';

const temperatureDataPointSchema = z.object({
  id: z.string(),
  name: z.string(),
  coordinate: z.object({
    lat: z.number(),
    lon: z.number(),
  }),
  populationRank: z.number(),
  weather: z.object({
    temperature: z.object({
      value: z.number(),
      unit: z.literal('celsius'),
    }),
  }),
});

const temperatureDataNationalParkSchema = z.object({
  name: z.string(),
  points: z.array(temperatureDataPointSchema),
});

const temperatureDataResponseSchema = z.object({
  data: z.object({
    generatedAt: z.string(),
    nationalParks: z.record(z.string(), temperatureDataNationalParkSchema),
  }),
});

/**
 * Retrieves and validates all temperature readings from the weather cache.
 *
 * @returns Current temperature data grouped by national park.
 * @throws An `Error` when the request fails or its response is invalid.
 */
export async function getTemperatureData(): Promise<TemperatureData> {
  const response = await axios.get<unknown>('/dev/weather-cache');

  const validationResult = temperatureDataResponseSchema.safeParse(
    response.data,
  );

  if (!validationResult.success) {
    throw new Error('Temperature data response was invalid');
  }

  const temperatureData = validationResult.data.data;

  return temperatureData;
}
