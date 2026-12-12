import { act, cleanup, renderHook, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { useUserLocation } from '../useUserLocation.ts';
import type { UserLocationState } from '../types/userLocationTypes.ts';

describe('useUserLocation', () => {
  const mockGetCurrentPosition = vi.fn<Geolocation['getCurrentPosition']>();

  const mockPermissionsQuery = vi.fn<Permissions['query']>();

  const expectedLoadingState: UserLocationState = {
    userLocationStatus: 'loading',
    coordinate: null,
    error: null,
  };

  const expectedPermissionDeniedState: UserLocationState = {
    userLocationStatus: 'error',
    coordinate: null,
    error: 'location-permission-not-granted',
  };

  const expectedUnavailableState: UserLocationState = {
    userLocationStatus: 'error',
    coordinate: null,
    error: 'location-unavailable',
  };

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

  let testPermissionStatus: PermissionStatus;

  /*
  Simulates changing the browser's location permission and notifying its listeners.
  React processes any resulting state updates inside act before assertions run.
  */
  const simulateLocationPermissionChange = (state: PermissionState): void => {
    act(() => {
      Object.assign(testPermissionStatus, { state });
      testPermissionStatus.dispatchEvent(new Event('change'));
    });
  };

  beforeEach(() => {
    mockGetCurrentPosition.mockReset();
    mockPermissionsQuery.mockReset();

    const initialPermissionState: PermissionState = 'granted';

    testPermissionStatus = Object.assign(new EventTarget(), {
      state: initialPermissionState,
      name: 'geolocation',
      onchange: null,
    });
    mockPermissionsQuery.mockResolvedValue(testPermissionStatus);

    vi.stubGlobal('navigator', {
      geolocation: { getCurrentPosition: mockGetCurrentPosition },
      permissions: { query: mockPermissionsQuery },
    });
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  describe('success test cases', () => {
    it('should allow a browser-cached position up to one minute old on a return visit', async () => {
      const position = { ...testPosition, timestamp: Date.now() };
      mockGetCurrentPosition.mockImplementation((onSuccess) =>
        onSuccess(position),
      );

      const firstVisit = renderHook(() => useUserLocation());
      await waitFor(() =>
        expect(firstVisit.result.current).toEqual(expectedSuccessState),
      );
      firstVisit.unmount();

      const returnVisit = renderHook(() => useUserLocation());
      await waitFor(() =>
        expect(returnVisit.result.current).toEqual(expectedSuccessState),
      );

      expect(mockGetCurrentPosition).toHaveBeenCalledTimes(2);
      const [, , options] = mockGetCurrentPosition.mock.calls[1];
      expect(options?.maximumAge).toBe(60_000);
    });

    it('should return loading initially and the successful location when coordinates arrive', async () => {
      mockGetCurrentPosition.mockImplementation((onSuccess) =>
        onSuccess(testPosition),
      );

      const { result: actualLocation } = renderHook(() => useUserLocation());

      expect(actualLocation.current).toEqual(expectedLoadingState);

      await waitFor(() =>
        expect(actualLocation.current).toEqual(expectedSuccessState),
      );
    });
  });

  describe('failure test cases', () => {
    it('should return a permission-denied state when access is initially blocked', async () => {
      simulateLocationPermissionChange('denied');

      const { result: actualLocation } = renderHook(() => useUserLocation());

      await waitFor(() =>
        expect(actualLocation.current).toEqual(expectedPermissionDeniedState),
      );
    });

    it('should clear successful coordinates when location permission is revoked', async () => {
      mockGetCurrentPosition.mockImplementation((onSuccess) =>
        onSuccess(testPosition),
      );

      const { result: actualLocation } = renderHook(() => useUserLocation());

      await waitFor(() =>
        expect(actualLocation.current).toEqual(expectedSuccessState),
      );

      simulateLocationPermissionChange('denied');

      expect(actualLocation.current).toEqual(expectedPermissionDeniedState);
    });

    it('should leave loading and expose an error when the coordinate request times out', async () => {
      const testPositionError: GeolocationPositionError = {
        code: 3,
        message: 'Position request timed out',
        PERMISSION_DENIED: 1,
        POSITION_UNAVAILABLE: 2,
        TIMEOUT: 3,
      };

      mockGetCurrentPosition.mockImplementation((_onSuccess, onError) => {
        onError?.(testPositionError);
      });

      const { result: actualLocation } = renderHook(() => useUserLocation());

      expect(actualLocation.current).toEqual(expectedLoadingState);

      await waitFor(() =>
        expect(actualLocation.current).toEqual(expectedUnavailableState),
      );
    });

    const permissionQueryFailureTestCases = [
      { failureMode: 'rejects' },
      { failureMode: 'throws' },
    ];

    it.each(permissionQueryFailureTestCases)(
      'should expose the original error when the permission query $failureMode',
      async ({ failureMode }) => {
        const testPermissionQueryError = new Error('Permission query failed');

        mockPermissionsQuery.mockImplementation(() => {
          if (failureMode === 'throws') {
            throw testPermissionQueryError;
          }
          return Promise.reject(testPermissionQueryError);
        });

        const { result: actualLocation } = renderHook(() => useUserLocation());

        await waitFor(() =>
          expect(actualLocation.current.userLocationStatus).toBe('error'),
        );

        expect(actualLocation.current.error).toBe(testPermissionQueryError);
      },
    );

    it('should return an error state when the Permissions API is unavailable', async () => {
      vi.stubGlobal('navigator', {
        geolocation: { getCurrentPosition: mockGetCurrentPosition },
      });

      const { result: actualLocation } = renderHook(() => useUserLocation());

      await waitFor(() =>
        expect(actualLocation.current.userLocationStatus).toBe('error'),
      );

      expect(actualLocation.current.error).toBeInstanceOf(TypeError);
    });

    it('should expose the original error when requesting coordinates throws', async () => {
      const testGeolocationError = new Error('Unexpected geolocation failure');

      mockGetCurrentPosition.mockImplementation(() => {
        throw testGeolocationError;
      });

      const { result: actualLocation } = renderHook(() => useUserLocation());

      await waitFor(() =>
        expect(actualLocation.current.userLocationStatus).toBe('error'),
      );

      expect(actualLocation.current.error).toBe(testGeolocationError);
    });
  });
});
