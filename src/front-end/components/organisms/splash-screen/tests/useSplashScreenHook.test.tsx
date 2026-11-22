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
  const originalUrl = window.location.href;

  beforeEach(() => {
    vi.useFakeTimers();
    window.history.replaceState(null, '', '/');
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    window.history.replaceState(null, '', originalUrl);
  });

  it('should show the splash initially', () => {
    render(<SplashScreen />);

    expect(screen.getByRole('heading', { name: 'Sunny spells' })).toBeVisible();
  });

  it('should preserve the splash through the home redirect, then fade and remove it', () => {
    const { rerender } = render(<SplashScreen />);

    const splashScreen = screen.getByRole('main');

    window.history.replaceState(null, '', '/home');
    rerender(<SplashScreen />);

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

  const directLinkTestCases = [
    { testPathname: '/home' },
    { testPathname: '/national-parks' },
  ];

  it.each(directLinkTestCases)(
    'should keep the splash hidden when opening $testPathname directly',
    ({ testPathname }) => {
      window.history.replaceState(null, '', testPathname);

      render(<SplashScreen />);

      const actualSplashScreen = screen.queryByRole('main');

      expect(actualSplashScreen).not.toBeInTheDocument();

      act(() => {
        vi.advanceTimersByTime(splashDuration);
      });

      const actualSplashAfterDuration = screen.queryByRole('main');

      expect(actualSplashAfterDuration).not.toBeInTheDocument();
    },
  );
});
