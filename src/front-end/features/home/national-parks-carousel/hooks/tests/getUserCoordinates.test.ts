import { afterEach, describe, expect, it, vi } from 'vitest';

import { getUserCoordinates } from '../useUserLocation.ts';

afterEach(() => vi.unstubAllGlobals());

describe('getUserCoordinates', () => {
  describe('failure test cases', () => {
    it.each([
      { code: 1, expectedError: 'location-permission-not-granted' },
      { code: 2, expectedError: 'location-unavailable' },
      { code: 3, expectedError: 'location-unavailable' },
    ])(
      'maps coordinate error $code to $expectedError',
      ({ code, expectedError }) => {
        const getCurrentPosition = vi.fn<Geolocation['getCurrentPosition']>();

        const setUserLocation = vi.fn();
        vi.stubGlobal('navigator', { geolocation: { getCurrentPosition } });

        getUserCoordinates(setUserLocation);
        const [, onError] = getCurrentPosition.mock.calls[0];

        const error: GeolocationPositionError = {
          code,
          message: 'Position request failed',
          PERMISSION_DENIED: 1,
          POSITION_UNAVAILABLE: 2,
          TIMEOUT: 3,
        };

        onError?.(error);

        expect(setUserLocation).toHaveBeenLastCalledWith({
          userLocationStatus: 'error',
          coordinate: null,
          error: expectedError,
        });
      },
    );
  });
});
