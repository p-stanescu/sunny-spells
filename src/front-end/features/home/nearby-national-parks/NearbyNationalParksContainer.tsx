import { StatusCard } from '../../../components/molecules/status-card/StatusCard.tsx';
import { NearbyParksCarousel } from './nearby-parks-carousel/NearbyParksCarousel.tsx';
import { carouselContainer } from './nearby-parks-carousel/nearbyParksCarousel.css.ts';
import { useNearbyNationalParks } from './useNearbyNationalParks.ts';

/**
 * Renders the nearby-parks section for its loading, error, or success state.
 *
 * @returns The nearby-parks carousel, a loading card, or an error card.
 */
export function NearbyNationalParksContainer() {
  const nearbyNationalParks = useNearbyNationalParks();

  if (nearbyNationalParks.status === 'success') {
    return (
      <NearbyParksCarousel
        locations={nearbyNationalParks.nearbyNationalParkPoints}
      />
    );
  } else {
    return (
      <div className={carouselContainer}>
        <StatusCard {...nearbyNationalParks.statusCardProps} />
      </div>
    );
  }
}
