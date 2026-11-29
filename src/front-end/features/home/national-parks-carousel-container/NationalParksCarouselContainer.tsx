import * as styles from './nationalParksCarouselContainer.css.ts';

import { StatusCard } from '../../../components/molecules/status-card/StatusCard.tsx';
import type { StatusCardProps } from '../../../components/molecules/status-card/types/StatusCardProps.ts';
import { Carousel } from '../../../components/organisms/carousel/Carousel.tsx';
import { CarouselCard } from '../../../components/molecules/carousel-card/CarouselCard.tsx';
import { useNearbyNationalParks } from './useNearbyNationalParks.ts';
import type { NearbyNationalParksError } from './types/nearbyNationalParksTypes.ts';

const nearbyParksErrorCards = {
  'location-permission-not-granted': {
    variant: 'location-error',
    heading: 'Location access is off',
    description:
      'Allow location access for this site in your browser settings, then reload the page to see nearby national parks.',
  },
  'location-unavailable': {
    variant: 'location-error',
    heading: 'Location is unavailable',
    description: 'Your device could not provide its current location.',
  },
  'nearby-parks-unavailable': {
    variant: 'error',
    heading: 'Nearby parks are unavailable',
    description:
      "We couldn't load the information needed to show nearby parks.",
  },
} satisfies Record<
  NearbyNationalParksError,
  Pick<StatusCardProps, 'variant' | 'heading' | 'description'>
>;

/**
 * Displays nearby parks when both location and weather data are available.
 *
 * @returns The nearby-parks carousel, a loading card, or an error card.
 */
export function NationalParksCarouselContainer() {
  const nearbyNationalParks = useNearbyNationalParks();

  if (nearbyNationalParks.status === 'error') {
    const { variant, heading, description } =
      nearbyParksErrorCards[nearbyNationalParks.error];

    return (
      <StatusCard
        variant={variant}
        className={styles.nationalParksCarousel}
        heading={heading}
        description={description}
      />
    );
  }

  if (nearbyNationalParks.status === 'loading') {
    return (
      <StatusCard
        variant="loading"
        className={styles.nationalParksCarousel}
        heading="Loading nearby parks"
        description="Finding your location and the latest park conditions."
      />
    );
  }

  return (
    <Carousel
      className={styles.nationalParksCarousel}
      label="Nearby national park locations"
    >
      {nearbyNationalParks.nearestParkPoints.map(
        ({ park, point, distanceMiles }) => (
          <CarouselCard
            key={`${park.id}-${point.id}`}
            parkId={park.id}
            parkName={park.name}
            pointName={point.name}
            temperatureCelsius={point.weather.temperature.value}
            distanceMiles={distanceMiles}
          />
        ),
      )}
    </Carousel>
  );
}
