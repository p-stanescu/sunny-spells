import { describe, expect, it } from 'vitest';

import { nationalParkIds, nationalParkKeys } from '../geoLocationDataValues.ts';

describe('geoLocationDataValues unit test cases', () => {
  it('should have a unique ID for every national park key', () => {
    const uniqueNationalParkIds = new Set(nationalParkIds);

    expect(uniqueNationalParkIds.size).toBe(nationalParkKeys.length);
  });
});
