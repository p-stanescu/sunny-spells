import type { GetUserCoordinatesResult } from './types/userCoordinatesTypes.ts';

export function getUserCoordinates(): Promise<GetUserCoordinatesResult> {
  return new Promise((resolve) => {
    const onPositionReceived: PositionCallback = ({ coords }) => {
      resolve({
        status: 'success',
        coordinate: { lat: coords.latitude, lon: coords.longitude },
      });
    };

    const onPositionError: PositionErrorCallback = (error) => {
      if (error.code === error.PERMISSION_DENIED) {
        resolve({ status: 'error', error: 'location-permission-denied' });
      }

      if (
        error.code === error.TIMEOUT ||
        error.code === error.POSITION_UNAVAILABLE
      ) {
        resolve({ status: 'error', error: 'location-unavailable' });
      }
    };

    navigator.geolocation.getCurrentPosition(
      onPositionReceived,
      onPositionError,
      {
        maximumAge: 60_000,
        timeout: 10_000,
      },
    );
  });
}
