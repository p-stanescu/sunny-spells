import { act, cleanup, renderHook, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { useUserLocation } from '../useUserLocation.ts';
import { simulateLocationPermissionChange } from './simulateLocationPermissionChange.ts';
import { testPosition } from './testPosition.ts';

describe('useUserLocation', () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it('starts loading, shows coordinates and clears them when access is revoked', async () => {
    const permission: PermissionStatus = Object.assign(new EventTarget(), {
      name: 'geolocation',
      state: 'granted' as const,
      onchange: null,
    });

    vi.stubGlobal('navigator', {
      permissions: { query: async () => permission },
      geolocation: {
        getCurrentPosition: (onSuccess: PositionCallback) =>
          onSuccess(testPosition),
      },
    });

    const { result } = renderHook(useUserLocation);

    expect(result.current).toEqual({
      userLocationStatus: 'loading',
      coordinate: null,
      error: null,
    });

    await waitFor(() =>
      expect(result.current.userLocationStatus).toBe('success'),
    );
    expect(result.current.coordinate).not.toBeNull();

    act(() => simulateLocationPermissionChange(permission, 'denied'));

    expect(result.current.userLocationStatus).toBe('error');
    expect(result.current.coordinate).toBeNull();
  });

  it('retries on grant when the first request was denied while permission stayed at prompt', async () => {
    const permission: PermissionStatus = Object.assign(new EventTarget(), {
      name: 'geolocation',
      state: 'prompt' as const,
      onchange: null,
    });

    const getCurrentPosition = vi.fn<Geolocation['getCurrentPosition']>(
      (onSuccess) => onSuccess(testPosition),
    );
    getCurrentPosition.mockImplementationOnce((_, onError) =>
      onError?.({
        code: 1,
        message: 'Permission denied',
        PERMISSION_DENIED: 1,
        POSITION_UNAVAILABLE: 2,
        TIMEOUT: 3,
      }),
    );

    vi.stubGlobal('navigator', {
      permissions: { query: async () => permission },
      geolocation: { getCurrentPosition },
    });

    const { result } = renderHook(useUserLocation);
    await waitFor(() =>
      expect(result.current.error).toBe('location-permission-not-granted'),
    );
    expect(getCurrentPosition).toHaveBeenCalledOnce();

    act(() => simulateLocationPermissionChange(permission, 'granted'));

    expect(result.current.userLocationStatus).toBe('success');
  });

  it('stops listening on unmount and checks permission again on remount', async () => {
    const permission: PermissionStatus = Object.assign(new EventTarget(), {
      name: 'geolocation',
      state: 'denied' as const,
      onchange: null,
    });

    const getCurrentPosition = vi.fn((onSuccess: PositionCallback) =>
      onSuccess(testPosition),
    );

    vi.stubGlobal('navigator', {
      permissions: { query: async () => permission },
      geolocation: { getCurrentPosition },
    });

    const { result, unmount } = renderHook(useUserLocation);
    await waitFor(() =>
      expect(result.current.userLocationStatus).toBe('error'),
    );

    unmount();
    simulateLocationPermissionChange(permission, 'granted');
    expect(getCurrentPosition).not.toHaveBeenCalled();

    const { result: remounted } = renderHook(useUserLocation);
    await waitFor(() =>
      expect(remounted.current.userLocationStatus).toBe('success'),
    );
  });
});
