import type { GeoLocationWeatherData } from '../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { nationalParks } from '../../../../../back-end/application/geo-location-data/national-parks/nationalParks.ts';

const STARTING_TEMPERATURE = 10;

const weatherNationalParks = Object.fromEntries(
  Object.entries(nationalParks).map(([parkKey, park], parkIndex) => [
    parkKey,
    {
      ...park,
      points: park.points.map((point, pointIndex) => ({
        ...point,
        weather: {
          temperature: {
            value: STARTING_TEMPERATURE + parkIndex + pointIndex / 10,
            unit: 'celsius' as const,
          },
        },
      })),
    },
  ]),
) as GeoLocationWeatherData['nationalParks'];

export const mapWeatherData = {
  generatedAt: '2026-07-25T12:00:00.000Z',
  nationalParks: weatherNationalParks,
} satisfies GeoLocationWeatherData;

export const mapWeatherCacheResponse = {
  cacheHit: true,
  data: mapWeatherData,
};
