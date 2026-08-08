import type { ReactNode } from 'react';

import { ErrorIcon } from '../../../components/atoms/error-icon/ErrorIcon.tsx';
import { LocationServicesDisabledIcon } from '../../../components/atoms/location-services-disabled-icon/LocationServicesDisabledIcon.tsx';
import { CarouselCard } from '../../../components/molecules/carousel-card/CarouselCard.tsx';
import { ErrorStatusCard } from '../../../components/molecules/error-status-card/ErrorStatusCard.tsx';
import { LoadingStatusCard } from '../../../components/molecules/loading-status-card/LoadingStatusCard.tsx';
import { NationalParksCarousel } from '../../../components/organisms/national-parks-carousel/NationalParksCarousel.tsx';
import { useWeatherDataCache } from '../../../data-access/weather-data-cache/useWeatherDataCache.ts';
import { findNearestParkPoints } from '../../../utilities/findNearestParkPoints.ts';
import { getNationalParkImage } from './getNationalParkImage.ts';
import { useUserLocation } from './hooks/useUserLocation.ts';

const LOCATION_ACCESS_OFF_DESCRIPTION =
  "To see which national parks are near you, please grant the app permission to access your location. It's only used to sort the list, and never stored.";

const LOCATION_UNAVAILABLE_DESCRIPTION =
  'Your device could not provide its current location. Check that location services are enabled, then reload the app.';

/**
 * Coordinates nearby-park data and displays the relevant carousel state.
 *
 * @returns The relevant error, loading, or carousel presentation.
 */
export function NationalParksCarouselContainer(): ReactNode {
  const weatherQuery = useWeatherDataCache();

  const userLocation = useUserLocation();

  if (userLocation.hasLocationAccess === false) {
    return (
      <ErrorStatusCard
        heading="Location access is off"
        description={LOCATION_ACCESS_OFF_DESCRIPTION}
        icon={<LocationServicesDisabledIcon />}
      />
    );
  }

  if (userLocation.error !== null) {
    return (
      <ErrorStatusCard
        heading="Location is unavailable"
        description={LOCATION_UNAVAILABLE_DESCRIPTION}
        icon={<LocationServicesDisabledIcon />}
      />
    );
  }

  if (weatherQuery.isPending || userLocation.isPending) {
    return (
      <LoadingStatusCard
        heading="Loading nearby parks"
        description="Fetching the latest conditions from the park service."
      />
    );
  }

  if (
    weatherQuery.isError ||
    weatherQuery.data === undefined ||
    userLocation.coordinate === null
  ) {
    return (
      <ErrorStatusCard
        heading="Nearby park information is unavailable"
        description="We couldn't load the latest park conditions. Please try again shortly."
        icon={<ErrorIcon />}
      />
    );
  }

  const nearestPoints = findNearestParkPoints({
    userCoordinate: userLocation.coordinate,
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
