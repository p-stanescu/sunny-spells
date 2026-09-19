import { describe, expect, it } from 'vitest';

import type { GeoLocationData } from '../../geo-location-data/types/geoLocationDataTypes.ts';
import { extractCoordinates } from '../extractCoordinates.ts';

describe('extractCoordinates unit test cases', () => {
  describe('success test case', () => {
    it('should extract coordinates from geographic location data in park and point order', () => {
      const geoLocationData = {
        nationalParks: {
          northYorkMoors: {
            points: [
              {
                coordinate: {
                  lat: 54.35857,
                  lon: -0.66999,
                },
              },
              {
                coordinate: {
                  lat: 54.4877,
                  lon: -0.6149,
                },
              },
            ],
          },
          broads: {
            points: [
              {
                coordinate: {
                  lat: 52.706,
                  lon: 1.409,
                },
              },
            ],
          },
          exmoor: {
            points: [],
          },
        },
        /*
        The fixture includes only the parks and point properties relevant to
        coordinate extraction. Production data still satisfies GeoLocationData.
        */
      } as unknown as GeoLocationData;

      const result = extractCoordinates(geoLocationData);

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
