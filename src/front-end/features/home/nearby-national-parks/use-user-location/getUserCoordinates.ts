import type { GeographicCoordinate } from '../../../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';
import type { UserLocationState } from './types/userLocationTypes.ts';

export const locationState = {
  loading: {
    userLocationStatus: 'loading',
    coordinate: null,
    error: null,
  } satisfies UserLocationState,

  success(coordinate: GeographicCoordinate): UserLocationState {
    return { userLocationStatus: 'success', coordinate, error: null };
  },

  error(error: unknown): UserLocationState {
    return { userLocationStatus: 'error', coordinate: null, error };
  },
};

export function getUserCoordinates(
  setUserLocation: (state: UserLocationState) => void,
): void {
  const onPositionSuccessfullyReceived: PositionCallback = ({ coords }) => {
    const coordinate = {
      lat: coords.latitude,
      lon: coords.longitude,
    };

    setUserLocation(locationState.success(coordinate));
  };

  const onPositionError: PositionErrorCallback = (error) => {
    if (error.code === error.PERMISSION_DENIED) {
      setUserLocation(locationState.error('location-permission-not-granted'));
    } else if (
      error.code === error.POSITION_UNAVAILABLE ||
      error.code === error.TIMEOUT
    ) {
      setUserLocation(locationState.error('location-unavailable'));
    }
  };

  setUserLocation(locationState.loading);
  navigator.geolocation.getCurrentPosition(
    onPositionSuccessfullyReceived,
    onPositionError,
    { maximumAge: 60_000, timeout: 15_000 },
  );
}
