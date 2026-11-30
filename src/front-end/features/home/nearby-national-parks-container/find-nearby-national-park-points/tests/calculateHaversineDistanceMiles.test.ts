import { describe, expect, it } from 'vitest';

import { calculateHaversineDistanceMiles } from '../calculateHaversineDistanceMiles.ts';

describe('calculateHaversineDistanceMiles', () => {
  it('returns zero for matching coordinates', () => {
    const coordinate = {
      lat: 51.507351,
      lon: -0.127758,
    };

    expect(calculateHaversineDistanceMiles(coordinate, coordinate)).toBe(0);
  });

  it('calculates the distance between London and Paris', () => {
    const london = {
      lat: 51.507351,
      lon: -0.127758,
    };

    const paris = {
      lat: 48.8566,
      lon: 2.3522,
    };

    expect(calculateHaversineDistanceMiles(london, paris)).toBeCloseTo(
      213.48,
      1,
    );
  });
});
