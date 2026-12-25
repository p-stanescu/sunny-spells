import type { UserLocationResult } from './types/userLocationTypes.ts';

export const permissionDenied: UserLocationResult = {
  status: 'error',
  error: 'location-permission-denied',
};

export function getUserCoordinates(): Promise<UserLocationResult> {
  return new Promise((resolve) => {
    const onPositionSuccessfullyReceived: PositionCallback = ({ coords }) => {
      const coordinate = {
        lat: coords.latitude,
        lon: coords.longitude,
      };

      resolve({ status: 'success', coordinate });
    };

    const onPositionError: PositionErrorCallback = (error) => {
      if (error.code === error.PERMISSION_DENIED) {
        resolve(permissionDenied);
      }

      if (
        error.code === error.TIMEOUT ||
        error.code === error.POSITION_UNAVAILABLE
      ) {
        resolve({ status: 'error', error: 'location-unavailable' });
      }
    };

    if (navigator.geolocation === undefined) {
      resolve({ status: 'error', error: 'location-unavailable' });
    } else {
      navigator.geolocation.getCurrentPosition(
        onPositionSuccessfullyReceived,
        onPositionError,
        { maximumAge: 60_000, timeout: 10_000 },
      );
    }
  });
}
