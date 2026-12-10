import { describe, expect, it } from 'vitest';

import { formatCoordinatesForQueryParameters } from '../formatCoordinatesForQueryParameters.ts';

describe('formatCoordinatesForQueryParameters unit test cases', () => {
  describe('success test case', () => {
    it('should format ordered latitude and longitude query parameters', () => {
      const result = formatCoordinatesForQueryParameters([
        { lat: 54.35857, lon: -0.66999 },
        { lat: 52.706, lon: 1.409 },
      ]);

      expect(result).toEqual({
        latitude: '54.35857,52.706',
        longitude: '-0.66999,1.409',
      });
    });
  });
});
