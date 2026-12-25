import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { getUserCoordinates } from '../getUserCoordinates.ts';
import { testPosition } from './testPosition.ts';

describe('getUserCoordinates', () => {
  const getCurrentPosition = vi.fn<Geolocation['getCurrentPosition']>();

  beforeEach(() => {
    vi.stubGlobal('navigator', { geolocation: { getCurrentPosition } });
  });

  afterEach(() => {
    vi.clearAllMocks();
    vi.unstubAllGlobals();
  });

  describe('coordinate requests', () => {
    it('returns latitude and longitude from the browser position', async () => {
      const result = getUserCoordinates();

      const [onSuccess, , options] = getCurrentPosition.mock.calls[0];

      onSuccess(testPosition);

      expect(options).toMatchObject({ maximumAge: 60_000, timeout: 10_000 });
      await expect(result).resolves.toEqual({
        status: 'success',
        coordinate: { lat: 54.5, lon: -2.5 },
      });
    });
  });

  describe('coordinate errors', () => {
    it.each([
      { code: 1, expectedError: 'location-permission-denied' },
      { code: 2, expectedError: 'location-unavailable' },
      { code: 3, expectedError: 'location-unavailable' },
    ])(
      'maps coordinate error $code to $expectedError',
      async ({ code, expectedError }) => {
        const result = getUserCoordinates();

        const [, onError] = getCurrentPosition.mock.calls[0];

        onError?.({
          code,
          message: 'Position request failed',
          PERMISSION_DENIED: 1,
          POSITION_UNAVAILABLE: 2,
          TIMEOUT: 3,
        });

        await expect(result).resolves.toEqual({
          status: 'error',
          error: expectedError,
        });
      },
    );

    it('reports an unavailable location when geolocation is missing', async () => {
      vi.stubGlobal('navigator', {});

      await expect(getUserCoordinates()).resolves.toEqual({
        status: 'error',
        error: 'location-unavailable',
      });
    });
  });
});
