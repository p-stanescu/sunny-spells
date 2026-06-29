export type SplashScreenState = {
  isLeaving: boolean;
  isVisible: boolean;
  handleTransitionEnd: (e: React.TransitionEvent) => void;
};
