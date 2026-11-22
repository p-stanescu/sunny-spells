import '@testing-library/jest-dom/vitest';
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { splashLeaving } from '../splashScreen.css.ts';
import { SplashScreen } from '../splashScreen.tsx';
import { splashDuration } from '../useSplashScreenHook.ts';

describe('SplashScreen unit test cases', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it('should show the splash initially', () => {
    render(<SplashScreen />);

    expect(screen.getByRole('heading', { name: 'Sunny spells' })).toBeVisible();
  });

  it('should start fading after the splash duration and remove the splash when the transition ends', () => {
    render(<SplashScreen />);

    const splashScreen = screen.getByRole('main');

    act(() => {
      vi.advanceTimersByTime(splashDuration - 1);
    });

    expect(splashScreen).not.toHaveClass(splashLeaving);

    act(() => {
      vi.advanceTimersByTime(1);
    });

    expect(splashScreen).toHaveClass(splashLeaving);
    expect(splashScreen).toBeInTheDocument();

    // JSDOM does not run CSS transitions, so dispatch the browser's completion event.
    fireEvent.transitionEnd(splashScreen, { propertyName: 'opacity' });

    expect(screen.queryByRole('main')).not.toBeInTheDocument();
  });
});
