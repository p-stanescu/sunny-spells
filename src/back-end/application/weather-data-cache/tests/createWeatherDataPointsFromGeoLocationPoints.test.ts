import { describe, expect, it } from 'vitest';

import { createWeatherDataPointsFromGeoLocationPoints } from '../createWeatherDataPointsFromGeoLocationPoints.ts';

describe('createWeatherDataPointsFromGeoLocationPoints unit test cases', () => {
  describe('success test case', () => {
    it('should create weather data points from geographic location points using temperatures in point order', () => {
      const geoLocationPoints = [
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
        },
        {
          id: 'whitby',
          name: 'Whitby',
          coordinate: {
            lat: 54.4877,
            lon: -0.6149,
          },
          type: 'settlement',
          zone: 'north-east',
          populationRank: 1,
        },
        {
          id: 'wroxham',
          name: 'Wroxham',
          coordinate: {
            lat: 52.706,
            lon: 1.409,
          },
          type: 'settlement',
          zone: 'central',
          populationRank: 1,
        },
      ] as const;

      const currentTemperatures = [14.1, 15, 16.2];

      const result = createWeatherDataPointsFromGeoLocationPoints({
        geoLocationPoints,
        currentTemperatures,
      });

      expect(result).toEqual([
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
              value: 14.1,
              unit: 'celsius',
            },
          },
        },
        {
          id: 'whitby',
          name: 'Whitby',
          coordinate: {
            lat: 54.4877,
            lon: -0.6149,
          },
          type: 'settlement',
          zone: 'north-east',
          populationRank: 1,
          weather: {
            temperature: {
              value: 15,
              unit: 'celsius',
            },
          },
        },
        {
          id: 'wroxham',
          name: 'Wroxham',
          coordinate: {
            lat: 52.706,
            lon: 1.409,
          },
          type: 'settlement',
          zone: 'central',
          populationRank: 1,
          weather: {
            temperature: {
              value: 16.2,
              unit: 'celsius',
            },
          },
        },
      ]);
    });
  });
});
