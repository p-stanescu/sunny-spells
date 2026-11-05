import type { Dispatch, SetStateAction } from 'react';
import type { SplashScreenPhase } from './SplashScreenPhase.ts';

export type SplashScreenState = {
  splashPhase: SplashScreenPhase;
  setSplashPhase: Dispatch<SetStateAction<SplashScreenPhase>>;
};
