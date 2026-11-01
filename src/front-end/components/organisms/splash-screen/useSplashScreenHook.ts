import { useEffect, useState } from 'react';
import { type SplashScreenState } from './types/SplashScreenHookTypes.ts';

/**
 * Controls the visibility and transition state of the {@link SplashScreen} organism.
 *
 * Initialises with the splash fully visible, then after {@link SPLASH_DURATION}ms
 * triggers the leaving transition. Once the opacity transition ends, the splash
 * is removed from the DOM.
 *
 * @returns {SplashScreenState} The current transition state and visibility setter
 *
 * @example
 * const { isLeaving, isVisible, setIsVisible } = useSplashScreenHook();
 */

export const SPLASH_DURATION = 3300;

export function useSplashScreenHook(): SplashScreenState {
  const [isLeaving, setIsLeaving] = useState(false);

  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLeaving(true);
    }, SPLASH_DURATION);

    return (): void => {
      window.clearTimeout(timer);
    };
  }, []);

  const splashScreenState = { isLeaving, isVisible, setIsVisible };

  return splashScreenState;
}
