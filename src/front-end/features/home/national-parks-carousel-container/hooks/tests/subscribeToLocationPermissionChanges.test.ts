import { afterEach, describe, expect, it, vi } from 'vitest';

import { subscribeToLocationPermissionChanges } from '../useUserLocation.ts';

afterEach(() => vi.unstubAllGlobals());

function permissionWithState(state: PermissionState): PermissionStatus {
  return Object.assign(new EventTarget(), {
    state,
    name: 'geolocation',
    onchange: null,
  });
}

describe('subscribeToLocationPermissionChanges', () => {
  describe('success test cases', () => {
    it.each(['granted', 'prompt'] as const)(
      'subscribes and requests coordinates for initial %s permission',
      async (state) => {
        const permissionStatus = permissionWithState(state);

        const addEventListener = vi.spyOn(permissionStatus, 'addEventListener');

        const getCurrentPosition = vi.fn();

        const query = vi.fn().mockResolvedValue(permissionStatus);

        const controller = new AbortController();

        vi.stubGlobal('navigator', {
          geolocation: { getCurrentPosition },
          permissions: { query },
        });

        await subscribeToLocationPermissionChanges(vi.fn(), controller.signal);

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

    it('does not request coordinates again when the initial prompt is accepted', async () => {
      const permissionStatus = permissionWithState('prompt');

      const getCurrentPosition = vi.fn();

      const setUserLocation = vi.fn();

      const controller = new AbortController();

      vi.stubGlobal('navigator', {
        geolocation: { getCurrentPosition },
        permissions: { query: vi.fn().mockResolvedValue(permissionStatus) },
      });

      await subscribeToLocationPermissionChanges(
        setUserLocation,
        controller.signal,
      );

      Object.assign(permissionStatus, { state: 'granted' });
      permissionStatus.dispatchEvent(new Event('change'));

      expect(getCurrentPosition).toHaveBeenCalledOnce();
      expect(setUserLocation).toHaveBeenCalledExactlyOnceWith({
        userLocationStatus: 'loading',
        coordinate: null,
        error: null,
      });
      controller.abort();
    });

    it('recovers from initial denial and tracks repeated permission changes without duplicate requests', async () => {
      const permissionStatus = permissionWithState('denied');

      const getCurrentPosition = vi.fn();

      const setUserLocation = vi.fn();

      const controller = new AbortController();

      vi.stubGlobal('navigator', {
        geolocation: { getCurrentPosition },
        permissions: { query: vi.fn().mockResolvedValue(permissionStatus) },
      });

      await subscribeToLocationPermissionChanges(
        setUserLocation,
        controller.signal,
      );

      expect(getCurrentPosition).not.toHaveBeenCalled();
      expect(setUserLocation).toHaveBeenCalledExactlyOnceWith({
        userLocationStatus: 'error',
        coordinate: null,
        error: 'location-permission-not-granted',
      });

      Object.assign(permissionStatus, { state: 'granted' });
      permissionStatus.dispatchEvent(new Event('change'));
      expect(getCurrentPosition).toHaveBeenCalledOnce();

      permissionStatus.dispatchEvent(new Event('change'));
      expect(getCurrentPosition).toHaveBeenCalledOnce();

      Object.assign(permissionStatus, { state: 'denied' });
      permissionStatus.dispatchEvent(new Event('change'));
      expect(getCurrentPosition).toHaveBeenCalledOnce();
      expect(setUserLocation).toHaveBeenLastCalledWith({
        userLocationStatus: 'error',
        coordinate: null,
        error: 'location-permission-not-granted',
      });

      Object.assign(permissionStatus, { state: 'prompt' });
      permissionStatus.dispatchEvent(new Event('change'));
      expect(getCurrentPosition).toHaveBeenCalledTimes(2);
      expect(setUserLocation).toHaveBeenLastCalledWith({
        userLocationStatus: 'loading',
        coordinate: null,
        error: null,
      });

      permissionStatus.dispatchEvent(new Event('change'));
      expect(getCurrentPosition).toHaveBeenCalledTimes(2);

      Object.assign(permissionStatus, { state: 'granted' });
      permissionStatus.dispatchEvent(new Event('change'));
      expect(getCurrentPosition).toHaveBeenCalledTimes(2);
      expect(setUserLocation).toHaveBeenCalledTimes(4);
      controller.abort();
    });

    it('does not start another request when granted permission returns to prompt', async () => {
      const permissionStatus = permissionWithState('granted');

      const getCurrentPosition = vi.fn();

      const setUserLocation = vi.fn();

      const controller = new AbortController();

      vi.stubGlobal('navigator', {
        geolocation: { getCurrentPosition },
        permissions: { query: vi.fn().mockResolvedValue(permissionStatus) },
      });

      await subscribeToLocationPermissionChanges(
        setUserLocation,
        controller.signal,
      );

      Object.assign(permissionStatus, { state: 'prompt' });
      permissionStatus.dispatchEvent(new Event('change'));

      expect(getCurrentPosition).toHaveBeenCalledOnce();
      expect(setUserLocation).toHaveBeenCalledExactlyOnceWith({
        userLocationStatus: 'loading',
        coordinate: null,
        error: null,
      });
      controller.abort();
    });
  });

  describe('failure test cases', () => {
    it('reports a rejected prompt without starting another coordinate request', async () => {
      const permissionStatus = permissionWithState('prompt');

      const getCurrentPosition = vi.fn();

      const setUserLocation = vi.fn();

      const controller = new AbortController();

      vi.stubGlobal('navigator', {
        geolocation: { getCurrentPosition },
        permissions: { query: vi.fn().mockResolvedValue(permissionStatus) },
      });

      await subscribeToLocationPermissionChanges(
        setUserLocation,
        controller.signal,
      );

      Object.assign(permissionStatus, { state: 'denied' });
      permissionStatus.dispatchEvent(new Event('change'));

      expect(getCurrentPosition).toHaveBeenCalledOnce();
      expect(setUserLocation).toHaveBeenCalledTimes(2);
      expect(setUserLocation).toHaveBeenLastCalledWith({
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

      await subscribeToLocationPermissionChanges(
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

      const permissionStatus = permissionWithState('granted');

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

      await subscribeToLocationPermissionChanges(
        setUserLocation,
        controller.signal,
      );

      expect(setUserLocation).toHaveBeenLastCalledWith({
        userLocationStatus: 'error',
        coordinate: null,
        error,
      });
      controller.abort();
    });
  });
});
