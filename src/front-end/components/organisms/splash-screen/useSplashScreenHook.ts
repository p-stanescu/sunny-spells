import { useEffect, useState } from 'react';
import { type SplashScreenState } from './types/SplashScreenHookTypes.ts';
import type { SplashScreenPhase } from './types/SplashScreenPhase.ts';

export const splashDuration = 3300;

/**
 * Controls the visibility and transition state of the {@link SplashScreen} organism.
 *
 * Initialises with the splash fully visible, then after 3300ms
 * triggers the leaving transition. Once the opacity transition ends, the splash
 * is removed from the DOM.
 *
 * @returns {SplashScreenState} The current splash phase and its setter
 */

export function useSplashScreenHook(): SplashScreenState {
  const [splashPhase, setSplashPhase] = useState<SplashScreenPhase>('visible');

  useEffect(() => {
    const splashFadeTimeout: number = window.setTimeout((): void => {
      setSplashPhase('leaving');
    }, splashDuration);

    return (): void => {
      window.clearTimeout(splashFadeTimeout);
    };
  }, []);

  return { splashPhase, setSplashPhase };
}
