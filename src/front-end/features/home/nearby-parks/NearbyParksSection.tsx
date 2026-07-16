import riverMotif from '../../../assets/overlays/river-motif.svg';
import { CarouselCard } from '../../../components/molecules/carousel-card/CarouselCard.tsx';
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
          <CarouselCard
            parkName="North York Moors"
            imageSrc="/placeholder-park-one.webp"
            imageAlt="Placeholder landscape"
            temperatureCelsius={14}
            distanceMiles={28}
          />

          <CarouselCard
            parkName="Peak District"
            imageSrc="/placeholder-park-two.webp"
            imageAlt="Placeholder landscape"
            temperatureCelsius={12}
            distanceMiles={41}
          />

          <CarouselCard
            parkName="Yorkshire Dales"
            imageSrc="/placeholder-park-three.webp"
            imageAlt="Placeholder landscape"
            temperatureCelsius={10}
            distanceMiles={53}
          />
        </HomePageCarousel>
      </div>
    </section>
  );
}
