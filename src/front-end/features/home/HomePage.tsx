import homeBanner from '../../assets/banners/home-banner.webp';
import riverMotif from '../../assets/overlays/river-motif.svg';

import { BannerImage } from '../../components/atoms/banner-images/BannerImage.tsx';
import { BannerContainer } from '../../components/molecules/banner-container/BannerContainer.tsx';
import { HomePageContainer } from '../../components/molecules/home-page-container/HomePageContainer.tsx';
import { SectionIntro } from '../../components/molecules/section-intro/SectionIntro.tsx';
import { NationalParksCarouselContainer } from './national-parks-carousel/NationalParksCarouselContainer.tsx';

import * as styles from './homePage.css.ts';

export function HomePage() {
  return (
    <HomePageContainer>
      <BannerContainer>
        <BannerImage
          className={styles.bannerImage}
          src={homeBanner}
          alt="Two hikers overlooking rolling countryside"
        />
      </BannerContainer>

      <SectionIntro
        heading="National parks near you"
        overlaySrc={riverMotif}
        className={styles.intro}
        headingClassName={styles.introHeading}
        contentClassName={styles.introContent}
        overlayClassName={styles.introOverlay}
      >
        <p>Explore nearby parks and discover the current conditions.</p>
      </SectionIntro>

      <NationalParksCarouselContainer />
    </HomePageContainer>
  );
}
