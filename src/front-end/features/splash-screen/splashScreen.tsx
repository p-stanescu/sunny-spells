import { useEffect, useState } from 'react';

import moorlandBackground from '../../assets/background/splash-page/moorland_splash_background.webp';
import { BackgroundImage } from '../../components/atoms/backgroundImage.tsx';
import * as styles from './splashScreen.css.ts';

export function SplashScreen() {
  const [isLeaving, setIsLeaving] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLeaving(true);
    }, 1300);

    return () => window.clearTimeout(timer);
  }, []);

  if (!isVisible) {
    return null;
  }

  return (
    <div
      className={isLeaving ? styles.splashLeaving : styles.splash}
      onTransitionEnd={() => setIsVisible(false)}
    >
      <BackgroundImage src={moorlandBackground} alt="" />
    </div>
  );
}
