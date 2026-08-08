import type { ReactNode } from 'react';

import riverMotif from '../../../assets/overlays/river-motif.svg';
import { CarouselCard } from '../../../components/molecules/carousel-card/CarouselCard.tsx';
import { ErrorStatusCard } from '../../../components/molecules/error-status-card/ErrorStatusCard.tsx';
import { LoadingStatusCard } from '../../../components/molecules/loading-status-card/LoadingStatusCard.tsx';
import { LocationErrorCard } from '../../../components/molecules/location-error-card/LocationErrorCard.tsx';
import { SectionIntro } from '../../../components/molecules/section-intro/SectionIntro.tsx';
import { HomePageCarousel } from '../../../components/organisms/home-page-carousel/HomePageCarousel.tsx';
import { findNearestParkPoints } from '../../../utilities/findNearestParkPoints.ts';
import { getNationalParkImage } from './getNationalParkImage.ts';
import { useUserLocation } from './hooks/useUserLocation.ts';
import { useWeatherDataCache } from './hooks/useWeatherDataCache.ts';
import * as styles from './nearbyParksSection.css.ts';

const LOCATION_ACCESS_OFF_DESCRIPTION =
  "To see which national parks are near you, please grant the app permission to access your location. It's only used to sort the list, and never stored.";

const LOCATION_UNAVAILABLE_DESCRIPTION =
  'Your device could not provide its current location. Check that location services are enabled, then reload the app.';

export function NearbyParksSection() {
  const weatherQuery = useWeatherDataCache();

  const userLocation = useUserLocation();

  let nearbyParksContent: ReactNode;

  const locationAccessIsOff = userLocation.hasLocationAccess === false;

  const currentLocationIsUnavailable = userLocation.error !== null;

  const dataIsPending = weatherQuery.isPending || userLocation.isPending;

  if (locationAccessIsOff) {
    nearbyParksContent = (
      <LocationErrorCard
        heading="Location access is off"
        description={LOCATION_ACCESS_OFF_DESCRIPTION}
      />
    );
  } else if (currentLocationIsUnavailable) {
    nearbyParksContent = (
      <LocationErrorCard
        heading="Location is unavailable"
        description={LOCATION_UNAVAILABLE_DESCRIPTION}
      />
    );
  } else if (dataIsPending) {
    nearbyParksContent = (
      <LoadingStatusCard
        heading="Loading nearby parks"
        description="Fetching the latest conditions from the park service."
      />
    );
  } else if (
    weatherQuery.isError ||
    weatherQuery.data === undefined ||
    userLocation.coordinate === null
  ) {
    nearbyParksContent = (
      <ErrorStatusCard
        heading="Nearby park information is unavailable"
        description="We couldn't load the latest park conditions. Please try again shortly."
      />
    );
  } else {
    const nearestPoints = findNearestParkPoints({
      userCoordinate: userLocation.coordinate,
      weatherData: weatherQuery.data,
      limit: 3,
    });

    nearbyParksContent = (
      <HomePageCarousel ariaLabel="Nearby national park locations">
        {nearestPoints.map(({ park, point, distanceMiles }) => {
          const nationalParkImage = getNationalParkImage(park.id);

          const nationalParkImageAlt = `${park.name} landscape`;

          return (
            <CarouselCard
              key={`${park.id}-${point.id}`}
              parkName={park.name}
              pointName={point.name}
              imageSrc={nationalParkImage}
              imageAlt={nationalParkImageAlt}
              temperatureCelsius={point.weather.temperature.value}
              distanceMiles={distanceMiles}
            />
          );
        })}
      </HomePageCarousel>
    );
  }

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

      <div className={styles.carouselContainer}>{nearbyParksContent}</div>
    </section>
  );
}
