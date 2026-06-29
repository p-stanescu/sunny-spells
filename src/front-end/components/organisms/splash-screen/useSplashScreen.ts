import { useEffect, useState } from 'react';
import { type SplashScreenState } from './types/SplashScreenHookTypes.ts';

/**
 * Controls the visibility and transition state of the {@link SplashScreen} organism.
 *
 * Initialises with the splash fully visible, then after {@link SPLASH_DURATION}ms
 * triggers the leaving transition. Once the opacity transition ends, the splash
 * is removed from the DOM entirely.
 *
 * @returns {SplashScreenState} The current transition state and transition end handler
 *
 * @example
 * const { isLeaving, isVisible, handleTransitionEnd } = useSplashScreen();
 */
export function useSplashScreen(): SplashScreenState {
  const [isLeaving, setIsLeaving] = useState(false);

  const [isVisible, setIsVisible] = useState(true);

  const SPLASH_DURATION = 1300;

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLeaving(true), SPLASH_DURATION);
    return (): void => window.clearTimeout(timer);
  }, []);

  const handleTransitionEnd = (): void => setIsVisible(false);

  return { isLeaving, isVisible, handleTransitionEnd };
}
