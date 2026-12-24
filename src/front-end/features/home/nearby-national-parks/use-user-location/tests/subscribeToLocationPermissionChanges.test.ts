import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { locationState } from '../getUserCoordinates.ts';
import type { UserLocationState } from '../types/userLocationTypes.ts';
import { subscribeToLocationPermissionChanges } from '../useUserLocation.ts';
import { simulateLocationPermissionChange } from './simulateLocationPermissionChange.ts';

describe('subscribeToLocationPermissionChanges', () => {
  const mockGetCurrentPosition = vi.fn<Geolocation['getCurrentPosition']>();

  const mockPermissionsQuery = vi.fn<Permissions['query']>();

  const mockSetUserLocation = vi.fn<(state: UserLocationState) => void>();
  let controller: AbortController;

  beforeEach(() => {
    controller = new AbortController();
    vi.stubGlobal('navigator', {
      geolocation: { getCurrentPosition: mockGetCurrentPosition },
      permissions: { query: mockPermissionsQuery },
    });
  });

  afterEach(() => {
    controller.abort();
    vi.resetAllMocks();
    vi.unstubAllGlobals();
  });

  it('requests coordinates once per grant, including after a permission reset', async () => {
    const permission: PermissionStatus = Object.assign(new EventTarget(), {
      name: 'geolocation',
      state: 'prompt' as const,
      onchange: null,
    });
    mockPermissionsQuery.mockResolvedValue(permission);

    await subscribeToLocationPermissionChanges(
      () => locationState.loading,
      mockSetUserLocation,
      controller.signal,
    );

    expect(mockPermissionsQuery).toHaveBeenCalledWith({ name: 'geolocation' });
    expect(mockGetCurrentPosition).toHaveBeenCalledOnce();

    simulateLocationPermissionChange(permission, 'granted');

    expect(mockGetCurrentPosition).toHaveBeenCalledOnce();

    simulateLocationPermissionChange(permission, 'prompt');

    expect(mockSetUserLocation).toHaveBeenLastCalledWith({
      userLocationStatus: 'error',
      coordinate: null,
      error: 'location-permission-not-granted',
    });
    expect(mockGetCurrentPosition).toHaveBeenCalledOnce();

    simulateLocationPermissionChange(permission, 'granted');

    expect(mockGetCurrentPosition).toHaveBeenCalledTimes(2);
  });

  it('waits for the user to restore blocked access before requesting coordinates', async () => {
    const permission: PermissionStatus = Object.assign(new EventTarget(), {
      name: 'geolocation',
      state: 'denied' as const,
      onchange: null,
    });
    mockPermissionsQuery.mockResolvedValue(permission);

    await subscribeToLocationPermissionChanges(
      () => locationState.loading,
      mockSetUserLocation,
      controller.signal,
    );

    expect(mockGetCurrentPosition).not.toHaveBeenCalled();
    expect(mockSetUserLocation).toHaveBeenCalledWith({
      userLocationStatus: 'error',
      coordinate: null,
      error: 'location-permission-not-granted',
    });

    simulateLocationPermissionChange(permission, 'granted');

    expect(mockGetCurrentPosition).toHaveBeenCalledOnce();
  });

  it('reports a failed permission query without requesting coordinates', async () => {
    const error = new Error('Permission query failed');
    mockPermissionsQuery.mockRejectedValue(error);

    await subscribeToLocationPermissionChanges(
      () => locationState.loading,
      mockSetUserLocation,
      controller.signal,
    );

    expect(mockGetCurrentPosition).not.toHaveBeenCalled();
    expect(mockSetUserLocation).toHaveBeenCalledWith({
      userLocationStatus: 'error',
      coordinate: null,
      error,
    });
  });
});
