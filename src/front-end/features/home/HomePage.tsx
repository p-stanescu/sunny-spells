import * as styles from './homePage.css.ts';
import { pageHeading } from '../../global-styles/global.css.ts';

import homeBanner from '../../images/banners/home-banner.webp';
import riverMotif from '../../images/overlays/river-motif.webp';

import { Image } from '../../components/atoms/image/Image.tsx';
import { Heading } from '../../components/atoms/typorgraphy/heading/heading.tsx';
import { NearbyNationalParksContainer } from './nearby-national-parks-container/NearbyNationalParksContainer.tsx';

export function HomePage() {
  return (
    <main className={styles.homePageLayout}>
      <div className={styles.homeIntroduction}>
        <Image
          className={styles.bannerImage}
          src={homeBanner}
          alt="Two hikers with backpacks looking across a valley of fields and wooded hills"
          loading="eager"
          fetchPriority="high"
        />

        <header className={styles.header}>
          <Heading headingSize="h1" className={pageHeading}>
            National parks near you
          </Heading>

          <p>Explore and discover the current conditions of nearby parks</p>

          <Image
            className={styles.riverOverlay}
            src={riverMotif}
            alt="Illustration of a winding river bordered by reeds"
            loading="eager"
          />
        </header>
      </div>

      <NearbyNationalParksContainer />
    </main>
  );
}
