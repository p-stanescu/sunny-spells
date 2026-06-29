// hooks/useSplashScreen.ts
import { useEffect, useState } from 'react';
import { type SplashScreenState } from './types/SplashScreenHookTypes.ts';

const SPLASH_DURATION = 1300;

export function useSplashScreen(): SplashScreenState {
  const [isLeaving, setIsLeaving] = useState(false);

  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLeaving(true), SPLASH_DURATION);
    return (): void => window.clearTimeout(timer);
  }, []);

  const handleTransitionEnd = (e: React.TransitionEvent): void => {
    if (e.propertyName === 'opacity') setIsVisible(false);
  };

  return { isLeaving, isVisible, handleTransitionEnd };
}
