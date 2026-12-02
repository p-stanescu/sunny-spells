import * as styles from './homePage.css.ts';

import homeBanner from '../../images/banners/home-banner.webp';
import riverMotif from '../../images/overlays/river-motif.webp';

import { Image } from '../../components/atoms/image/Image.tsx';
import { Heading } from '../../components/atoms/typorgraphy/heading/heading.tsx';
import { HomeTemplate } from '../../components/template/home/HomeTemplate.tsx';
import { NearbyNationalParksContainer } from './nearby-national-parks-container/NearbyNationalParksContainer.tsx';

export function HomePage() {
  return (
    <HomeTemplate>
      <Image
        className={styles.bannerImage}
        src={homeBanner}
        alt="Two hikers with backpacks looking across a valley of fields and wooded hills"
        loading="eager"
        fetchPriority="high"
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
          alt="Illustration of a winding river bordered by reeds"
          className={styles.introOverlay}
          loading="eager"
        />
      </header>

      <NearbyNationalParksContainer />
    </HomeTemplate>
  );
}
