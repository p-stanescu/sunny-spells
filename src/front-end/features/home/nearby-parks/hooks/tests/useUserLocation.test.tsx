import { act, renderHook, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { useUserLocation } from '../useUserLocation.ts';

type PermissionChangeListener = () => void;

const originalGeolocationDescriptor = Object.getOwnPropertyDescriptor(
  navigator,
  'geolocation',
);

const originalPermissionsDescriptor = Object.getOwnPropertyDescriptor(
  navigator,
  'permissions',
);

function restoreNavigatorProperty(
  propertyName: 'geolocation' | 'permissions',
  originalDescriptor: PropertyDescriptor | undefined,
): void {
  if (originalDescriptor === undefined) {
    Reflect.deleteProperty(navigator, propertyName);

    return;
  }

  Object.defineProperty(navigator, propertyName, originalDescriptor);
}

function installGeolocation(
  getCurrentPosition: Geolocation['getCurrentPosition'],
): void {
  Object.defineProperty(navigator, 'geolocation', {
    configurable: true,
    value: {
      getCurrentPosition,
    },
  });
}

function installGeolocationPermission(initialState: PermissionState): {
  removeEventListener: ReturnType<typeof vi.fn>;
  setPermissionState: (nextState: PermissionState) => void;
} {
  let permissionState = initialState;

  let changeListener: PermissionChangeListener | undefined;

  const removeEventListener = vi.fn();

  const permissionStatus = {
    get state(): PermissionState {
      return permissionState;
    },
    addEventListener: vi.fn(
      (eventName: string, listener: PermissionChangeListener) => {
        if (eventName === 'change') {
          changeListener = listener;
        }
      },
    ),
    removeEventListener,
  };

  Object.defineProperty(navigator, 'permissions', {
    configurable: true,
    value: {
      query: vi.fn().mockResolvedValue(permissionStatus),
    },
  });

  return {
    removeEventListener,
    setPermissionState: (nextState: PermissionState): void => {
      permissionState = nextState;
      changeListener?.();
    },
  };
}

function installUnavailablePermissionApi(): void {
  Object.defineProperty(navigator, 'permissions', {
    configurable: true,
    value: undefined,
  });
}

function installRejectedPermissionQuery(): void {
  Object.defineProperty(navigator, 'permissions', {
    configurable: true,
    value: {
      query: vi.fn().mockRejectedValue(new Error('Permissions unavailable')),
    },
  });
}

function createGeolocationPosition(
  latitude: number,
  longitude: number,
): GeolocationPosition {
  return {
    coords: {
      accuracy: 10,
      altitude: null,
      altitudeAccuracy: null,
      heading: null,
      latitude,
      longitude,
      speed: null,
      toJSON: () => ({}),
    },
    timestamp: 0,
    toJSON: () => ({}),
  };
}

function createGeolocationError(code: number): GeolocationPositionError {
  return {
    code,
    message: 'Location unavailable',
    PERMISSION_DENIED: 1,
    POSITION_UNAVAILABLE: 2,
    TIMEOUT: 3,
  };
}

describe('useUserLocation', () => {
  afterEach(() => {
    vi.restoreAllMocks();

    restoreNavigatorProperty('geolocation', originalGeolocationDescriptor);
    restoreNavigatorProperty('permissions', originalPermissionsDescriptor);
  });

  it('reports that location access is unavailable without geolocation support', async () => {
    Object.defineProperty(navigator, 'geolocation', {
      configurable: true,
      value: undefined,
    });

    const { result } = renderHook(() => useUserLocation());

    await waitFor(() => {
      expect(result.current.hasLocationAccess).toBe(false);
    });

    expect(result.current.isPending).toBe(false);
    expect(result.current.coordinate).toBeNull();
  });

  it.each<PermissionState>(['prompt', 'denied'])(
    'reports that location access is unavailable when permission is %s',
    async (permissionState) => {
      const getCurrentPosition = vi.fn();

      installGeolocation(getCurrentPosition);
      installGeolocationPermission(permissionState);

      const { result } = renderHook(() => useUserLocation());

      await waitFor(() => {
        expect(result.current.hasLocationAccess).toBe(false);
      });

      expect(result.current.isPending).toBe(false);
      expect(result.current.coordinate).toBeNull();
      expect(getCurrentPosition).not.toHaveBeenCalled();
    },
  );

  it('returns the current coordinate when location permission is granted', async () => {
    const getCurrentPosition = vi.fn((onSuccess: PositionCallback): void => {
      const position = createGeolocationPosition(51.507351, -0.127758);

      onSuccess(position);
    });

    installGeolocation(getCurrentPosition);
    installGeolocationPermission('granted');

    const { result } = renderHook(() => useUserLocation());

    await waitFor(() => {
      expect(result.current.coordinate).toEqual({
        lat: 51.507351,
        lon: -0.127758,
      });
    });

    expect(result.current.hasLocationAccess).toBe(true);
    expect(result.current.isPending).toBe(false);
  });

  it('requests the coordinate when permission changes to granted', async () => {
    const getCurrentPosition = vi.fn((onSuccess: PositionCallback): void => {
      const position = createGeolocationPosition(54.35857, -0.66999);

      onSuccess(position);
    });

    installGeolocation(getCurrentPosition);

    const { setPermissionState } = installGeolocationPermission('denied');

    const { result } = renderHook(() => useUserLocation());

    await waitFor(() => {
      expect(result.current.hasLocationAccess).toBe(false);
    });

    act(() => {
      setPermissionState('granted');
    });

    await waitFor(() => {
      expect(result.current.coordinate).toEqual({
        lat: 54.35857,
        lon: -0.66999,
      });
    });

    expect(result.current.hasLocationAccess).toBe(true);
  });

  it('uses geolocation directly when the Permissions API is unavailable', async () => {
    const getCurrentPosition = vi.fn((onSuccess: PositionCallback): void => {
      const position = createGeolocationPosition(50.7184, -3.5339);

      onSuccess(position);
    });

    installGeolocation(getCurrentPosition);
    installUnavailablePermissionApi();

    const { result } = renderHook(() => useUserLocation());

    await waitFor(() => {
      expect(result.current.coordinate).toEqual({
        lat: 50.7184,
        lon: -3.5339,
      });
    });

    expect(result.current.hasLocationAccess).toBe(true);
  });

  it('reports denied access when fallback geolocation is denied', async () => {
    const getCurrentPosition = vi.fn(
      (_onSuccess: PositionCallback, onError: PositionErrorCallback): void => {
        const permissionDeniedError = createGeolocationError(1);

        onError(permissionDeniedError);
      },
    );

    installGeolocation(getCurrentPosition);
    installRejectedPermissionQuery();

    const { result } = renderHook(() => useUserLocation());

    await waitFor(() => {
      expect(result.current.hasLocationAccess).toBe(false);
    });

    expect(result.current.error).toBeNull();
  });

  it('preserves non-permission geolocation errors separately', async () => {
    const positionUnavailableError = createGeolocationError(2);

    const getCurrentPosition = vi.fn(
      (_onSuccess: PositionCallback, onError: PositionErrorCallback): void => {
        onError(positionUnavailableError);
      },
    );

    installGeolocation(getCurrentPosition);
    installGeolocationPermission('granted');

    const { result } = renderHook(() => useUserLocation());

    await waitFor(() => {
      expect(result.current.error).toBe(positionUnavailableError);
    });

    expect(result.current.hasLocationAccess).toBe(true);
    expect(result.current.isPending).toBe(false);
    expect(result.current.coordinate).toBeNull();
  });

  it('stops listening for permission changes when unmounted', async () => {
    installGeolocation(vi.fn());

    const { removeEventListener } = installGeolocationPermission('denied');

    const { result, unmount } = renderHook(() => useUserLocation());

    await waitFor(() => {
      expect(result.current.hasLocationAccess).toBe(false);
    });

    unmount();

    expect(removeEventListener).toHaveBeenCalledWith(
      'change',
      expect.any(Function),
    );
  });
});
