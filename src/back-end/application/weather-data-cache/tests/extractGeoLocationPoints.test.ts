import { describe, expect, it } from 'vitest';

import { extractGeoLocationPoints } from '../../geo-location-data/extractGeoLocationPoints.ts';
import { geoLocationDataStub } from './testdata/geoLocationTestData.ts';

describe('extractGeoLocationPoints unit test cases', () => {
  describe('success test case', () => {
    it('should extract geographic points in park and point order', () => {
      const result = extractGeoLocationPoints(geoLocationDataStub);

      expect(result).toEqual([
        ...geoLocationDataStub.nationalParks.northYorkMoors.points,
        ...geoLocationDataStub.nationalParks.broads.points,
      ]);
    });
  });
});
