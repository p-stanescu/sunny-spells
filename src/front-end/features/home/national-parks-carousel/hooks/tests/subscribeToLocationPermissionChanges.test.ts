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
      'requests coordinates when denied access changes to %s',
      (state) => {
        const permissionStatus = permissionWithState('denied');

        const getCurrentPosition = vi.fn();

        const setUserLocation = vi.fn();

        const controller = new AbortController();
        vi.stubGlobal('navigator', { geolocation: { getCurrentPosition } });

        subscribeToLocationPermissionChanges(
          permissionStatus,
          setUserLocation,
          controller.signal,
        );
        expect(setUserLocation).not.toHaveBeenCalled();
        expect(getCurrentPosition).not.toHaveBeenCalled();

        Object.assign(permissionStatus, { state });
        permissionStatus.dispatchEvent(new Event('change'));
        expect(getCurrentPosition).toHaveBeenCalledOnce();

        // Repeated events must use the updated previous permission.
        permissionStatus.dispatchEvent(new Event('change'));
        expect(getCurrentPosition).toHaveBeenCalledOnce();
        controller.abort();
      },
    );

    it('does not request coordinates again when the initial prompt is accepted', () => {
      const permissionStatus = permissionWithState('prompt');

      const getCurrentPosition = vi.fn();

      const setUserLocation = vi.fn();

      const controller = new AbortController();
      vi.stubGlobal('navigator', { geolocation: { getCurrentPosition } });

      subscribeToLocationPermissionChanges(
        permissionStatus,
        setUserLocation,
        controller.signal,
      );
      Object.assign(permissionStatus, { state: 'granted' });
      permissionStatus.dispatchEvent(new Event('change'));

      expect(getCurrentPosition).not.toHaveBeenCalled();
      expect(setUserLocation).not.toHaveBeenCalled();
      controller.abort();
    });
  });

  describe('failure test cases', () => {
    it('reports revoked permission without requesting coordinates', () => {
      const permissionStatus = permissionWithState('granted');

      const getCurrentPosition = vi.fn();

      const setUserLocation = vi.fn();

      const controller = new AbortController();
      vi.stubGlobal('navigator', { geolocation: { getCurrentPosition } });

      subscribeToLocationPermissionChanges(
        permissionStatus,
        setUserLocation,
        controller.signal,
      );
      Object.assign(permissionStatus, { state: 'denied' });
      permissionStatus.dispatchEvent(new Event('change'));

      expect(setUserLocation).toHaveBeenCalledExactlyOnceWith({
        userLocationStatus: 'error',
        coordinate: null,
        error: 'location-permission-not-granted',
      });
      expect(getCurrentPosition).not.toHaveBeenCalled();
      controller.abort();
    });
  });
});
