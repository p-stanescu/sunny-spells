import * as styles from './nationalParksCarouselContainer.css.ts';

import locationServicesDisabledIcon from '../../../assets/icons/location-services-disabled.svg';
import { ErrorIcon } from '../../../components/atoms/error-icon/ErrorIcon.tsx';
import { Image } from '../../../components/atoms/image/Image.tsx';
import { ErrorStatusCard } from '../../../components/molecules/error-status-card/ErrorStatusCard.tsx';
import { LoadingStatusCard } from '../../../components/molecules/loading-status-card/LoadingStatusCard.tsx';
import { NationalParksCarousel } from '../../../components/organisms/national-parks-carousel/NationalParksCarousel.tsx';
import { useWeatherDataCache } from '../../../weather-data/weather-data-cache/useWeatherDataCache.ts';
import { findNearestParkPoints } from './find-nearest-park-points/findNearestParkPoints.ts';
import { useUserLocation } from './use-user-location/useUserLocation.ts';

/**
 * Displays nearby parks when both location and weather data are available.
 *
 * @returns The nearby-parks carousel, a loading card, or an error card.
 */
export function NationalParksCarouselContainer() {
  /*
   * TODO: Adapt useWeatherDataCache to an application loading/success/failure
   * contract consistent with the location hook and our Result convention.
   * Introduce useNearbyNationalParks to coordinate both inputs, prioritise
   * errors, calculate nearest points and handle empty results. Decide how
   * cached weather should be handled when a refresh fails.
   * Keep this component focused on rendering, without generic combiners or
   * rendering dispatchers. Browser lifecycle handling stays in useUserLocation.
   */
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

  const showLocationError =
    userLocationError === 'location-permission-not-granted' ||
    userLocationError === 'location-unavailable';

  if (showLocationError === true) {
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

  const showNearbyParksError =
    userLocationStatus === 'error' || isWeatherError === true;

  if (showNearbyParksError === true) {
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

  const showLoadingCard =
    isWeatherPending === true || userLocationStatus === 'loading';

  if (showLoadingCard === true) {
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
  });

  return (
    <NationalParksCarousel
      className={styles.nationalParksCarousel}
      parkPoints={nearestParkPoints}
    />
  );
}
