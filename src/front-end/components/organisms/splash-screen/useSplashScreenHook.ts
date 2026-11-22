import { useEffect, useState } from 'react';
import { type SplashScreenState } from './types/SplashScreenHookTypes.ts';
import type { SplashScreenPhase } from './types/SplashScreenPhase.ts';

export const splashDuration = 3300;

/**
 * Controls the visibility and transition state of the {@link SplashScreen} organism.
 *
 * Shows the splash only when initially opened at the root path, preserving it
 * through the redirect to home. After the splash duration, the leaving transition
 * starts. Direct links to other paths start hidden.
 *
 * @returns {SplashScreenState} The current splash phase and its setter
 */

export function useSplashScreenHook(): SplashScreenState {
  const initialSplashPhase: SplashScreenPhase =
    window.location.pathname === '/' ? 'visible' : 'hidden';

  const [splashPhase, setSplashPhase] =
    useState<SplashScreenPhase>(initialSplashPhase);

  useEffect(() => {
    const splashFadeTimeout = window.setTimeout(() => {
      setSplashPhase((currentPhase) =>
        currentPhase === 'visible' ? 'leaving' : currentPhase,
      );
    }, splashDuration);

    return (): void => window.clearTimeout(splashFadeTimeout);
  }, []);

  return { splashPhase, setSplashPhase };
}
