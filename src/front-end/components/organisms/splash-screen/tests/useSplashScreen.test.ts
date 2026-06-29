import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useSplashScreen } from '../useSplashScreen.ts';

describe('useSplashScreen', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('starts visible and not leaving', () => {
    const { result } = renderHook(() => useSplashScreen());

    expect(result.current.isVisible).toBe(true);
    expect(result.current.isLeaving).toBe(false);
  });

  it('sets isLeaving to true after the splash duration', () => {
    const { result } = renderHook(() => useSplashScreen());

    act(() => vi.advanceTimersByTime(1300));

    expect(result.current.isLeaving).toBe(true);
  });

  it('sets isVisible to false when opacity transition ends', () => {
    const { result } = renderHook(() => useSplashScreen());

    act(() => {
      result.current.handleTransitionEnd({
        propertyName: 'opacity',
      } as React.TransitionEvent);
    });

    expect(result.current.isVisible).toBe(false);
  });

  it('does not hide when a non-opacity transition ends', () => {
    const { result } = renderHook(() => useSplashScreen());

    act(() => {
      result.current.handleTransitionEnd({
        propertyName: 'filter',
      } as React.TransitionEvent);
    });

    expect(result.current.isVisible).toBe(true);
  });

  it('clears the timer on unmount', () => {
    const clearTimeoutSpy = vi.spyOn(window, 'clearTimeout');

    const { unmount } = renderHook(() => useSplashScreen());

    unmount();

    expect(clearTimeoutSpy).toHaveBeenCalled();
  });
});
