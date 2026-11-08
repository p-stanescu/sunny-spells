import { afterEach, describe, expect, it, vi } from 'vitest';

import { checkLocationSupport } from '../useUserLocation.ts';

afterEach(() => vi.unstubAllGlobals());

describe('checkLocationSupport', () => {
  describe('success test cases', () => {
    it('returns success without changing state when geolocation is supported', () => {
      vi.stubGlobal('navigator', { geolocation: {} });
      const setUserLocation = vi.fn();

      expect(checkLocationSupport(setUserLocation)).toEqual({
        ok: true,
        value: null,
      });
      expect(setUserLocation).not.toHaveBeenCalled();
    });
  });

  describe('failure test cases', () => {
    it('reports unsupported geolocation through the result and state', () => {
      vi.stubGlobal('navigator', {});
      const setUserLocation = vi.fn();

      expect(checkLocationSupport(setUserLocation)).toEqual({
        ok: false,
        error: 'location-unavailable',
      });
      expect(setUserLocation).toHaveBeenCalledExactlyOnceWith({
        userLocationStatus: 'error',
        coordinate: null,
        error: 'location-unavailable',
      });
    });
  });
});
