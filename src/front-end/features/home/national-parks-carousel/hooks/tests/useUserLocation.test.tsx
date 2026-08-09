import { act, renderHook, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import {
  checkDeviceSupportsLocation,
  checkUserLocationPermission,
  fetchUserLocationCoordinates,
  useUserLocation,
} from '../useUserLocation.ts';

class FakePermissionStatus extends EventTarget {
  state: PermissionState;

  onchange: ((this: PermissionStatus, event: Event) => unknown) | null = null;

  constructor(state: PermissionState) {
    super();
    this.state = state;
  }
}

const USER_POSITION: GeolocationPosition = {
  coords: {
    accuracy: 10,
    altitude: null,
    altitudeAccuracy: null,
    heading: null,
    latitude: 51.507351,
    longitude: -0.127758,
    speed: null,
    toJSON() {
      return {
        accuracy: this.accuracy,
        altitude: this.altitude,
        altitudeAccuracy: this.altitudeAccuracy,
        heading: this.heading,
        latitude: this.latitude,
        longitude: this.longitude,
        speed: this.speed,
      };
    },
  },
  timestamp: 1,
  toJSON() {
    return {
      coords: this.coords.toJSON(),
      timestamp: this.timestamp,
    };
  },
};

const POSITION_UNAVAILABLE_ERROR: GeolocationPositionError = {
  code: 2,
  message: 'Position unavailable',
  PERMISSION_DENIED: 1,
  POSITION_UNAVAILABLE: 2,
  TIMEOUT: 3,
};

function installNavigator({
  getCurrentPosition,
  permissionStatus,
  queryPermission,
}: {
  getCurrentPosition: Geolocation['getCurrentPosition'];
  permissionStatus?: FakePermissionStatus;
  queryPermission?: Permissions['query'];
}): {
  permissionStatus: FakePermissionStatus;
  queryPermission: ReturnType<typeof vi.fn>;
  watchPosition: ReturnType<typeof vi.fn>;
} {
  const installedPermissionStatus =
    permissionStatus || new FakePermissionStatus('granted');

  const installedQueryPermission = vi.fn(
    queryPermission ||
      (async () => {
        return installedPermissionStatus;
      }),
  );

  const watchPosition = vi.fn();

  vi.stubGlobal('navigator', {
    geolocation: {
      clearWatch: vi.fn(),
      getCurrentPosition,
      watchPosition,
    },
    permissions: {
      query: installedQueryPermission,
    },
  });

  return {
    permissionStatus: installedPermissionStatus,
    queryPermission: installedQueryPermission,
    watchPosition,
  };
}

function createSuccessfulPositionRequest(): Geolocation['getCurrentPosition'] {
  return vi.fn((success: PositionCallback) => {
    success(USER_POSITION);
  });
}

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('location checks', () => {
  it('reports that device location is unsupported', () => {
    vi.stubGlobal('navigator', {
      geolocation: undefined,
    });

    expect(checkDeviceSupportsLocation()).toEqual({
      ok: false,
      error: 'device-location-unsupported',
    });
  });

  it('reports that device location is supported', () => {
    installNavigator({
      getCurrentPosition: createSuccessfulPositionRequest(),
    });

    expect(checkDeviceSupportsLocation()).toEqual({
      ok: true,
      value: true,
    });
  });

  it('reports granted location permission', async () => {
    installNavigator({
      getCurrentPosition: createSuccessfulPositionRequest(),
    });

    await expect(checkUserLocationPermission()).resolves.toEqual({
      ok: true,
      value: true,
    });
  });

  it('allows the browser to request location permission', async () => {
    installNavigator({
      getCurrentPosition: createSuccessfulPositionRequest(),
      permissionStatus: new FakePermissionStatus('prompt'),
    });

    await expect(checkUserLocationPermission()).resolves.toEqual({
      ok: true,
      value: true,
    });
  });

  it('reports location permission that has not been granted', async () => {
    installNavigator({
      getCurrentPosition: createSuccessfulPositionRequest(),
      permissionStatus: new FakePermissionStatus('denied'),
    });

    await expect(checkUserLocationPermission()).resolves.toEqual({
      ok: false,
      error: 'location-permission-not-granted',
    });
  });

  it('reports a failed permission query as permission not granted', async () => {
    installNavigator({
      getCurrentPosition: createSuccessfulPositionRequest(),
      queryPermission: async () => {
        throw new Error('Permission query failed');
      },
    });

    await expect(checkUserLocationPermission()).resolves.toEqual({
      ok: false,
      error: 'location-permission-not-granted',
    });
  });
});

describe('fetchUserLocationCoordinates', () => {
  it('returns the current coordinates', async () => {
    installNavigator({
      getCurrentPosition: createSuccessfulPositionRequest(),
    });

    await expect(fetchUserLocationCoordinates()).resolves.toEqual({
      ok: true,
      value: {
        lat: 51.507351,
        lon: -0.127758,
      },
    });
  });

  it('returns the coordinate-fetch error', async () => {
    const getCurrentPosition = vi.fn(
      (_success: PositionCallback, error: PositionErrorCallback) => {
        error(POSITION_UNAVAILABLE_ERROR);
      },
    );

    installNavigator({ getCurrentPosition });

    await expect(fetchUserLocationCoordinates()).resolves.toEqual({
      ok: false,
      error: 'user-coordinates-fetch-failed',
    });
  });
});

describe('useUserLocation', () => {
  it('starts in the loading state', () => {
    const pendingPermission = new Promise<PermissionStatus>(() => undefined);

    installNavigator({
      getCurrentPosition: createSuccessfulPositionRequest(),
      queryPermission: async () => pendingPermission,
    });

    const { result } = renderHook(() => useUserLocation());

    expect(result.current).toEqual({
      coordinate: null,
      isLoadingUserLocation: true,
      isUserLocationError: null,
    });
  });

  it('returns the unsupported error when device location is unavailable', async () => {
    const permissionStatus = new FakePermissionStatus('granted');

    vi.stubGlobal('navigator', {
      geolocation: undefined,
      permissions: {
        query: vi.fn(async () => permissionStatus),
      },
    });

    const { result } = renderHook(() => useUserLocation());

    await waitFor(() => {
      expect(result.current).toEqual({
        coordinate: null,
        isLoadingUserLocation: false,
        isUserLocationError: 'device-location-unsupported',
      });
    });
  });

  it('returns the permission error without requesting coordinates', async () => {
    const getCurrentPosition = createSuccessfulPositionRequest();

    installNavigator({
      getCurrentPosition,
      permissionStatus: new FakePermissionStatus('denied'),
    });

    const { result } = renderHook(() => useUserLocation());

    await waitFor(() => {
      expect(result.current).toEqual({
        coordinate: null,
        isLoadingUserLocation: false,
        isUserLocationError: 'location-permission-not-granted',
      });
    });

    expect(getCurrentPosition).not.toHaveBeenCalled();
  });

  it('returns the current user coordinates', async () => {
    const getCurrentPosition = createSuccessfulPositionRequest();

    const { watchPosition } = installNavigator({ getCurrentPosition });

    const { result } = renderHook(() => useUserLocation());

    await waitFor(() => {
      expect(result.current).toEqual({
        coordinate: {
          lat: 51.507351,
          lon: -0.127758,
        },
        isLoadingUserLocation: false,
        isUserLocationError: null,
      });
    });

    expect(getCurrentPosition).toHaveBeenCalledTimes(1);
    expect(watchPosition).not.toHaveBeenCalled();
  });

  it('requests coordinates when location permission requires a prompt', async () => {
    const getCurrentPosition = createSuccessfulPositionRequest();

    installNavigator({
      getCurrentPosition,
      permissionStatus: new FakePermissionStatus('prompt'),
    });

    const { result } = renderHook(() => useUserLocation());

    await waitFor(() => {
      expect(result.current.coordinate).toEqual({
        lat: 51.507351,
        lon: -0.127758,
      });
    });

    expect(getCurrentPosition).toHaveBeenCalledTimes(1);
  });

  it('returns an error when coordinates cannot be fetched', async () => {
    const getCurrentPosition = vi.fn(
      (_success: PositionCallback, error: PositionErrorCallback) => {
        error(POSITION_UNAVAILABLE_ERROR);
      },
    );

    installNavigator({ getCurrentPosition });

    const { result } = renderHook(() => useUserLocation());

    await waitFor(() => {
      expect(result.current).toEqual({
        coordinate: null,
        isLoadingUserLocation: false,
        isUserLocationError: 'user-coordinates-fetch-failed',
      });
    });
  });

  it('requests the location again after permission is granted', async () => {
    const permissionStatus = new FakePermissionStatus('denied');

    const getCurrentPosition = createSuccessfulPositionRequest();

    installNavigator({
      getCurrentPosition,
      permissionStatus,
    });

    const { result } = renderHook(() => useUserLocation());

    await waitFor(() => {
      expect(result.current.isUserLocationError).toBe(
        'location-permission-not-granted',
      );
    });

    act(() => {
      permissionStatus.state = 'granted';
      permissionStatus.dispatchEvent(new Event('change'));
    });

    expect(result.current).toEqual({
      coordinate: null,
      isLoadingUserLocation: true,
      isUserLocationError: null,
    });

    await waitFor(() => {
      expect(result.current).toEqual({
        coordinate: {
          lat: 51.507351,
          lon: -0.127758,
        },
        isLoadingUserLocation: false,
        isUserLocationError: null,
      });
    });

    expect(getCurrentPosition).toHaveBeenCalledTimes(1);
  });

  it('removes the permission-change listener when unmounted', async () => {
    const permissionStatus = new FakePermissionStatus('granted');

    const removeEventListener = vi.spyOn(
      permissionStatus,
      'removeEventListener',
    );

    installNavigator({
      getCurrentPosition: createSuccessfulPositionRequest(),
      permissionStatus,
    });

    const { result, unmount } = renderHook(() => useUserLocation());

    await waitFor(() => {
      expect(result.current.isLoadingUserLocation).toBe(false);
    });

    unmount();

    expect(removeEventListener).toHaveBeenCalledWith(
      'change',
      expect.any(Function),
    );
  });

  it('requests fresh coordinates when the page mounts again', async () => {
    const getCurrentPosition = createSuccessfulPositionRequest();

    installNavigator({ getCurrentPosition });

    const firstRender = renderHook(() => useUserLocation());

    await waitFor(() => {
      expect(firstRender.result.current.isLoadingUserLocation).toBe(false);
    });

    firstRender.unmount();

    const secondRender = renderHook(() => useUserLocation());

    await waitFor(() => {
      expect(secondRender.result.current.isLoadingUserLocation).toBe(false);
    });

    expect(getCurrentPosition).toHaveBeenCalledTimes(2);

    secondRender.unmount();
  });
});
