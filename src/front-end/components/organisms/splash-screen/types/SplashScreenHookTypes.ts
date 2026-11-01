import type { Dispatch, SetStateAction } from 'react';

export type SplashScreenState = {
  isLeaving: boolean;
  isVisible: boolean;
  setIsVisible: Dispatch<SetStateAction<boolean>>;
};
