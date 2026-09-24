import { describe, expect, it } from 'vitest';

import { nationalParks } from '../national-parks/nationalParks.ts';

describe('geoLocationData unit test cases', () => {
  it('should have a unique ID for every national park', () => {
    const nationalParkValues = Object.values(nationalParks);

    const nationalParkIds = nationalParkValues.map(({ id }) => id);

    const uniqueNationalParkIds = new Set(nationalParkIds);

    expect(uniqueNationalParkIds.size).toBe(nationalParkValues.length);
  });
});
