import type { Dispatch, SetStateAction } from 'react';

export type SplashScreenPhase = 'visible' | 'leaving' | 'hidden';

export type SplashScreenState = {
  splashPhase: SplashScreenPhase;
  setSplashPhase: Dispatch<SetStateAction<SplashScreenPhase>>;
};
