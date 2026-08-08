import homeBanner from '../../assets/banners/home-banner.webp';

import { BannerImage } from '../../components/atoms/banner-images/BannerImage.tsx';
import { BannerContainer } from '../../components/molecules/banner-container/BannerContainer.tsx';
import { HomePageContainer } from '../../components/molecules/home-page-container/HomePageContainer.tsx';
import { NearbyParksSection } from './nearby-parks/NearbyParksSection.tsx';

import * as styles from './homePage.css.ts';

export function HomePage() {
  return (
    <HomePageContainer>
      <BannerContainer>
        <BannerImage
          className={styles.banner}
          src={homeBanner}
          alt="Two hikers overlooking rolling countryside"
        />
      </BannerContainer>

      <NearbyParksSection />
    </HomePageContainer>
  );
}
