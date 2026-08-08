import { CarouselCard } from '../../../components/molecules/carousel-card/CarouselCard.tsx';
import { ErrorStatusCard } from '../../../components/molecules/error-status-card/ErrorStatusCard.tsx';
import { LoadingStatusCard } from '../../../components/molecules/loading-status-card/LoadingStatusCard.tsx';
import { LocationErrorCard } from '../../../components/molecules/location-error-card/LocationErrorCard.tsx';
import { NationalParksCarousel } from '../../../components/organisms/national-parks-carousel/NationalParksCarousel.tsx';
import { useWeatherDataCache } from '../../../data-access/weather-data-cache/useWeatherDataCache.ts';
import { findNearestParkPoints } from '../../../utilities/findNearestParkPoints.ts';
import { getNationalParkImage } from './getNationalParkImage.ts';
import { useUserLocation } from './hooks/useUserLocation.ts';
import * as styles from './nationalParksCarouselContainer.css.ts';

const LOCATION_ACCESS_OFF_DESCRIPTION =
  "To see which national parks are near you, please grant the app permission to access your location. It's only used to sort the list, and never stored.";

const LOCATION_UNAVAILABLE_DESCRIPTION =
  'Your device could not provide its current location. Check that location services are enabled, then reload the app.';

export function NationalParksCarouselContainer() {
  const weatherQuery = useWeatherDataCache();

  const userLocation = useUserLocation();

  if (userLocation.hasLocationAccess === false) {
    return (
      <div className={styles.container}>
        <LocationErrorCard
          heading="Location access is off"
          description={LOCATION_ACCESS_OFF_DESCRIPTION}
        />
      </div>
    );
  }

  if (userLocation.error !== null) {
    return (
      <div className={styles.container}>
        <LocationErrorCard
          heading="Location is unavailable"
          description={LOCATION_UNAVAILABLE_DESCRIPTION}
        />
      </div>
    );
  }

  if (weatherQuery.isPending || userLocation.isPending) {
    return (
      <div className={styles.container}>
        <LoadingStatusCard
          heading="Loading nearby parks"
          description="Fetching the latest conditions from the park service."
        />
      </div>
    );
  }

  if (
    weatherQuery.isError ||
    weatherQuery.data === undefined ||
    userLocation.coordinate === null
  ) {
    return (
      <div className={styles.container}>
        <ErrorStatusCard
          heading="Nearby park information is unavailable"
          description="We couldn't load the latest park conditions. Please try again shortly."
        />
      </div>
    );
  }

  const nearestPoints = findNearestParkPoints({
    userCoordinate: userLocation.coordinate,
    weatherData: weatherQuery.data,
    limit: 3,
  });

  return (
    <div className={styles.container}>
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
    </div>
  );
}
