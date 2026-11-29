import * as styles from './nationalParksCarouselContainer.css.ts';

import { StatusCard } from '../../../components/molecules/status-card/StatusCard.tsx';
import { Carousel } from '../../../components/organisms/carousel/Carousel.tsx';
import { NearbyParkCard } from './NearbyParkCard.tsx';
import type { NearbyNationalParksStatusTypes } from './types/nearbyNationalParksTypes.ts';
import { useNearbyNationalParks } from './useNearbyNationalParks.ts';

const nearbyParksStatus: NearbyNationalParksStatusTypes = {
  loading: {
    statusType: 'loading',
    heading: 'Loading nearby parks',
    description: 'Finding your location and the latest park conditions.',
  },
  'location-permission-not-granted': {
    statusType: 'location-error',
    heading: 'Location access is off',
    description:
      'Allow location access for this site in your browser settings, then reload the page to see nearby national parks.',
  },
  'location-unavailable': {
    statusType: 'location-error',
    heading: 'Location is unavailable',
    description: 'Your device could not provide its current location.',
  },
  'nearby-parks-unavailable': {
    statusType: 'error',
    heading: 'Nearby parks are unavailable',
    description:
      "We couldn't load the information needed to show nearby parks.",
  },
};

/**
 * Displays nearby parks when both location and weather data are available.
 *
 * @returns The nearby-parks carousel, a loading card, or an error card.
 */
export function NationalParksCarouselContainer() {
  const nearbyNationalParks = useNearbyNationalParks();

  const statusCardProps =
    nearbyNationalParks.status === 'error'
      ? nearbyParksStatus[nearbyNationalParks.error]
      : nearbyParksStatus.loading;

  return (
    <div className={styles.nearbyParksContainer}>
      {nearbyNationalParks.status === 'success' ? (
        <Carousel label="Nearby national park locations">
          {nearbyNationalParks.nearestParkPoints.map(
            ({ park, point, distanceMiles }) => (
              <NearbyParkCard
                key={`${park.id}-${point.id}`}
                park={park}
                point={point}
                distanceMiles={distanceMiles}
              />
            ),
          )}
        </Carousel>
      ) : (
        <StatusCard {...statusCardProps} />
      )}
    </div>
  );
}
