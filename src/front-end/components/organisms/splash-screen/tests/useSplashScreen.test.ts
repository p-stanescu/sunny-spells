import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import {
  SPLASH_DURATION,
  useSplashScreenHook,
} from '../useSplashScreenHook.ts';

describe('useSplashScreenHook', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('starts with the visible variable set to true and for the leaving one to false', () => {
    const { result } = renderHook(() => useSplashScreenHook());

    expect(result.current.isVisible).toBe(true);
    expect(result.current.isLeaving).toBe(false);
  });

  it('sets isLeaving to true after the splash duration', () => {
    const { result } = renderHook(() => useSplashScreenHook());

    act(() => {
      vi.advanceTimersByTime(SPLASH_DURATION);
    });

    expect(result.current.isLeaving).toBe(true);
  });

  it('sets isVisible to false through the visibility setter', () => {
    const { result } = renderHook(() => useSplashScreenHook());

    act(() => {
      result.current.setIsVisible(false);
    });

    expect(result.current.isVisible).toBe(false);
  });

  it('clears the timer on unmount', () => {
    const clearTimeoutSpy = vi.spyOn(window, 'clearTimeout');

    const { unmount } = renderHook(() => useSplashScreenHook());

    unmount();

    expect(clearTimeoutSpy).toHaveBeenCalled();
  });
});
