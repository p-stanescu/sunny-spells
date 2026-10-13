import { StrictMode } from 'react';
import { act, renderHook, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { useUserLocation } from '../useUserLocation.ts';

afterEach(() => {
  vi.unstubAllGlobals();
});

function positionAt(latitude: number, longitude: number): GeolocationPosition {
  return { coords: { latitude, longitude } } as GeolocationPosition;
}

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
        onSuccess(positionAt(coordinates.lat, coordinates.lon));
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

    it('should get coordinates again when location permission changes', async () => {
      let latitude = 51.507351;
      const getCurrentPosition = vi.fn((onSuccess: PositionCallback) => {
        onSuccess(positionAt(latitude, -0.127758));
      });

      const permissionStatus = new EventTarget() as PermissionStatus;

      const addEventListener = vi.spyOn(permissionStatus, 'addEventListener');

      vi.stubGlobal('navigator', {
        geolocation: { getCurrentPosition },
        permissions: { query: vi.fn().mockResolvedValue(permissionStatus) },
      });

      const { result } = renderHook(() => useUserLocation());

      await waitFor(() => {
        expect(result.current.userLocationStatus).toBe('success');
        expect(addEventListener).toHaveBeenCalled();
      });

      latitude = 52.507351;

      act(() => {
        permissionStatus.dispatchEvent(new Event('change'));
      });

      await waitFor(() => {
        expect(result.current.coordinate).toEqual({
          lat: 52.507351,
          lon: -0.127758,
        });
      });

      expect(getCurrentPosition).toHaveBeenCalledTimes(2);
    });

    it('should ignore coordinates returned after an effect has cleaned up', async () => {
      const getCurrentPosition = vi.fn<Geolocation['getCurrentPosition']>();

      vi.stubGlobal('navigator', {
        geolocation: { getCurrentPosition },
      });

      const { result } = renderHook(() => useUserLocation(), {
        wrapper: StrictMode,
      });

      expect(getCurrentPosition).toHaveBeenCalledTimes(2);

      const [onFirstSuccess] = getCurrentPosition.mock.calls[0];

      const [onSecondSuccess] = getCurrentPosition.mock.calls[1];

      await act(async () => {
        onSecondSuccess(positionAt(52.507351, -0.127758));
      });

      await act(async () => {
        onFirstSuccess(positionAt(51.507351, -0.127758));
      });

      expect(result.current.coordinate).toEqual({
        lat: 52.507351,
        lon: -0.127758,
      });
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

    it('should stop requesting coordinates after the hook unmounts', async () => {
      const getCurrentPosition = vi.fn<Geolocation['getCurrentPosition']>();

      const permissionStatus = new EventTarget() as PermissionStatus;

      const addEventListener = vi.spyOn(permissionStatus, 'addEventListener');

      vi.stubGlobal('navigator', {
        geolocation: { getCurrentPosition },
        permissions: { query: vi.fn().mockResolvedValue(permissionStatus) },
      });

      const { unmount } = renderHook(() => useUserLocation());

      await waitFor(() => {
        expect(addEventListener).toHaveBeenCalled();
      });

      unmount();
      permissionStatus.dispatchEvent(new Event('change'));

      expect(getCurrentPosition).toHaveBeenCalledTimes(1);
    });

    it('should not listen when the permission query finishes after unmounting', async () => {
      const getCurrentPosition = vi.fn<Geolocation['getCurrentPosition']>();

      const permissionStatus = new EventTarget() as PermissionStatus;

      let resolvePermissionQuery!: (status: PermissionStatus) => void;

      const permissionQuery = new Promise<PermissionStatus>((resolve) => {
        resolvePermissionQuery = resolve;
      });

      vi.stubGlobal('navigator', {
        geolocation: { getCurrentPosition },
        permissions: { query: vi.fn().mockReturnValue(permissionQuery) },
      });

      const { unmount } = renderHook(() => useUserLocation());

      unmount();

      await act(async () => {
        resolvePermissionQuery(permissionStatus);
        await permissionQuery;
      });

      permissionStatus.dispatchEvent(new Event('change'));

      expect(getCurrentPosition).toHaveBeenCalledTimes(1);
    });
  });
});
