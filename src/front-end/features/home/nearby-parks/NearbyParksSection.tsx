import placeholderParkImage from '../../../assets/background/splash-page/moorland_splash_background.webp';
import riverMotif from '../../../assets/overlays/river-motif.svg';
import { CarouselCard } from '../../../components/molecules/carousel-card/CarouselCard.tsx';
import { SectionIntro } from '../../../components/molecules/section-intro/SectionIntro.tsx';
import { HomePageCarousel } from '../../../components/organisms/home-page-carousel/HomePageCarousel.tsx';
import { findNearestParkPoints } from '../../../utilities/findNearestParkPoints.ts';
import { useUserLocation } from './hooks/useUserLocation.ts';
import { useWeatherDataCache } from './hooks/useWeatherDataCache.ts';
import * as styles from './nearbyParksSection.css.ts';

export function NearbyParksSection() {
  const weatherQuery = useWeatherDataCache();

  const userLocation = useUserLocation();

  const isPending = weatherQuery.isPending || userLocation.isPending;

  if (isPending) {
    return <p>Finding nearby national parks…</p>;
  }

  if (weatherQuery.isError || !weatherQuery.data || !userLocation.coordinate) {
    return <p>Nearby park information is unavailable.</p>;
  }

  const nearestPoints = findNearestParkPoints({
    userCoordinate: userLocation.coordinate,
    weatherData: weatherQuery.data,
    limit: 3,
  });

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
        <HomePageCarousel ariaLabel="Nearby national park locations">
          {nearestPoints.map(({ park, point, distanceMiles }) => (
            <CarouselCard
              key={`${park.id}-${point.id}`}
              parkName={park.name}
              pointName={point.name}
              imageSrc={placeholderParkImage}
              imageAlt="Placeholder national park landscape"
              temperatureCelsius={point.weather.temperature.value}
              distanceMiles={distanceMiles}
            />
          ))}
        </HomePageCarousel>
      </div>
    </section>
  );
}
