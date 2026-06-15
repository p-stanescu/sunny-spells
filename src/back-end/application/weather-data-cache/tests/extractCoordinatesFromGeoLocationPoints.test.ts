import { describe, expect, it } from 'vitest';

import { extractCoordinatesFromGeoLocationPoints } from '../extractCoordinatesFromGeoLocationPoints.ts';

describe('extractCoordinatesFromGeoLocationPoints unit test cases', () => {
  describe('success test case', () => {
    it('should extract coordinates from geographic location points in point order', () => {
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

      const result = extractCoordinatesFromGeoLocationPoints(geoLocationPoints);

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
