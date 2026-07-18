import { describe, expect, it } from 'vitest';

import type { GeoLocationData } from '../../geo-location-data/types/geoLocationDataTypes.ts';
import { createGeoLocationWeatherData } from '../createGeoLocationWeatherData.ts';

describe('createGeoLocationWeatherData unit test cases', () => {
  describe('success test case', () => {
    it('should create weather data for geographic locations using temperatures in point order', () => {
      const geoLocationData = {
        nationalParks: {
          northYorkMoors: {
            id: 'north-york-moors',
            name: 'North York Moors',
            designation: 'national-park',
            boundary: {
              type: 'Polygon',
              coordinates: [
                [
                  [-1.1, 54.2],
                  [-0.7, 54.2],
                  [-0.7, 54.5],
                  [-1.1, 54.5],
                  [-1.1, 54.2],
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
        },
        /*
      Using casting here because the test mock fixture only includes the national
      parks needed for this test. The production function accepts GeoLocationData,
      which requires every national park key.
      */
      } as unknown as GeoLocationData;

      const currentTemperatures = [14.1, 15, 16.2];

      const generatedAt = '2026-06-14T12:00:00.000Z';

      const result = createGeoLocationWeatherData({
        geoLocationData,
        currentTemperatures,
        generatedAt,
      });

      expect(result).toEqual({
        generatedAt,
        nationalParks: {
          northYorkMoors: {
            id: 'north-york-moors',
            name: 'North York Moors',
            designation: 'national-park',
            boundary: {
              type: 'Polygon',
              coordinates: [
                [
                  [-1.1, 54.2],
                  [-0.7, 54.2],
                  [-0.7, 54.5],
                  [-1.1, 54.5],
                  [-1.1, 54.2],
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
        },
      });
    });
  });
});
