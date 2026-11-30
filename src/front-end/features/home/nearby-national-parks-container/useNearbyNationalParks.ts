import { useWeatherDataCache } from '../../../weather-data/weather-data-cache/useWeatherDataCache.ts';
import { findNearbyNationalParkPoints } from './find-nearby-national-park-points/findNearbyNationalParkPoints.ts';
import type { NearbyNationalParksState } from './types/nearbyNationalParksTypes.ts';
import { useUserLocation } from './use-user-location/useUserLocation.ts';

export function useNearbyNationalParks(): NearbyNationalParksState {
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

  const hasLocationError =
    userLocationError === 'location-permission-not-granted' ||
    userLocationError === 'location-unavailable';

  if (hasLocationError === true) {
    return { status: 'error', error: userLocationError };
  }

  const hasNearbyParksError =
    userLocationStatus === 'error' || isWeatherError === true;

  if (hasNearbyParksError === true) {
    return { status: 'error', error: 'nearby-parks-unavailable' };
  }

  const isLoading =
    isWeatherPending === true || userLocationStatus === 'loading';

  if (isLoading === true) {
    return { status: 'loading' };
  }

  const nearbyNationalParkPoints = findNearbyNationalParkPoints({
    userCoordinate: coordinate,
    weatherData,
  });

  return { status: 'success', nearbyNationalParkPoints };
}
