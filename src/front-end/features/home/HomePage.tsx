import homeBanner from '../../assets/banners/home-banner.webp';

import { BannerImage } from '../../components/atoms/banner-images/BannerImage.tsx';
import { NearbyParksSection } from './nearby-parks/NearbyParksSection.tsx';

import * as styles from './homePage.css.ts';

export function HomePage() {
  return (
    <main className={styles.page}>
      <div className={styles.bannerFrame}>
        <BannerImage
          className={styles.banner}
          src={homeBanner}
          alt="Two hikers overlooking rolling countryside"
        />
      </div>

      <NearbyParksSection />
    </main>
  );
}
