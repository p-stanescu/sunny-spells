import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type { UserLocationState } from '../types/userLocationTypes.ts';
import { subscribeToLocationPermissionChanges } from '../useUserLocation.ts';
import { simulateLocationPermissionChange } from './simulateLocationPermissionChange.ts';

describe('subscribeToLocationPermissionChanges', () => {
  const getCurrentPosition = vi.fn<Geolocation['getCurrentPosition']>();
  const query = vi.fn<Permissions['query']>();
  const setUserLocation = vi.fn<(state: UserLocationState) => void>();
  let controller: AbortController;

  beforeEach(() => {
    controller = new AbortController();
    vi.stubGlobal('navigator', {
      geolocation: { getCurrentPosition },
      permissions: { query },
    });
  });

  afterEach(() => {
    controller.abort();
    vi.resetAllMocks();
    vi.unstubAllGlobals();
  });

  function subscribe(): Promise<void> {
    return subscribeToLocationPermissionChanges(
      setUserLocation,
      controller.signal,
    );
  }

  describe('permission changes', () => {
    const grantedOrPrompt = ['granted', 'prompt'] as const;
    const permissionDenied: UserLocationState = {
      userLocationStatus: 'error',
      coordinate: null,
      error: 'location-permission-not-granted',
    };

    async function subscribeWithPermission(
      state: PermissionState,
    ): Promise<PermissionStatus> {
      const permission: PermissionStatus = Object.assign(new EventTarget(), {
        name: 'geolocation',
        state,
        onchange: null,
      });
      query.mockResolvedValue(permission);
      await subscribe();
      return permission;
    }

    it.each(grantedOrPrompt)(
      'requests coordinates on %s and reports revoked access',
      async (initial) => {
        const permission = await subscribeWithPermission(initial);

        expect(query).toHaveBeenCalledExactlyOnceWith({ name: 'geolocation' });
        expect(getCurrentPosition).toHaveBeenCalledOnce();

        simulateLocationPermissionChange(permission, 'denied');

        expect(getCurrentPosition).toHaveBeenCalledOnce();
        expect(setUserLocation).toHaveBeenLastCalledWith(permissionDenied);
      },
    );

    it.each([
      ['prompt', 'granted'],
      ['granted', 'prompt'],
      ['granted', 'granted'],
      ['prompt', 'prompt'],
    ] as const)(
      'avoids a second request from %s to %s',
      async (initial, next) => {
        const permission = await subscribeWithPermission(initial);
        setUserLocation.mockClear();

        simulateLocationPermissionChange(permission, next);

        expect(getCurrentPosition).toHaveBeenCalledOnce();
        expect(setUserLocation).not.toHaveBeenCalled();
      },
    );

    it.each(grantedOrPrompt)(
      'waits for denied permission to change to %s before requesting coordinates',
      async (next) => {
        const permission = await subscribeWithPermission('denied');

        expect(getCurrentPosition).not.toHaveBeenCalled();
        expect(setUserLocation).toHaveBeenCalledExactlyOnceWith(
          permissionDenied,
        );

        simulateLocationPermissionChange(permission, next);

        expect(getCurrentPosition).toHaveBeenCalledOnce();
      },
    );

    it('requests coordinates again when access is revoked and reset to prompt', async () => {
      const permission = await subscribeWithPermission('granted');
      simulateLocationPermissionChange(permission, 'denied');
      simulateLocationPermissionChange(permission, 'prompt');

      expect(getCurrentPosition).toHaveBeenCalledTimes(2);
    });
  });

  describe('browser errors', () => {
    async function subscribeAndGetError(): Promise<unknown> {
      await subscribe();
      const location = setUserLocation.mock.lastCall?.[0];
      expect(location).toMatchObject({
        userLocationStatus: 'error',
        coordinate: null,
      });
      return location?.error;
    }

    it('reports a missing Permissions API', async () => {
      vi.stubGlobal('navigator', { geolocation: { getCurrentPosition } });

      expect(await subscribeAndGetError()).toBeInstanceOf(TypeError);
      expect(getCurrentPosition).not.toHaveBeenCalled();
    });

    it('reports a rejected permission query', async () => {
      const error = new Error('Permission query failed');
      query.mockRejectedValueOnce(error);

      expect(await subscribeAndGetError()).toBe(error);
      expect(getCurrentPosition).not.toHaveBeenCalled();
    });

    it.each([
      { name: 'permission query', request: query },
      { name: 'coordinate request', request: getCurrentPosition },
    ])('reports an exception thrown by the $name', async ({ request }) => {
      const error = new Error('Location request failed');
      const permission: PermissionStatus = Object.assign(new EventTarget(), {
        name: 'geolocation',
        state: 'granted' as const,
        onchange: null,
      });
      query.mockResolvedValue(permission);
      request.mockImplementationOnce(() => {
        throw error;
      });

      expect(await subscribeAndGetError()).toBe(error);
    });
  });
});
