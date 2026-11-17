import { act, renderHook, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { useUserLocation } from '../useUserLocation.ts';

afterEach(() => vi.unstubAllGlobals());

describe('useUserLocation', () => {
  describe('success test cases', () => {
    it('stays loading until the coordinates arrive and then exposes the successful location', async () => {
      const permissionStatus = Object.assign(new EventTarget(), {
        state: 'granted',
      });

      const getCurrentPosition = vi.fn<Geolocation['getCurrentPosition']>();

      vi.stubGlobal('navigator', {
        geolocation: { getCurrentPosition },
        permissions: { query: vi.fn().mockResolvedValue(permissionStatus) },
      });

      const { result, unmount } = renderHook(() => useUserLocation());

      expect(result.current.userLocationStatus).toBe('loading');
      expect(getCurrentPosition).not.toHaveBeenCalled();

      await waitFor(() => expect(getCurrentPosition).toHaveBeenCalledOnce());
      expect(result.current).toEqual({
        userLocationStatus: 'loading',
        coordinate: null,
        error: null,
      });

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

      act(() => onSuccess(position));

      expect(result.current).toEqual({
        userLocationStatus: 'success',
        coordinate: { lat: 54.5, lon: -2.5 },
        error: null,
      });
      unmount();
    });

    it('removes the permission listener on unmount', async () => {
      const permissionStatus = Object.assign(new EventTarget(), {
        state: 'denied',
      });

      const getCurrentPosition = vi.fn();

      const addEventListener = vi.spyOn(permissionStatus, 'addEventListener');

      vi.stubGlobal('navigator', {
        geolocation: { getCurrentPosition },
        permissions: { query: vi.fn().mockResolvedValue(permissionStatus) },
      });

      const { unmount } = renderHook(() => useUserLocation());

      await waitFor(() => expect(addEventListener).toHaveBeenCalledOnce());

      const options = addEventListener.mock
        .calls[0][2] as AddEventListenerOptions;

      expect(options.signal?.aborted).toBe(false);
      unmount();
      expect(options.signal?.aborted).toBe(true);

      act(() => {
        Object.assign(permissionStatus, { state: 'granted' });
        permissionStatus.dispatchEvent(new Event('change'));
      });

      expect(getCurrentPosition).not.toHaveBeenCalled();
    });

    it('passes an aborted signal when the permission query finishes after unmount', async () => {
      const permissionStatus = Object.assign(new EventTarget(), {
        state: 'granted' as PermissionState,
      });

      const addEventListener = vi.spyOn(permissionStatus, 'addEventListener');
      let resolvePermission!: (status: EventTarget) => void;
      const permissionQuery = new Promise<EventTarget>((resolve) => {
        resolvePermission = resolve;
      });

      vi.stubGlobal('navigator', {
        geolocation: { getCurrentPosition: vi.fn() },
        permissions: { query: vi.fn().mockReturnValue(permissionQuery) },
      });

      const { unmount } = renderHook(() => useUserLocation());
      unmount();

      await act(async () => {
        resolvePermission(permissionStatus);
      });

      expect(addEventListener).toHaveBeenCalledOnce();
      const options = addEventListener.mock
        .calls[0][2] as AddEventListenerOptions;
      expect(options.signal?.aborted).toBe(true);
    });
  });

  describe('failure test cases', () => {
    it('reports unsupported geolocation without querying permissions', () => {
      const query = vi.fn();

      vi.stubGlobal('navigator', { permissions: { query } });

      const { result, unmount } = renderHook(() => useUserLocation());

      expect(result.current).toEqual({
        userLocationStatus: 'error',
        coordinate: null,
        error: 'location-unavailable',
      });
      expect(query).not.toHaveBeenCalled();
      unmount();
    });
  });
});
