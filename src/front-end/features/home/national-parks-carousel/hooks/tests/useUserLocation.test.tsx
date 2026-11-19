import { act, renderHook, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { useUserLocation } from '../useUserLocation.ts';

afterEach(() => vi.unstubAllGlobals());

const createPermissionStatus = (state: PermissionState): PermissionStatus =>
  Object.assign(new EventTarget(), {
    state,
    name: 'geolocation',
    onchange: null,
  });

const userPosition: GeolocationPosition = {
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

describe('useUserLocation success test cases', () => {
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

    act(() => onSuccess(userPosition));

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

describe('useUserLocation failure test cases: availability and permission changes', () => {
  it('reports unsupported geolocation without querying permissions', () => {
    const query = vi.fn<Permissions['query']>();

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

  it('reports initially denied permission without requesting coordinates', async () => {
    const permissionStatus = createPermissionStatus('denied');

    const getCurrentPosition = vi.fn<Geolocation['getCurrentPosition']>();

    vi.stubGlobal('navigator', {
      geolocation: { getCurrentPosition },
      permissions: {
        query: vi
          .fn<Permissions['query']>()
          .mockResolvedValue(permissionStatus),
      },
    });

    const { result, unmount } = renderHook(() => useUserLocation());

    await waitFor(() =>
      expect(result.current).toEqual({
        userLocationStatus: 'error',
        coordinate: null,
        error: 'location-permission-not-granted',
      }),
    );
    expect(getCurrentPosition).not.toHaveBeenCalled();
    unmount();
  });

  it('reports a rejected permission prompt without requesting coordinates again', async () => {
    const permissionStatus = createPermissionStatus('prompt');

    const getCurrentPosition = vi.fn<Geolocation['getCurrentPosition']>();

    vi.stubGlobal('navigator', {
      geolocation: { getCurrentPosition },
      permissions: {
        query: vi
          .fn<Permissions['query']>()
          .mockResolvedValue(permissionStatus),
      },
    });

    const { result, unmount } = renderHook(() => useUserLocation());
    await waitFor(() => expect(getCurrentPosition).toHaveBeenCalledOnce());
    expect(result.current.userLocationStatus).toBe('loading');

    act(() => {
      Object.assign(permissionStatus, { state: 'denied' });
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

  it('clears successful coordinates when location permission is revoked', async () => {
    const permissionStatus = createPermissionStatus('granted');

    const getCurrentPosition = vi.fn<Geolocation['getCurrentPosition']>();

    vi.stubGlobal('navigator', {
      geolocation: { getCurrentPosition },
      permissions: {
        query: vi
          .fn<Permissions['query']>()
          .mockResolvedValue(permissionStatus),
      },
    });

    const { result, unmount } = renderHook(() => useUserLocation());
    await waitFor(() => expect(getCurrentPosition).toHaveBeenCalledOnce());
    const [onSuccess] = getCurrentPosition.mock.calls[0];
    act(() => onSuccess(userPosition));
    expect(result.current.coordinate).toEqual({ lat: 54.5, lon: -2.5 });

    act(() => {
      Object.assign(permissionStatus, { state: 'denied' });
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
});

describe('useUserLocation failure test cases: browser API errors', () => {
  const coordinateFailureCases = [
    {
      description: 'permission denied',
      testParameter: 1,
      expectedResult: 'location-permission-not-granted',
    },
    {
      description: 'position unavailable',
      testParameter: 2,
      expectedResult: 'location-unavailable',
    },
    {
      description: 'request timed out',
      testParameter: 3,
      expectedResult: 'location-unavailable',
    },
  ];

  it.each(coordinateFailureCases)(
    'reports $description from the coordinate request',
    async ({ description, testParameter, expectedResult }) => {
      const permissionStatus = createPermissionStatus('granted');

      const getCurrentPosition = vi.fn<Geolocation['getCurrentPosition']>();

      vi.stubGlobal('navigator', {
        geolocation: { getCurrentPosition },
        permissions: {
          query: vi
            .fn<Permissions['query']>()
            .mockResolvedValue(permissionStatus),
        },
      });

      const { result, unmount } = renderHook(() => useUserLocation());
      await waitFor(() => expect(getCurrentPosition).toHaveBeenCalledOnce());
      expect(result.current.userLocationStatus).toBe('loading');

      const [, onError] = getCurrentPosition.mock.calls[0];

      const positionError: GeolocationPositionError = {
        code: testParameter,
        message: description,
        PERMISSION_DENIED: 1,
        POSITION_UNAVAILABLE: 2,
        TIMEOUT: 3,
      };

      act(() => onError?.(positionError));

      expect(result.current).toEqual({
        userLocationStatus: 'error',
        coordinate: null,
        error: expectedResult,
      });
      unmount();
    },
  );

  it.each(['rejects', 'throws'])(
    'reports the original error when the permission query %s',
    async (failureMode) => {
      const error = new Error('Permission query failed');

      const getCurrentPosition = vi.fn<Geolocation['getCurrentPosition']>();

      const query = vi.fn<Permissions['query']>();

      if (failureMode === 'rejects') {
        query.mockRejectedValue(error);
      } else {
        query.mockImplementation(() => {
          throw error;
        });
      }

      vi.stubGlobal('navigator', {
        geolocation: { getCurrentPosition },
        permissions: { query },
      });

      const { result, unmount } = renderHook(() => useUserLocation());

      await waitFor(() =>
        expect(result.current).toEqual({
          userLocationStatus: 'error',
          coordinate: null,
          error,
        }),
      );
      expect(result.current.error).toBe(error);
      expect(getCurrentPosition).not.toHaveBeenCalled();
      unmount();
    },
  );

  it('reports an unavailable Permissions API without requesting coordinates', async () => {
    const getCurrentPosition = vi.fn<Geolocation['getCurrentPosition']>();
    vi.stubGlobal('navigator', { geolocation: { getCurrentPosition } });

    const { result, unmount } = renderHook(() => useUserLocation());

    await waitFor(() =>
      expect(result.current).toEqual({
        userLocationStatus: 'error',
        coordinate: null,
        error: expect.any(TypeError),
      }),
    );
    expect(getCurrentPosition).not.toHaveBeenCalled();
    unmount();
  });

  it('reports the original error when requesting coordinates throws', async () => {
    const permissionStatus = createPermissionStatus('granted');

    const error = new Error('Unexpected geolocation failure');

    const getCurrentPosition = vi.fn<Geolocation['getCurrentPosition']>(() => {
      throw error;
    });

    vi.stubGlobal('navigator', {
      geolocation: { getCurrentPosition },
      permissions: {
        query: vi
          .fn<Permissions['query']>()
          .mockResolvedValue(permissionStatus),
      },
    });

    const { result, unmount } = renderHook(() => useUserLocation());

    await waitFor(() =>
      expect(result.current).toEqual({
        userLocationStatus: 'error',
        coordinate: null,
        error,
      }),
    );
    expect(result.current.error).toBe(error);
    expect(getCurrentPosition).toHaveBeenCalledOnce();
    unmount();
  });
});
