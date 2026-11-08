import { act, renderHook, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { useUserLocation } from '../useUserLocation.ts';

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('useUserLocation: success test cases', () => {
  it('keeps the original coordinate request when the user accepts the permission prompt', async () => {
    const permissionStatus = Object.assign(new EventTarget(), {
      state: 'prompt' as PermissionState,
    });

    const getCurrentPosition = vi.fn<Geolocation['getCurrentPosition']>();

    vi.stubGlobal('navigator', {
      geolocation: { getCurrentPosition },
      permissions: { query: vi.fn().mockResolvedValue(permissionStatus) },
    });

    const { unmount } = renderHook(() => useUserLocation());

    await waitFor(() => expect(getCurrentPosition).toHaveBeenCalledOnce());
    expect(getCurrentPosition.mock.calls[0][2]).toEqual({ timeout: 15_000 });

    act(() => {
      permissionStatus.state = 'granted';
      permissionStatus.dispatchEvent(new Event('change'));
    });

    expect(getCurrentPosition).toHaveBeenCalledOnce();
    unmount();
  });

  it('returns coordinates after permission changes from denied to granted', async () => {
    const permissionStatus = Object.assign(new EventTarget(), {
      state: 'denied' as PermissionState,
    });

    const getCurrentPosition = vi.fn<Geolocation['getCurrentPosition']>();

    vi.stubGlobal('navigator', {
      geolocation: { getCurrentPosition },
      permissions: { query: vi.fn().mockResolvedValue(permissionStatus) },
    });

    const { result, unmount } = renderHook(() => useUserLocation());

    await waitFor(() =>
      expect(result.current.error).toBe('location-permission-not-granted'),
    );
    expect(getCurrentPosition).not.toHaveBeenCalled();

    act(() => {
      permissionStatus.state = 'granted';
      permissionStatus.dispatchEvent(new Event('change'));
    });

    expect(result.current).toEqual({
      userLocationStatus: 'loading',
      coordinate: null,
      error: null,
    });
    expect(getCurrentPosition).toHaveBeenCalledOnce();

    const [onSuccess] = getCurrentPosition.mock.calls[0];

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
});

describe('useUserLocation: failure test cases', () => {
  it('reports a failed permission query', async () => {
    const error = new Error('Permission query failed');

    vi.stubGlobal('navigator', {
      geolocation: {},
      permissions: { query: vi.fn().mockRejectedValue(error) },
    });

    const { result } = renderHook(() => useUserLocation());

    await waitFor(() =>
      expect(result.current).toEqual({
        userLocationStatus: 'error',
        coordinate: null,
        error,
      }),
    );
  });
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

  it('reports an exception thrown by the initial coordinate request', async () => {
    const error = new Error('Unexpected geolocation failure');

    const permissionStatus = Object.assign(new EventTarget(), {
      state: 'granted' as PermissionState,
    });

    const getCurrentPosition = vi.fn(() => {
      throw error;
    });

    vi.stubGlobal('navigator', {
      geolocation: { getCurrentPosition },
      permissions: { query: vi.fn().mockResolvedValue(permissionStatus) },
    });

    const { result, unmount } = renderHook(() => useUserLocation());

    await waitFor(() =>
      expect(result.current).toEqual({
        userLocationStatus: 'error',
        coordinate: null,
        error,
      }),
    );
    unmount();
  });

  it.each([
    { code: 1, expectedError: 'location-permission-not-granted' },
    { code: 2, expectedError: 'location-unavailable' },
    { code: 3, expectedError: 'location-unavailable' },
  ])(
    'reports $expectedError for coordinate error $code',
    async ({ code, expectedError }) => {
      const permissionStatus = Object.assign(new EventTarget(), {
        state: 'granted' as PermissionState,
      });

      const getCurrentPosition = vi.fn<Geolocation['getCurrentPosition']>();

      vi.stubGlobal('navigator', {
        geolocation: { getCurrentPosition },
        permissions: { query: vi.fn().mockResolvedValue(permissionStatus) },
      });

      const { result, unmount } = renderHook(() => useUserLocation());

      await waitFor(() => expect(getCurrentPosition).toHaveBeenCalledOnce());

      const [, onError] = getCurrentPosition.mock.calls[0];

      const positionError: GeolocationPositionError = {
        code,
        message: 'Coordinate request failed',
        PERMISSION_DENIED: 1,
        POSITION_UNAVAILABLE: 2,
        TIMEOUT: 3,
      };

      act(() => onError?.(positionError));

      expect(result.current).toEqual({
        userLocationStatus: 'error',
        coordinate: null,
        error: expectedError,
      });
      unmount();
    },
  );
});

describe('useUserLocation: subscription lifecycle test cases', () => {
  it('fetches when granted and does not fetch again when permission is denied', async () => {
    const permissionStatus = Object.assign(new EventTarget(), {
      state: 'granted' as PermissionState,
    });

    const addEventListener = vi.spyOn(permissionStatus, 'addEventListener');

    const getCurrentPosition = vi.fn();

    vi.stubGlobal('navigator', {
      geolocation: { getCurrentPosition },
      permissions: { query: vi.fn().mockResolvedValue(permissionStatus) },
    });

    const { result, unmount } = renderHook(() => useUserLocation());

    await waitFor(() => expect(addEventListener).toHaveBeenCalledOnce());
    expect(getCurrentPosition).toHaveBeenCalledOnce();

    expect(result.current).toEqual({
      userLocationStatus: 'loading',
      coordinate: null,
      error: null,
    });

    act(() => {
      permissionStatus.state = 'denied';
      permissionStatus.dispatchEvent(new Event('change'));
    });

    expect(result.current).toEqual({
      userLocationStatus: 'error',
      coordinate: null,
      error: 'location-permission-not-granted',
    });
    expect(getCurrentPosition).toHaveBeenCalledOnce();
    unmount();
  });

  it('aborts the listener on unmount', async () => {
    const permissionStatus = Object.assign(new EventTarget(), {
      state: 'granted',
    });

    const addEventListener = vi.spyOn(permissionStatus, 'addEventListener');

    vi.stubGlobal('navigator', {
      geolocation: { getCurrentPosition: vi.fn() },
      permissions: { query: vi.fn().mockResolvedValue(permissionStatus) },
    });

    const { unmount } = renderHook(() => useUserLocation());

    await waitFor(() => expect(addEventListener).toHaveBeenCalledOnce());

    const options = addEventListener.mock
      .calls[0][2] as AddEventListenerOptions;

    expect(options.signal?.aborted).toBe(false);
    unmount();
    expect(options.signal?.aborted).toBe(true);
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

