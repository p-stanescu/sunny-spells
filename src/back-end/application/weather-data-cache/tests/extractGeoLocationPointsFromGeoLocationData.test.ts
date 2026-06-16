import { describe, expect, it } from 'vitest';

import type { GeoLocationData } from '../../geo-location-data/types/geoLocationDataTypes.ts';
import { extractGeoLocationPointsFromGeoLocationData } from '../extractGeoLocationPointsFromGeoLocationData.ts';

describe('extractGeoLocationPointsFromGeoLocationData unit test cases', () => {
  describe('success test case', () => {
    it('should extract geographic location points from geographic location data in point order', () => {
      const geoLocationData = {
        nationalParks: {
          northYorkMoors: {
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
            points: [],
          },
        },
        /*
      Using casting here because the test mock fixture only includes the national
      parks needed for this test. The production function accepts GeoLocationData,
      which requires every national park key.
      */
      } as unknown as GeoLocationData;

      const result =
        extractGeoLocationPointsFromGeoLocationData(geoLocationData);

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
      ]);
    });
  });
});
