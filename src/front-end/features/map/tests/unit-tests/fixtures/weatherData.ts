import type { GeoLocationWeatherData } from '../../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { GeoLocationWeatherDataSchema } from '../../../../../../back-end/application/weather-data-cache/validation-schemas/weatherDataCacheValidationSchemas.ts';
import { nationalParks } from '../../../../../../back-end/application/geo-location-data/national-parks/nationalParks.ts';

export function createWeatherData(temperature: number): GeoLocationWeatherData {
  const parksWithoutPoints = Object.fromEntries(
    Object.entries(nationalParks).map(([key, park]) => [
      key,
      { ...park, points: [] },
    ]),
  );

  return GeoLocationWeatherDataSchema.parse({
    generatedAt: '2026-11-10T12:00:00.000Z',
    nationalParks: {
      ...parksWithoutPoints,
      northYorkMoors: {
        ...nationalParks.northYorkMoors,
        points: [
          {
            id: 'fylingdales',
            name: 'Fylingdales',
            populationRank: 0,
            type: 'metoffice-auto-weather-station',
            zone: 'north-east',
            coordinate: { lat: 54.36, lon: -0.67 },
            weather: { temperature: { value: temperature, unit: 'celsius' } },
          },
        ],
      },
    },
  });
}
