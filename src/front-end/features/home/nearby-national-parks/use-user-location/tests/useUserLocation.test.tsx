import { act, cleanup, renderHook, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { useUserLocation } from '../useUserLocation.ts';
import { simulateLocationPermissionChange } from './simulateLocationPermissionChange.ts';
import { testPosition } from './testPosition.ts';

describe('useUserLocation', () => {
  let permission: PermissionStatus;

  const query = vi.fn<Permissions['query']>();

  const getCurrentPosition = vi.fn<Geolocation['getCurrentPosition']>(
    (onSuccess) => onSuccess(testPosition),
  );

  beforeEach(() => {
    permission = Object.assign(new EventTarget(), {
      name: 'geolocation',
      state: 'prompt' as const,
      onchange: null,
    });
    query.mockResolvedValue(permission);

    vi.stubGlobal('navigator', {
      permissions: { query },
      geolocation: { getCurrentPosition },
    });
  });

  afterEach(() => {
    cleanup();
    vi.clearAllMocks();
    vi.unstubAllGlobals();
  });

  it.each(['denied', 'prompt'] as const)(
    'clears coordinates on %s and retries when access is restored',
    async (state) => {
      const { result } = renderHook(useUserLocation);
      expect(result.current).toEqual({ status: 'loading' });
      await waitFor(() => expect(result.current.status).toBe('success'));

      act(() => simulateLocationPermissionChange(permission, 'granted'));
      act(() => simulateLocationPermissionChange(permission, state));
      expect(result.current).toEqual({
        status: 'error',
        error: 'location-permission-denied',
      });
      expect(getCurrentPosition).toHaveBeenCalledOnce();

      act(() => simulateLocationPermissionChange(permission, 'granted'));
      expect(result.current.status).toBe('loading');
      await waitFor(() => expect(result.current.status).toBe('success'));
      expect(getCurrentPosition).toHaveBeenCalledTimes(2);
    },
  );

  it('retries on grant after a denial that left permission at prompt', async () => {
    getCurrentPosition.mockImplementationOnce((_, onError) =>
      onError?.({
        code: 1,
        message: 'Permission denied',
        PERMISSION_DENIED: 1,
        POSITION_UNAVAILABLE: 2,
        TIMEOUT: 3,
      }),
    );

    const { result } = renderHook(useUserLocation);
    await waitFor(() => expect(result.current.status).toBe('error'));

    act(() => simulateLocationPermissionChange(permission, 'granted'));

    await waitFor(() => expect(result.current.status).toBe('success'));
  });

  it('keeps the location when permission monitoring fails', async () => {
    query.mockRejectedValueOnce(new Error('Permission query failed'));

    const { result } = renderHook(useUserLocation);

    await waitFor(() => expect(result.current.status).toBe('success'));
  });

  it('stops listening on unmount and requests coordinates again on remount', async () => {
    const { result, unmount } = renderHook(useUserLocation);
    await waitFor(() => expect(result.current.status).toBe('success'));

    act(() => simulateLocationPermissionChange(permission, 'denied'));
    unmount();
    simulateLocationPermissionChange(permission, 'granted');
    expect(getCurrentPosition).toHaveBeenCalledOnce();

    const { result: remounted } = renderHook(useUserLocation);
    await waitFor(() => expect(remounted.current.status).toBe('success'));
  });
});
