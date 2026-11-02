// Load shared page spacing before component-specific responsive overrides.
import * as styles from './homePage.css.ts';

import homeBanner from '../../assets/banners/home-banner.webp';
import riverMotif from '../../assets/overlays/river-motif.svg';

import { Image } from '../../components/atoms/image/Image.tsx';
import { Heading } from '../../components/atoms/typorgraphy/heading/heading.tsx';
import { NationalParksCarouselContainer } from './national-parks-carousel/NationalParksCarouselContainer.tsx';

export function HomePage() {
  return (
    <main className={styles.homePage}>
      <Image
        className={styles.bannerImage}
        src={homeBanner}
        alt="Two hikers with backpacks looking across a valley of fields and wooded hills"
        loading="eager"
      />

      <header className={styles.header}>
        <Heading headingSize="h2" className={styles.homeHeading}>
          National parks near you
        </Heading>

        <div className={styles.headerContent}>
          <p>Explore and discover the current conditions of nearby parks</p>
        </div>

        <Image
          src={riverMotif}
          alt=""
          className={styles.introOverlay}
          loading="eager"
        />
      </header>

      <NationalParksCarouselContainer className={styles.nearbyParks} />
    </main>
  );
}
