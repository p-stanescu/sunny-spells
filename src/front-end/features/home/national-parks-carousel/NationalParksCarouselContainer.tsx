import { getNationalParkImage } from '../../../assets/national-parks/getNationalParkImage.ts';
import { ErrorIcon } from '../../../components/atoms/error-icon/ErrorIcon.tsx';
import { LocationServicesDisabledIcon } from '../../../components/atoms/location-services-disabled-icon/LocationServicesDisabledIcon.tsx';
import { CarouselCard } from '../../../components/molecules/carousel-card/CarouselCard.tsx';
import { ErrorStatusCard } from '../../../components/molecules/error-status-card/ErrorStatusCard.tsx';
import { LoadingStatusCard } from '../../../components/molecules/loading-status-card/LoadingStatusCard.tsx';
import { NationalParksCarousel } from '../../../components/organisms/national-parks-carousel/NationalParksCarousel.tsx';
import { useWeatherDataCache } from '../../../weather-data/weather-data-cache/useWeatherDataCache.ts';
import { findNearestParkPoints } from './find-nearest-park-points/findNearestParkPoints.ts';
import { useUserLocation } from './hooks/useUserLocation.ts';

type NationalParksCarouselContainerProps = {
  className: string;
};

/**
 * Displays nearby parks when both location and weather data are available.
 *
 * @returns The nearby-parks carousel, a loading card, or an error card.
 */
export function NationalParksCarouselContainer({
  className,
}: NationalParksCarouselContainerProps) {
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

  if (userLocationError === 'location-permission-not-granted') {
    return (
      <ErrorStatusCard
        className={className}
        heading="Location access is off"
        description="Allow location access for this site in your browser settings, then reload the page to see nearby national parks."
        icon={<LocationServicesDisabledIcon />}
      />
    );
  }

  if (userLocationError === 'location-unavailable') {
    return (
      <ErrorStatusCard
        className={className}
        heading="Location is unavailable"
        description="Your device could not provide its current location."
        icon={<LocationServicesDisabledIcon />}
      />
    );
  }

  if (userLocationStatus === 'error' || isWeatherError === true) {
    return (
      <ErrorStatusCard
        className={className}
        heading="Nearby parks are unavailable"
        description="We couldn't load the information needed to show nearby parks."
        icon={<ErrorIcon />}
      />
    );
  }

  if (isWeatherPending === true || userLocationStatus === 'loading') {
    return (
      <LoadingStatusCard
        className={className}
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
      className={className}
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
