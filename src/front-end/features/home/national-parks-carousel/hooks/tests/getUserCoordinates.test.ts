import { afterEach, describe, expect, it, vi } from 'vitest';

import { getUserCoordinates } from '../useUserLocation.ts';

afterEach(() => vi.unstubAllGlobals());

describe('getUserCoordinates', () => {
  describe('success test cases', () => {
    it('starts loading with a 15-second timeout and maps the returned coordinates', () => {
      const getCurrentPosition = vi.fn<Geolocation['getCurrentPosition']>();

      const setUserLocation = vi.fn();
      vi.stubGlobal('navigator', { geolocation: { getCurrentPosition } });

      getUserCoordinates(setUserLocation);

      expect(setUserLocation).toHaveBeenCalledExactlyOnceWith({
        userLocationStatus: 'loading',
        coordinate: null,
        error: null,
      });
      expect(getCurrentPosition).toHaveBeenCalledOnce();
      const [onSuccess, , options] = getCurrentPosition.mock.calls[0];
      expect(options).toEqual({ timeout: 15_000 });
      const position: GeolocationPosition = {
        coords: {
          latitude: 54.5,
          longitude: -2.5,
          accuracy: 10,
          altitude: null,
          altitudeAccuracy: null,
          heading: null,
          speed: null,
          toJSON: () => ({}),
        },
        timestamp: 0,
        toJSON: () => ({}),
      };

      onSuccess(position);

      expect(setUserLocation).toHaveBeenLastCalledWith({
        userLocationStatus: 'success',
        coordinate: { lat: 54.5, lon: -2.5 },
        error: null,
      });
    });
  });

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
