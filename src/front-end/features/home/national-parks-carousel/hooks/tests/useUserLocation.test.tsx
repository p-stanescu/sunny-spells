import { act, renderHook, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { useUserLocation } from '../useUserLocation.ts';

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('useUserLocation: success test cases', () => {
  it('aborts the listener on unmount', async () => {
    const permissionStatus = Object.assign(new EventTarget(), {
      state: 'granted',
    });

    const addEventListener = vi.spyOn(permissionStatus, 'addEventListener');

    vi.stubGlobal('navigator', {
      geolocation: { getCurrentPosition: vi.fn() },
      permissions: { query: vi.fn().mockResolvedValue(permissionStatus) },
    });

    const { unmount } = renderHook(() => useUserLocation());

    await waitFor(() => expect(addEventListener).toHaveBeenCalledOnce());

    const options = addEventListener.mock
      .calls[0][2] as AddEventListenerOptions;

    expect(options.signal?.aborted).toBe(false);
    unmount();
    expect(options.signal?.aborted).toBe(true);
  });

  it('passes an aborted signal when the permission query finishes after unmount', async () => {
    const permissionStatus = Object.assign(new EventTarget(), {
      state: 'granted' as PermissionState,
    });

    const addEventListener = vi.spyOn(permissionStatus, 'addEventListener');
    let resolvePermission!: (status: EventTarget) => void;
    const permissionQuery = new Promise<EventTarget>((resolve) => {
      resolvePermission = resolve;
    });

    vi.stubGlobal('navigator', {
      geolocation: { getCurrentPosition: vi.fn() },
      permissions: { query: vi.fn().mockReturnValue(permissionQuery) },
    });

    const { unmount } = renderHook(() => useUserLocation());
    unmount();

    await act(async () => {
      resolvePermission(permissionStatus);
    });

    expect(addEventListener).toHaveBeenCalledOnce();
    const options = addEventListener.mock
      .calls[0][2] as AddEventListenerOptions;
    expect(options.signal?.aborted).toBe(true);
  });
});

describe('useUserLocation: failure test cases', () => {
  it('does not initialise permissions when geolocation is unsupported', () => {
    const query = vi.fn();

    vi.stubGlobal('navigator', { permissions: { query } });

    const { unmount } = renderHook(() => useUserLocation());

    expect(query).not.toHaveBeenCalled();
    unmount();
  });
});
