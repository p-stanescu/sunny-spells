import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { getUserCoordinates } from '../getUserCoordinates.ts';
import type { UserLocationState } from '../types/userLocationTypes.ts';
import { testPosition } from './testPosition.ts';

describe('getUserCoordinates', () => {
  const getCurrentPosition = vi.fn<Geolocation['getCurrentPosition']>();

  const setUserLocation = vi.fn<(state: UserLocationState) => void>();

  beforeEach(() => {
    vi.stubGlobal('navigator', { geolocation: { getCurrentPosition } });
  });

  afterEach(() => {
    vi.clearAllMocks();
    vi.unstubAllGlobals();
  });

  describe('coordinate requests', () => {
    it('allows a one-minute cached position and waits up to 15 seconds', () => {
      getUserCoordinates(setUserLocation);

      expect(getCurrentPosition).toHaveBeenCalledOnce();
      const [, , options] = getCurrentPosition.mock.calls[0];
      expect(options).toMatchObject({ maximumAge: 60_000, timeout: 15_000 });
      expect(setUserLocation).toHaveBeenCalledExactlyOnceWith({
        userLocationStatus: 'loading',
        coordinate: null,
        error: null,
      });
    });

    it('converts the browser position to latitude and longitude', () => {
      getUserCoordinates(setUserLocation);
      const [onSuccess] = getCurrentPosition.mock.calls[0];

      onSuccess(testPosition);

      expect(setUserLocation).toHaveBeenLastCalledWith({
        userLocationStatus: 'success',
        coordinate: { lat: 54.5, lon: -2.5 },
        error: null,
      });
    });
  });

  describe('coordinate errors', () => {
    it.each([
      { code: 1, expectedError: 'location-permission-not-granted' },
      { code: 2, expectedError: 'location-unavailable' },
      { code: 3, expectedError: 'location-unavailable' },
    ])(
      'maps coordinate error $code to $expectedError',
      ({ code, expectedError }) => {
        getUserCoordinates(setUserLocation);
        const [, onError] = getCurrentPosition.mock.calls[0];

        onError?.({
          code,
          message: 'Position request failed',
          PERMISSION_DENIED: 1,
          POSITION_UNAVAILABLE: 2,
          TIMEOUT: 3,
        });

        expect(setUserLocation).toHaveBeenLastCalledWith({
          userLocationStatus: 'error',
          coordinate: null,
          error: expectedError,
        });
      },
    );
  });
});
