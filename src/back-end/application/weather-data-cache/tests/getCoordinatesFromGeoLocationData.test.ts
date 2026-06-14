import { describe, expect, it } from 'vitest';

import type {
  NationalPark,
  NationalParkKey,
} from '../../geo-location-data/types/geoLocationDataTypes.ts';
import { getCoordinatesFromGeoLocationData } from '../getCoordinatesFromGeoLocationData.ts';

type GeoLocationTestData = {
  readonly nationalParks: Partial<
    Record<NationalParkKey, Pick<NationalPark, 'points'>>
  >;
};

describe('getCoordinatesFromGeoLocationData unit test cases', () => {
  describe('success test case', () => {
    it('should return coordinates from geographic location data in point order', () => {
      const geoLocationTestData = {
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
        },
      } as const satisfies GeoLocationTestData;

      const result = getCoordinatesFromGeoLocationData(geoLocationTestData);

      expect(result).toEqual([
        {
          lat: 54.35857,
          lon: -0.66999,
        },
        {
          lat: 54.4877,
          lon: -0.6149,
        },
        {
          lat: 52.706,
          lon: 1.409,
        },
      ]);
    });
  });
});
