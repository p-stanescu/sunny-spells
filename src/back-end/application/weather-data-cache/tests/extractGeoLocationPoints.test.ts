import { describe, expect, it } from 'vitest';

import { extractGeoLocationPoints } from '../../geo-location-data/extractGeoLocationPoints.ts';
import { geoLocationData } from '../../geo-location-data/geoLocationData.ts';

describe('extractGeoLocationPoints unit test cases', () => {
  describe('success test case', () => {
    it('should extract all authored geographic points in park and point order', () => {
      const result = extractGeoLocationPoints(geoLocationData);

      const firstNationalPark = geoLocationData.nationalParks.bannauBrycheiniog;

      const secondNationalPark = geoLocationData.nationalParks.broads;

      const geoLocationPointCount = Object.values(
        geoLocationData.nationalParks,
      ).reduce(
        (pointCount, nationalPark) => pointCount + nationalPark.points.length,
        0,
      );

      expect(result).toHaveLength(geoLocationPointCount);

      expect(result.slice(0, firstNationalPark.points.length)).toEqual(
        firstNationalPark.points,
      );

      expect(result[firstNationalPark.points.length]).toBe(
        secondNationalPark.points[0],
      );
    });
  });
});
