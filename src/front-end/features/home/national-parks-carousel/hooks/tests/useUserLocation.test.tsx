import { act, renderHook, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { useUserLocation } from '../useUserLocation.ts';

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('useUserLocation unit test cases', () => {
  describe('success test case', () => {
    it('should return a loading state while coordinates are pending', () => {
      const getCurrentPosition = vi.fn<Geolocation['getCurrentPosition']>();

      vi.stubGlobal('navigator', {
        geolocation: { getCurrentPosition },
      });

      const { result } = renderHook(() => useUserLocation());

      expect(result.current).toEqual({
        userLocationStatus: 'loading',
        coordinate: null,
        error: null,
      });
    });

    it('should return the user coordinates', async () => {
      const coordinates = { lat: 51.507351, lon: -0.127758 };

      const getCurrentPosition = vi.fn((onSuccess: PositionCallback) => {
        onSuccess({
          coords: {
            latitude: coordinates.lat,
            longitude: coordinates.lon,
          },
        } as GeolocationPosition);
      });

      vi.stubGlobal('navigator', {
        geolocation: { getCurrentPosition },
      });

      const { result } = renderHook(() => useUserLocation());

      await waitFor(() => {
        expect(result.current).toEqual({
          userLocationStatus: 'success',
          coordinate: coordinates,
          error: null,
        });
      });

      expect(getCurrentPosition).toHaveBeenCalledTimes(1);
    });
  });

  describe('failure test cases', () => {
    it('should report location unavailable when the geolocation API cannot get coordinates', async () => {
      const getCurrentPosition = vi.fn<Geolocation['getCurrentPosition']>();

      vi.stubGlobal('navigator', {
        geolocation: { getCurrentPosition },
      });

      const { result } = renderHook(() => useUserLocation());

      const positionError = {
        code: 2,
        message: 'Position unavailable',
        PERMISSION_DENIED: 1,
        POSITION_UNAVAILABLE: 2,
        TIMEOUT: 3,
      } as GeolocationPositionError;

      const [, onError] = getCurrentPosition.mock.calls[0];

      act(() => {
        onError?.(positionError);
      });

      await waitFor(() => {
        expect(result.current).toEqual({
          userLocationStatus: 'error',
          coordinate: null,
          error: 'location-unavailable',
        });
      });
    });

    it('should report location permission not granted when access is denied', async () => {
      const getCurrentPosition = vi.fn<Geolocation['getCurrentPosition']>();

      vi.stubGlobal('navigator', {
        geolocation: { getCurrentPosition },
      });

      const { result } = renderHook(() => useUserLocation());

      const permissionError = {
        code: 1,
        message: 'Permission denied',
        PERMISSION_DENIED: 1,
        POSITION_UNAVAILABLE: 2,
        TIMEOUT: 3,
      } as GeolocationPositionError;

      const [, onError] = getCurrentPosition.mock.calls[0];

      act(() => {
        onError?.(permissionError);
      });

      await waitFor(() => {
        expect(result.current).toEqual({
          userLocationStatus: 'error',
          coordinate: null,
          error: 'location-permission-not-granted',
        });
      });
    });

    it('should return the exception when the browser geolocation API is unavailable', async () => {
      vi.stubGlobal('navigator', {});

      const { result } = renderHook(() => useUserLocation());

      await waitFor(() => {
        expect(result.current.userLocationStatus).toBe('error');
      });

      expect(result.current.coordinate).toBeNull();
      expect(result.current.error).toBeInstanceOf(TypeError);
    });

    it('should return an unknown exception thrown by the geolocation API', async () => {
      const unexpectedError = new Error('Unexpected geolocation failure');

      const getCurrentPosition = vi.fn(() => {
        throw unexpectedError;
      });

      vi.stubGlobal('navigator', {
        geolocation: { getCurrentPosition },
      });

      const { result } = renderHook(() => useUserLocation());

      await waitFor(() => {
        expect(result.current).toEqual({
          userLocationStatus: 'error',
          coordinate: null,
          error: unexpectedError,
        });
      });
    });
  });
});
