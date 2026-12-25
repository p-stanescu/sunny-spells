import { useWeatherDataCache } from '../../../weather-data/weather-data-cache/useWeatherDataCache.ts';
import { findNearbyNationalParkPoints } from './find-nearby-national-park-points/findNearbyNationalParkPoints.ts';
import type {
  NearbyNationalParksState,
  NearbyNationalParksStatusTypes,
} from './types/nearbyNationalParksTypes.ts';
import { useUserLocation } from './use-user-location/useUserLocation.ts';

const nearbyParksStatus: NearbyNationalParksStatusTypes = {
  loading: {
    statusType: 'loading',
    heading: 'Loading nearby parks',
    description: 'Finding your location and the latest park conditions.',
  },
  'location-permission-denied': {
    statusType: 'location-error',
    heading: 'Location access is off',
    description:
      'Allow location access for this site in your browser settings to see nearby national parks.',
  },
  'location-unavailable': {
    statusType: 'location-error',
    heading: 'Location is unavailable',
    description:
      'Your device could not provide its current location. Please refresh the page to try again.',
  },
  'nearby-parks-unavailable': {
    statusType: 'error',
    heading: 'Nearby parks are unavailable',
    description:
      "We couldn't load the information needed to show nearby parks.",
  },
};

export function useNearbyNationalParks(): NearbyNationalParksState {
  const {
    data: weatherData,
    isError: isWeatherError,
    isPending: isWeatherPending,
  } = useWeatherDataCache();

  const userLocation = useUserLocation();

  if (userLocation.status === 'error') {
    return {
      ...userLocation,
      statusCardProps: nearbyParksStatus[userLocation.error],
    };
  }

  if (isWeatherError === true) {
    return {
      status: 'error',
      error: 'nearby-parks-unavailable',
      statusCardProps: nearbyParksStatus['nearby-parks-unavailable'],
    };
  }

  if (isWeatherPending === true || userLocation.status === 'loading') {
    return { status: 'loading', statusCardProps: nearbyParksStatus.loading };
  }

  const nearbyNationalParkPoints = findNearbyNationalParkPoints({
    userCoordinate: userLocation.coordinate,
    weatherData,
  });

  return { status: 'success', nearbyNationalParkPoints };
}
