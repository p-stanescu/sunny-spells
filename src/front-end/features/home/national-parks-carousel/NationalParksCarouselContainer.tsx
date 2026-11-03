// Load outer spacing before the carousel's responsive overrides.
import * as styles from './nationalParksCarouselContainer.css.ts';

import { getNationalParkImage } from '../../../assets/national-parks/getNationalParkImage.ts';
import { ErrorIcon } from '../../../components/atoms/error-icon/ErrorIcon.tsx';
import locationServicesDisabledIcon from '../../../assets/icons/location-services-disabled.svg';
import { Image } from '../../../components/atoms/image/Image.tsx';
import { CarouselCard } from '../../../components/molecules/carousel-card/CarouselCard.tsx';
import { ErrorStatusCard } from '../../../components/molecules/error-status-card/ErrorStatusCard.tsx';
import { LoadingStatusCard } from '../../../components/molecules/loading-status-card/LoadingStatusCard.tsx';
import { NationalParksCarousel } from '../../../components/organisms/national-parks-carousel/NationalParksCarousel.tsx';
import { useWeatherDataCache } from '../../../weather-data/weather-data-cache/useWeatherDataCache.ts';
import { findNearestParkPoints } from './find-nearest-park-points/findNearestParkPoints.ts';
import { useUserLocation } from './hooks/useUserLocation.ts';

/**
 * Displays nearby parks when both location and weather data are available.
 *
 * @returns The nearby-parks carousel, a loading card, or an error card.
 */
export function NationalParksCarouselContainer() {
  const {
    data: weatherData,
    isError: isWeatherError,
    isPending: isWeatherPending,
  } = useWeatherDataCache();

  const {
    coordinate,
    userLocationStatus,
    error: userLocationError,
  } = useUserLocation();

  if (
    userLocationError === 'location-permission-not-granted' ||
    userLocationError === 'location-unavailable'
  ) {
    const locationErrorMessages = {
      'location-permission-not-granted': {
        heading: 'Location access is off',
        description:
          'Allow location access for this site in your browser settings, then reload the page to see nearby national parks.',
      },
      'location-unavailable': {
        heading: 'Location is unavailable',
        description: 'Your device could not provide its current location.',
      },
    };

    const { heading, description } = locationErrorMessages[userLocationError];

    const locationErrorCard = (
      <ErrorStatusCard
        className={styles.nationalParksCarousel}
        heading={heading}
        description={description}
      >
        <Image
          src={locationServicesDisabledIcon}
          alt=""
          loading="eager"
          className={styles.locationIcon}
        />
      </ErrorStatusCard>
    );

    return locationErrorCard;
  }

  if (userLocationStatus === 'error' || isWeatherError === true) {
    return (
      <ErrorStatusCard
        className={styles.nationalParksCarousel}
        heading="Nearby parks are unavailable"
        description="We couldn't load the information needed to show nearby parks."
      >
        <ErrorIcon />
      </ErrorStatusCard>
    );
  }

  if (isWeatherPending === true || userLocationStatus === 'loading') {
    return (
      <LoadingStatusCard
        className={styles.nationalParksCarousel}
        heading="Loading nearby parks"
        description="Finding your location and the latest park conditions."
      />
    );
  }

  const nearestParkPoints = findNearestParkPoints({
    userCoordinate: coordinate,
    weatherData,
    limit: 3,
  });

  return (
    <NationalParksCarousel
      className={styles.nationalParksCarousel}
      ariaLabel="Nearby national park locations"
    >
      {nearestParkPoints.map(({ park, point, distanceMiles }) => {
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
    </NationalParksCarousel>
  );
}
