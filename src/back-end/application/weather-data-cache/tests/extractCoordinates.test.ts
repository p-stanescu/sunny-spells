import { describe, expect, it } from 'vitest';

import { extractGeoLocationPoints } from '../../geo-location-data/extractGeoLocationPoints.ts';
import { geoLocationData } from '../../geo-location-data/geoLocationData.ts';
import { extractCoordinates } from '../extractCoordinates.ts';

describe('extractCoordinates unit test cases', () => {
  describe('success test case', () => {
    it('should extract coordinates from all authored geographic locations in park and point order', () => {
      const geoLocationPoints = extractGeoLocationPoints(geoLocationData);

      const expectedCoordinates = geoLocationPoints.map(
        (geoLocationPoint) => geoLocationPoint.coordinate,
      );

      const result = extractCoordinates(geoLocationData);

      expect(result).toEqual(expectedCoordinates);
    });
  });
});
