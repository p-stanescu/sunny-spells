import riverMotif from '../../../assets/overlays/river-motif.svg';
import { SectionIntro } from '../../../components/molecules/section-intro/SectionIntro.tsx';

import * as styles from './nearbyParksSection.css.ts';

export function NearbyParksSection() {
  return (
    <section className={styles.section}>
      <SectionIntro
        heading="National parks near you"
        overlaySrc={riverMotif}
        className={styles.intro}
        headingClassName={styles.heading}
        contentClassName={styles.content}
        overlayClassName={styles.overlay}
      >
        <p>Explore nearby parks and discover the current conditions.</p>
      </SectionIntro>
    </section>
  );
}
