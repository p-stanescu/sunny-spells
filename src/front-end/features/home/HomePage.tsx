import homeBanner from '../../assets/banners/home-banner.webp';
import riverMotif from '../../assets/overlays/river-motif.svg';

import { BannerImage } from '../../components/atoms/banner-images/BannerImage.tsx';
import { Heading } from '../../components/atoms/typorgraphy/heading/heading.tsx';
import { OverlayImage } from '../../components/atoms/overlays/overlayImage.tsx';
import { HomePageContainer } from '../../components/molecules/home-page-container/HomePageContainer.tsx';
import { NationalParksCarouselContainer } from './national-parks-carousel/NationalParksCarouselContainer.tsx';

import * as styles from './homePage.css.ts';

export function HomePage() {
  return (
    <HomePageContainer>
      <div className={styles.bannerContainer}>
        <BannerImage className={styles.bannerImage} src={homeBanner} alt="" />
      </div>

      <header className={styles.intro}>
        <Heading headingSize="h2" className={styles.introHeading}>
          National parks near you
        </Heading>

        <div className={styles.introContent}>
          <p>Explore nearby parks and discover the current conditions.</p>
        </div>

        <OverlayImage src={riverMotif} alt="" className={styles.introOverlay} />
      </header>

      <NationalParksCarouselContainer />
    </HomePageContainer>
  );
}
