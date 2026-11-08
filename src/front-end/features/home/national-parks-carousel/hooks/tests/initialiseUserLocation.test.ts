import { afterEach, describe, expect, it, vi } from 'vitest';

import { initialiseUserLocation } from '../useUserLocation.ts';

afterEach(() => vi.unstubAllGlobals());

describe('initialiseUserLocation', () => {
  describe('success test cases', () => {
    it.each(['granted', 'prompt'] as const)(
      'subscribes and requests coordinates for initial %s permission',
      async (state) => {
        const permissionStatus = Object.assign(new EventTarget(), { state });

        const addEventListener = vi.spyOn(permissionStatus, 'addEventListener');

        const getCurrentPosition = vi.fn();

        const query = vi.fn().mockResolvedValue(permissionStatus);

        const controller = new AbortController();
        vi.stubGlobal('navigator', {
          geolocation: { getCurrentPosition },
          permissions: { query },
        });

        await initialiseUserLocation(vi.fn(), controller.signal);

        expect(query).toHaveBeenCalledExactlyOnceWith({ name: 'geolocation' });
        expect(addEventListener).toHaveBeenCalledExactlyOnceWith(
          'change',
          expect.any(Function),
          { signal: controller.signal },
        );
        expect(getCurrentPosition).toHaveBeenCalledOnce();
        controller.abort();
      },
    );
  });

  describe('failure test cases', () => {
    it('subscribes while initially denied but does not request coordinates', async () => {
      const permissionStatus = Object.assign(new EventTarget(), {
        state: 'denied',
      });

      const addEventListener = vi.spyOn(permissionStatus, 'addEventListener');

      const getCurrentPosition = vi.fn();

      const setUserLocation = vi.fn();

      const controller = new AbortController();
      vi.stubGlobal('navigator', {
        geolocation: { getCurrentPosition },
        permissions: { query: vi.fn().mockResolvedValue(permissionStatus) },
      });

      await initialiseUserLocation(setUserLocation, controller.signal);

      expect(addEventListener).toHaveBeenCalledOnce();
      expect(getCurrentPosition).not.toHaveBeenCalled();
      expect(setUserLocation).toHaveBeenCalledExactlyOnceWith({
        userLocationStatus: 'error',
        coordinate: null,
        error: 'location-permission-not-granted',
      });
      controller.abort();
    });

    it('reports a failed permission query without requesting coordinates', async () => {
      const error = new Error('Permission query failed');

      const getCurrentPosition = vi.fn();

      const setUserLocation = vi.fn();
      vi.stubGlobal('navigator', {
        geolocation: { getCurrentPosition },
        permissions: { query: vi.fn().mockRejectedValue(error) },
      });

      await initialiseUserLocation(
        setUserLocation,
        new AbortController().signal,
      );

      expect(getCurrentPosition).not.toHaveBeenCalled();
      expect(setUserLocation).toHaveBeenCalledExactlyOnceWith({
        userLocationStatus: 'error',
        coordinate: null,
        error,
      });
    });

    it('reports an exception thrown by the initial coordinate request', async () => {
      const error = new Error('Unexpected geolocation failure');

      const permissionStatus = Object.assign(new EventTarget(), {
        state: 'granted',
      });

      const setUserLocation = vi.fn();

      const controller = new AbortController();
      vi.stubGlobal('navigator', {
        geolocation: {
          getCurrentPosition: vi.fn(() => {
            throw error;
          }),
        },
        permissions: { query: vi.fn().mockResolvedValue(permissionStatus) },
      });

      await initialiseUserLocation(setUserLocation, controller.signal);

      expect(setUserLocation).toHaveBeenLastCalledWith({
        userLocationStatus: 'error',
        coordinate: null,
        error,
      });
      controller.abort();
    });
  });
});
