import { describe, expect, it } from 'vitest';

import type { GeoLocationData } from '../../geo-location-data/types/geoLocationDataTypes.ts';
import { createWeatherDataNationalParks } from '../createWeatherDataNationalParks.ts';

describe('createWeatherDataNationalParks unit test cases', () => {
  describe('success test case', () => {
    it('should create weather data national parks using weather data points in point order', () => {
      const geoLocationData = {
        nationalParks: {
          northYorkMoors: {
            id: 'north-york-moors',
            name: 'North York Moors',
            designation: 'national-park',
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
            ],
          },
          broads: {
            id: 'broads',
            name: 'The Broads',
            designation: 'national-park',
            points: [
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
            ],
          },
          exmoor: {
            id: 'exmoor',
            name: 'Exmoor',
            designation: 'national-park',
            points: [],
          },
        },
      } as unknown as GeoLocationData;

      const weatherDataPoints = [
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
      ] as const;

      // Using casting here because the test fixture only includes the national
      // parks needed for this test. The production function accepts GeoLocationData,
      // which requires every national park key.
      const result = createWeatherDataNationalParks({
        geoLocationData,
        weatherDataPoints,
      });

      expect(result).toEqual({
        northYorkMoors: {
          id: 'north-york-moors',
          name: 'North York Moors',
          designation: 'national-park',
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
          ],
        },
        broads: {
          id: 'broads',
          name: 'The Broads',
          designation: 'national-park',
          points: [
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
          ],
        },
        exmoor: {
          id: 'exmoor',
          name: 'Exmoor',
          designation: 'national-park',
          points: [],
        },
      });
    });
  });
});
