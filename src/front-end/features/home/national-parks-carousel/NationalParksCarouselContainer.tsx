import { getNationalParkImage } from '../../../assets/national-parks/getNationalParkImage.ts';
import { CarouselCard } from '../../../components/molecules/carousel-card/CarouselCard.tsx';
import { NationalParksCarousel } from '../../../components/organisms/national-parks-carousel/NationalParksCarousel.tsx';
import { useWeatherDataCache } from '../../../weather-data/weather-data-cache/useWeatherDataCache.ts';
import { findNearestParkPoints } from './find-nearest-park-points/findNearestParkPoints.ts';
import { useUserLocation } from './hooks/useUserLocation.ts';

/**
 * Displays nearby parks when both location and weather data are available.
 *
 * @returns The nearby-parks carousel, or nothing when either input is unavailable.
 */
export function NationalParksCarouselContainer() {
  const weatherQuery = useWeatherDataCache();

  const userLocation = useUserLocation();

  const { coordinate } = userLocation;

  if (coordinate === null || !weatherQuery.isSuccess) {
    return null;
  }

  const nearestParkPoints = findNearestParkPoints({
    userCoordinate: coordinate,
    weatherData: weatherQuery.data,
    limit: 3,
  });

  return (
    <NationalParksCarousel ariaLabel="Nearby national park locations">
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
