import moorlandBackground from '../../../assets/background/splash-page/moorland_splash_background.webp';
import splashRouteOverlay from '../../../assets/overlays/sunny-spells-overlay.svg';

import { BackgroundImage } from '../../atoms/backgrounds/backgroundImage.tsx';
import { OverlayImage } from '../../atoms/overlays/overlayImage.tsx';
import { Heading } from '../../atoms/typorgraphy/heading/heading.tsx';
import { Subheading } from '../../atoms/typorgraphy/subheading/subheading.tsx';
import { useSplashScreenHook } from './useSplashScreenHook.ts';

import * as styles from './splashScreen.css.ts';

type SplashScreenProps = {
  onComplete?: () => void;
};

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const { isLeaving, isVisible, handleTransitionEnd } = useSplashScreenHook();

  if (!isVisible) return null;

  const splashClassName = isLeaving ? styles.splashLeaving : styles.splash;

  return (
    <main
      className={splashClassName}
      onTransitionEnd={(event) => {
        if (event.currentTarget !== event.target) {
          return;
        }

        handleTransitionEnd();
        onComplete?.();
      }}
    >
      <BackgroundImage
        className={styles.background}
        src={moorlandBackground}
        alt=""
      />

      <section className={styles.content}>
        <div className={styles.titleFrame}>
          <OverlayImage
            className={styles.overlay}
            src={splashRouteOverlay}
            alt=""
          />

          <div className={styles.textStack}>
            <Heading headingSize="h1" className={styles.heading}>
              Sunny spells
            </Heading>

            <Subheading subheadingSize="h3" className={styles.subheading}>
              <span className={styles.subheadingLine}>Find your next</span>

              <span className={styles.subheadingLine}>
                great outdoor adventure
              </span>
            </Subheading>
          </div>
        </div>
      </section>
    </main>
  );
}
