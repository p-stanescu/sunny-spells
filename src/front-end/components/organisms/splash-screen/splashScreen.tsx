import moorlandBackground from '../../../assets/background/splash-page/moorland_splash_background.webp';
import splashRouteOverlay from '../../../assets/overlays/sunny-spells-overlay.svg';

import { Image } from '../../atoms/image/Image.tsx';
import { Heading } from '../../atoms/typorgraphy/heading/heading.tsx';
import { useSplashScreenHook } from './useSplashScreenHook.ts';

import * as styles from './splashScreen.css.ts';

export function SplashScreen() {
  const { splashPhase, setSplashPhase } = useSplashScreenHook();

  if (splashPhase === 'hidden') return null;

  const splashClassName =
    splashPhase === 'leaving' ? styles.splashLeaving : styles.splash;

  return (
    <main
      className={splashClassName}
      onTransitionEnd={(event) => {
        if (event.currentTarget !== event.target) {
          return;
        }

        setSplashPhase('hidden');
      }}
    >
      <Image
        className={styles.background}
        src={moorlandBackground}
        alt=""
        loading="eager"
      />

      <section className={styles.content}>
        <Image
          className={styles.overlay}
          src={splashRouteOverlay}
          alt=""
          loading="eager"
        />

        <div className={styles.textStack}>
          <Heading headingSize="h1" className={styles.heading}>
            Sunny spells
          </Heading>

          <Heading headingSize="h3" className={styles.subheading}>
            <span>Find your next</span>

            <span>great outdoor adventure</span>
          </Heading>
        </div>
      </section>
    </main>
  );
}
