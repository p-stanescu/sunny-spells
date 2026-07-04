import riverMotif from '../../../assets/overlays/river-motif.svg';
import { SectionIntro } from '../../../components/molecules/section-intro/SectionIntro.tsx';
import { HomePageCarousel } from '../../../components/organisms/home-page-carousel/HomePageCarousel.tsx';

import * as styles from './nearbyParksSection.css.ts';

export function NearbyParksSection() {
  return (
    <section className={styles.section}>
      <div className={styles.introContainer}>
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
      </div>

      <div className={styles.carouselContainer}>
        <HomePageCarousel ariaLabel="Nearby national parks">
          <div>Temporary slide one</div>
          <div>Temporary slide two</div>
          <div>Temporary slide three</div>
        </HomePageCarousel>
      </div>
    </section>
  );
}
