import moorlandBackground from '../../../assets/background/splash-page/moorland_splash_background.webp';

import * as styles from './splashScreen.css.ts';

import { BackgroundImage } from '../../atoms/backgrounds/backgroundImage.tsx';
import { Heading } from '../../atoms/typorgraphy/heading/heading.tsx';
import { Subheading } from '../../atoms/typorgraphy/subheading/subheading.tsx';
import { useSplashScreenHook } from './useSplashScreenHook.ts';

export function SplashScreen() {
  const { isLeaving, isVisible, handleTransitionEnd } = useSplashScreenHook();

  if (!isVisible) return null;

  const splashClassName = isLeaving ? styles.splashLeaving : styles.splash;

  return (
    <div className={splashClassName} onTransitionEnd={handleTransitionEnd}>
      <BackgroundImage
        className={styles.background}
        src={moorlandBackground}
        alt=""
      />

      <section className={styles.content}>
        <header className={styles.textStack}>
          <Heading headingSize="h1">Sunny spells</Heading>
          <Subheading subheadingSize="h4">
            Find your next great outdoors
          </Subheading>
        </header>
      </section>
    </div>
  );
}
