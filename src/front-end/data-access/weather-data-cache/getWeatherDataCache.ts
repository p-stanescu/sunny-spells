import axios from 'axios';
import { z } from 'zod';

import type { GeoLocationWeatherData } from '../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';

const nationalParkIdSchema = z.enum([
  'bannau-brycheiniog',
  'broads',
  'cairngorms',
  'dartmoor',
  'eryri',
  'exmoor',
  'lake-district',
  'loch-lomond-and-the-trossachs',
  'new-forest',
  'north-york-moors',
  'northumberland',
  'peak-district',
  'pembrokeshire-coast',
  'south-downs',
  'yorkshire-dales',
]);

const geoLocationPointTypeSchema = z.enum([
  'metoffice-auto-weather-station',
  'metoffice-manual-weather-station',
  'settlement',
]);

const geoLocationZoneSchema = z.enum([
  'north',
  'north-east',
  'east',
  'south-east',
  'south',
  'south-west',
  'west',
  'north-west',
  'central',
]);

const weatherDataPointSchema = z.object({
  id: z.string(),
  name: z.string(),
  coordinate: z.object({
    lat: z.number(),
    lon: z.number(),
  }),
  type: geoLocationPointTypeSchema,
  zone: geoLocationZoneSchema,
  populationRank: z.number(),
  weather: z.object({
    temperature: z.object({
      value: z.number(),
      unit: z.literal('celsius'),
    }),
  }),
});

const weatherDataNationalParkSchema = z.object({
  id: nationalParkIdSchema,
  name: z.string(),
  designation: z.literal('national-park'),
  points: z.array(weatherDataPointSchema),
});

const weatherDataCacheResponseSchema = z.object({
  cacheHit: z.boolean(),
  data: z.object({
    generatedAt: z.string(),
    nationalParks: z.record(z.string(), weatherDataNationalParkSchema),
  }),
});

/**
 * Retrieves and validates the shared temperature-data snapshot.
 *
 * Boundary geometry from the backend response is ignored because the map uses
 * its build-time boundary configuration.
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
