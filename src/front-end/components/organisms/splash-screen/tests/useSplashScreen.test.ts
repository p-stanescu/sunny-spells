import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { useSplashScreenHook } from '../useSplashScreenHook.ts';

describe('useSplashScreenHook', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('starts in the visible phase', () => {
    const { result } = renderHook(() => useSplashScreenHook());

    expect(result.current.splashPhase).toBe('visible');
  });

  it('enters the leaving phase after the splash duration', () => {
    const { result } = renderHook(() => useSplashScreenHook());

    act(() => {
      vi.advanceTimersByTime(3300);
    });

    expect(result.current.splashPhase).toBe('leaving');
  });

  it('enters the hidden phase through the phase setter', () => {
    const { result } = renderHook(() => useSplashScreenHook());

    act(() => {
      result.current.setSplashPhase('hidden');
    });

    expect(result.current.splashPhase).toBe('hidden');
  });

  it('clears the timer on unmount', () => {
    const clearTimeoutSpy = vi.spyOn(window, 'clearTimeout');

    const { unmount } = renderHook(() => useSplashScreenHook());

    unmount();

    expect(clearTimeoutSpy).toHaveBeenCalled();
  });
});
