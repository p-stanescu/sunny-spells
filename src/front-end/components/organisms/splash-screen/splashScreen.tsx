// organisms/SplashScreen/splashScreen.tsx
import moorlandBackground from '../../../assets/background/splash-page/moorland_splash_background.webp';

import * as styles from './splashScreen.css.ts';

import { BackgroundImage } from '../../atoms/backgroundImage.tsx';
import { useSplashScreen } from './useSplashScreen.ts';

export function SplashScreen() {
  const { isLeaving, isVisible, handleTransitionEnd } = useSplashScreen();

  if (isVisible === false) return null;

  return (
    <div
      className={isLeaving ? styles.splashLeaving : styles.splash}
      onTransitionEnd={handleTransitionEnd}
    >
      <BackgroundImage src={moorlandBackground} alt="" />
    </div>
  );
}
