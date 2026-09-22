import { describe, expect, it } from 'vitest';

import { extractCoordinates } from '../extractCoordinates.ts';
import { geoLocationDataStub } from './testdata/geoLocationTestData.ts';

describe('extractCoordinates unit test cases', () => {
  describe('success test case', () => {
    it('should extract coordinates from geographic location data in park and point order', () => {
      const result = extractCoordinates(geoLocationDataStub);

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
