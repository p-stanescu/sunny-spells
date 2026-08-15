import type { GeoLocationWeatherData } from '../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';

export const weatherData: GeoLocationWeatherData = {
  generatedAt: '2026-08-01T12:00:00.000Z',
  nationalParks: {
    northYorkMoors: {
      id: 'north-york-moors',
      name: 'North York Moors',
      designation: 'national-park',
      boundary: {
        type: 'Polygon',
        coordinates: [
          [
            [-0.9, 54.5],
            [-0.4, 54.4],
            [-0.5, 54],
            [-0.9, 54.5],
          ],
        ],
      },
      points: [
        {
          id: 'fylingdales',
          name: 'Fylingdales',
          coordinate: {
            lat: 54.35857,
            lon: -0.66999,
          },
          type: 'metoffice-auto-weather-station',
          zone: 'north-east',
          populationRank: 0,
          weather: {
            temperature: {
              value: 14.6,
              unit: 'celsius',
            },
          },
        },
      ],
    },
  },
};

export const temperatureData: GeoLocationWeatherData = {
  generatedAt: weatherData.generatedAt,
  nationalParks: {
    northYorkMoors: {
      id: 'north-york-moors',
      name: 'North York Moors',
      designation: 'national-park',
      points: weatherData.nationalParks.northYorkMoors.points,
    },
  },
};
