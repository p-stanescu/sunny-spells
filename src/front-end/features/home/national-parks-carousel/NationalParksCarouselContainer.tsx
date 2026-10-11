import type { ReactNode } from 'react';

import { getNationalParkImage } from '../../../assets/national-parks/getNationalParkImage.ts';
import { ErrorIcon } from '../../../components/atoms/error-icon/ErrorIcon.tsx';
import { LocationServicesDisabledIcon } from '../../../components/atoms/location-services-disabled-icon/LocationServicesDisabledIcon.tsx';
import { CarouselCard } from '../../../components/molecules/carousel-card/CarouselCard.tsx';
import { ErrorStatusCard } from '../../../components/molecules/error-status-card/ErrorStatusCard.tsx';
import { LoadingStatusCard } from '../../../components/molecules/loading-status-card/LoadingStatusCard.tsx';
import { NationalParksCarousel } from '../../../components/organisms/national-parks-carousel/NationalParksCarousel.tsx';
import { useWeatherDataCache } from '../../../weather-data/weather-data-cache/useWeatherDataCache.ts';
import { findNearestParkPoints } from '../../../utilities/findNearestParkPoints.ts';
import { useUserLocation } from './hooks/useUserLocation.ts';
import type { UserLocationError } from './types/userLocationTypes.ts';

const LOCATION_ACCESS_OFF_DESCRIPTION =
  "To see which national parks are near you, please grant the app permission to access your location. It's only used to sort the list, and never stored.";

const LOCATION_UNAVAILABLE_DESCRIPTION =
  'Your device could not provide its current location. Check that location services are enabled, then reload the app.';

const USER_LOCATION_ERROR_CARD_BY_ERROR: Record<
  UserLocationError,
  {
    heading: string;
    description: string;
    icon: ReactNode;
  }
> = {
  'device-location-unsupported': {
    heading: 'Location is unavailable',
    description: LOCATION_UNAVAILABLE_DESCRIPTION,
    icon: <LocationServicesDisabledIcon />,
  },
  'location-permission-not-granted': {
    heading: 'Location access is off',
    description: LOCATION_ACCESS_OFF_DESCRIPTION,
    icon: <LocationServicesDisabledIcon />,
  },
  'user-coordinates-fetch-failed': {
    heading: 'Location is unavailable',
    description: LOCATION_UNAVAILABLE_DESCRIPTION,
    icon: <LocationServicesDisabledIcon />,
  },
};

/**
 * Coordinates nearby-park data and displays the relevant carousel state.
 *
 * @returns The relevant error, loading, or carousel presentation.
 */
export function NationalParksCarouselContainer(): ReactNode {
  const weatherQuery = useWeatherDataCache();

  const userLocation = useUserLocation();

  if (userLocation.isUserLocationError !== null) {
    const errorCard =
      USER_LOCATION_ERROR_CARD_BY_ERROR[userLocation.isUserLocationError];

    return (
      <ErrorStatusCard
        heading={errorCard.heading}
        description={errorCard.description}
        icon={errorCard.icon}
      />
    );
  }

  if (weatherQuery.isPending || userLocation.isLoadingUserLocation) {
    return (
      <LoadingStatusCard
        heading="Loading nearby parks"
        description="Fetching the latest conditions from the park service."
      />
    );
  }

  if (weatherQuery.isError) {
    return (
      <ErrorStatusCard
        heading="Nearby park information is unavailable"
        description="We couldn't load the latest park conditions. Please try again shortly."
        icon={<ErrorIcon />}
      />
    );
  }

  const { coordinate } = userLocation;

  const nearestPoints = findNearestParkPoints({
    userCoordinate: coordinate,
    weatherData: weatherQuery.data,
    limit: 3,
  });

  return (
    <NationalParksCarousel ariaLabel="Nearby national park locations">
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
    </NationalParksCarousel>
  );
}
