import { Heading } from '../../components/atoms/typorgraphy/heading/heading.tsx';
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
      onTransitionEnd={() => {
        setSplashPhase('hidden');
      }}
    >
      <section className={styles.overlay}>
        <Heading headingSize="h1" className={styles.heading}>
          Sunny spells
        </Heading>

        <Heading headingSize="h3" className={styles.subheading}>
          Find your next
          <br />
          great outdoor adventure
        </Heading>
      </section>
    </main>
  );
}
