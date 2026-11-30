import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { getUserCoordinates } from '../useUserLocation.ts';
import type { UserLocationState } from '../types/userLocationTypes.ts';

describe('getUserCoordinates', () => {
  const mockGetCurrentPosition = vi.fn<Geolocation['getCurrentPosition']>();

  const mockSetUserLocation = vi.fn<(state: UserLocationState) => void>();

  beforeEach(() => {
    mockGetCurrentPosition.mockReset();
    mockSetUserLocation.mockReset();

    vi.stubGlobal('navigator', {
      geolocation: { getCurrentPosition: mockGetCurrentPosition },
    });
  });

  afterEach(() => vi.unstubAllGlobals());

  describe('success test cases', () => {
    it('should set loading while waiting for the browser to provide coordinates', () => {
      const expectedLoadingState: UserLocationState = {
        userLocationStatus: 'loading',
        coordinate: null,
        error: null,
      };

      getUserCoordinates(mockSetUserLocation);

      const actualPositionTimeoutConfiguration =
        mockGetCurrentPosition.mock.calls[0][2]?.timeout;

      expect(mockGetCurrentPosition).toHaveBeenCalledOnce();
      expect(mockSetUserLocation).toHaveBeenCalledExactlyOnceWith(
        expectedLoadingState,
      );
      expect(actualPositionTimeoutConfiguration).toBe(15_000);
    });

    it('should expose the received latitude and longitude as a successful location', () => {
      const testPosition: GeolocationPosition = {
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

      const expectedSuccessState: UserLocationState = {
        userLocationStatus: 'success',
        coordinate: { lat: 54.5, lon: -2.5 },
        error: null,
      };

      getUserCoordinates(mockSetUserLocation);

      const [onSuccess] = mockGetCurrentPosition.mock.calls[0];

      onSuccess(testPosition);

      expect(mockSetUserLocation).toHaveBeenLastCalledWith(
        expectedSuccessState,
      );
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
        getUserCoordinates(mockSetUserLocation);
        const [, onError] = mockGetCurrentPosition.mock.calls[0];

        const error: GeolocationPositionError = {
          code,
          message: 'Position request failed',
          PERMISSION_DENIED: 1,
          POSITION_UNAVAILABLE: 2,
          TIMEOUT: 3,
        };

        onError?.(error);

        expect(mockSetUserLocation).toHaveBeenLastCalledWith({
          userLocationStatus: 'error',
          coordinate: null,
          error: expectedError,
        });
      },
    );
  });
});
