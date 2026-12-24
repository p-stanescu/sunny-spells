import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type { UserLocationState } from '../types/userLocationTypes.ts';
import { subscribeToLocationPermissionChanges } from '../useUserLocation.ts';
import { simulateLocationPermissionChange } from './simulateLocationPermissionChange.ts';
import { testPosition } from './testPosition.ts';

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

  it('requests coordinates only once when the user accepts the prompt', async () => {
    const permission: PermissionStatus = Object.assign(new EventTarget(), {
      name: 'geolocation',
      state: 'prompt' as const,
      onchange: null,
    });
    mockPermissionsQuery.mockResolvedValue(permission);

    await subscribeToLocationPermissionChanges(
      mockSetUserLocation,
      controller.signal,
    );

    expect(mockPermissionsQuery).toHaveBeenCalledWith({ name: 'geolocation' });
    expect(mockGetCurrentPosition).toHaveBeenCalledOnce();

    simulateLocationPermissionChange(permission, 'granted');

    expect(mockGetCurrentPosition).toHaveBeenCalledOnce();
  });

  it('waits for the user to restore blocked access before requesting coordinates', async () => {
    const permission: PermissionStatus = Object.assign(new EventTarget(), {
      name: 'geolocation',
      state: 'denied' as const,
      onchange: null,
    });
    mockPermissionsQuery.mockResolvedValue(permission);

    await subscribeToLocationPermissionChanges(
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

  it('skips the coordinate request if the subscription ends during the permission check', async () => {
    const permission: PermissionStatus = Object.assign(new EventTarget(), {
      name: 'geolocation',
      state: 'granted' as const,
      onchange: null,
    });
    mockPermissionsQuery.mockResolvedValue(permission);

    const subscription = subscribeToLocationPermissionChanges(
      mockSetUserLocation,
      controller.signal,
    );

    controller.abort();
    await subscription;

    expect(mockGetCurrentPosition).not.toHaveBeenCalled();
    expect(mockSetUserLocation).not.toHaveBeenCalled();
  });

  it('ignores coordinates that arrive after permission is revoked', async () => {
    const permission: PermissionStatus = Object.assign(new EventTarget(), {
      name: 'geolocation',
      state: 'granted' as const,
      onchange: null,
    });
    mockPermissionsQuery.mockResolvedValue(permission);

    await subscribeToLocationPermissionChanges(
      mockSetUserLocation,
      controller.signal,
    );

    const [onSuccess] = mockGetCurrentPosition.mock.calls[0];

    simulateLocationPermissionChange(permission, 'denied');
    onSuccess(testPosition);

    expect(mockSetUserLocation).toHaveBeenLastCalledWith({
      userLocationStatus: 'error',
      coordinate: null,
      error: 'location-permission-not-granted',
    });
  });

  it('reports a failed permission query without requesting coordinates', async () => {
    const error = new Error('Permission query failed');
    mockPermissionsQuery.mockRejectedValue(error);

    await subscribeToLocationPermissionChanges(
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
