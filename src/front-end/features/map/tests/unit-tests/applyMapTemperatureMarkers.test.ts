import { afterEach, describe, expect, it, vi } from 'vitest';
import { applyMapTemperatureMarkers } from '../../temperature-points/applyMapTemperatureMarkers.ts';

describe('applyMapTemperatureMarkers', () => {
  afterEach(() => vi.unstubAllEnvs());

  describe('success test cases', () => {
    const testCases = [
      {
        testParameter: '/',
        expectedResult: `${window.location.origin}/map/temperature-markers/sprite`,
      },
      {
        testParameter: '/sunny-spells/',
        expectedResult: `${window.location.origin}/sunny-spells/map/temperature-markers/sprite`,
      },
    ];

    it.each(testCases)(
      'registers an additional sprite using the application base $testParameter',
      ({ testParameter, expectedResult }) => {
        vi.stubEnv('BASE_URL', testParameter);
        const map = { addSprite: vi.fn() };

        applyMapTemperatureMarkers(map);

        expect(map.addSprite).toHaveBeenCalledExactlyOnceWith(
          'temperatures',
          expectedResult,
        );
      },
    );
  });
});
