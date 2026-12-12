import { useEffect, useState } from 'react';
import { type SplashScreenState } from './types/SplashScreenHookTypes.ts';
import type { SplashScreenPhase } from './types/SplashScreenPhase.ts';

export const splashDuration = 3300;

/**
 * Controls the visibility and transition state of the home splash screen.
 *
 * Shows the splash only when initially opened at the root path, preserving it
 * through the redirect to home. After the splash duration, the leaving transition
 * starts. Direct links to other paths start hidden.
 *
 * @returns {SplashScreenState} The current splash phase and its setter
 */

export function useSplashScreenHook(): SplashScreenState {
  const [splashPhase, setSplashPhase] = useState<SplashScreenPhase>(() =>
    window.location.pathname === '/' ? 'visible' : 'hidden',
  );

  useEffect(() => {
    if (splashPhase !== 'visible') return;

    const splashFadeTimeout = window.setTimeout(() => {
      setSplashPhase('leaving');
    }, splashDuration);

    return (): void => window.clearTimeout(splashFadeTimeout);
  }, [splashPhase]);

  return { splashPhase, setSplashPhase };
}
