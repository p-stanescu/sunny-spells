import { describe, expect, it } from 'vitest';

import type { GeoLocationWeatherData } from '../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { hasBoundary } from '../../utilities/hasBoundary.ts';

const boundary = {
  type: 'Polygon',
  coordinates: [
    [
      [-1.3, 54.3],
      [-0.4, 54.3],
      [-0.4, 53.9],
      [-1.3, 54.3],
    ],
  ],
} as const;

describe('hasBoundary', () => {
  it('returns true when a national park has a boundary', () => {
    const park = createPark({
      boundary,
    });

    expect(hasBoundary(park)).toBe(true);
  });

  it('returns false when a national park has no boundary', () => {
    expect(hasBoundary(createPark())).toBe(false);
  });
});

function createPark(
  overrides: Partial<GeoLocationWeatherData['nationalParks'][string]> = {},
): GeoLocationWeatherData['nationalParks'][string] {
  return {
    id: 'north-york-moors',
    name: 'North York Moors',
    designation: 'national-park',
    points: [],
    ...overrides,
  };
}
