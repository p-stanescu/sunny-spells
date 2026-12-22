import { useEffect, useState } from 'react';
import { type SplashScreenState } from './types/SplashScreenHookTypes.ts';
import type { SplashScreenPhase } from './types/SplashScreenPhase.ts';

export const splashDuration = 330000;

const getInitialSplashPhase = (): SplashScreenPhase =>
  window.location.pathname === '/' ? 'visible' : 'hidden';

export function useSplashScreenHook(): SplashScreenState {
  // Read the entry path once so the redirect to /home doesn't dismiss the splash.
  const [splashPhase, setSplashPhase] = useState(getInitialSplashPhase);

  useEffect(() => {
    if (splashPhase !== 'visible') return;

    const splashFadeTimeout = window.setTimeout(() => {
      setSplashPhase('leaving');
    }, splashDuration);

    return (): void => window.clearTimeout(splashFadeTimeout);
  }, [splashPhase]);

  return { splashPhase, setSplashPhase };
}
