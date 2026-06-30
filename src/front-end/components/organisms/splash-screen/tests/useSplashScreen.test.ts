import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useSplashScreenHook } from '../useSplashScreenHook.ts';

describe('useSplashScreen', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('starts visible and not leaving', () => {
    const { result } = renderHook(() => useSplashScreenHook());

    expect(result.current.isVisible).toBe(true);
    expect(result.current.isLeaving).toBe(false);
  });

  it('sets isLeaving to true after the splash duration', () => {
    const { result } = renderHook(() => useSplashScreenHook());

    act(() => vi.advanceTimersByTime(1300));

    expect(result.current.isLeaving).toBe(true);
  });

  it('sets isVisible to false when transition ends', () => {
    const { result } = renderHook(() => useSplashScreenHook());

    act(() => result.current.handleTransitionEnd());

    expect(result.current.isVisible).toBe(false);
  });

  it('clears the timer on unmount', () => {
    const clearTimeoutSpy = vi.spyOn(window, 'clearTimeout');

    const { unmount } = renderHook(() => useSplashScreenHook());

    unmount();

    expect(clearTimeoutSpy).toHaveBeenCalled();
  });
});
