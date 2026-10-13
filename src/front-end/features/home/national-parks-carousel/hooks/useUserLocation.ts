import { useEffect, useState } from 'react';

import type { GeographicCoordinate } from '../../../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';
import {
  failure,
  success,
  type Result,
} from '../../../../../result-utils/result.ts';
import type { UserLocationState } from '../types/userLocationTypes.ts';

/*
  Requests the user's current coordinates through the browser geolocation API.
  Returns a success Result with the coordinates, a permission or location
  failure from the browser, or the caught exception when the API cannot be
  called or an unexpected exception occurs.
*/
async function getUserCoordinates(): Promise<
  Result<GeographicCoordinate, UserLocationState['error']>
> {
  try {
    /*
      The browser geolocation API uses callbacks, so a Promise provides the result
      without treating its error callback as an exception.
    */
    const positionResult = await new Promise<
      Result<GeolocationPosition, GeolocationPositionError>
    >((resolve) => {
      navigator.geolocation.getCurrentPosition(
        (position) => resolve(success(position)),
        (error) => resolve(failure(error)),
      );
    });

    if (
      positionResult.ok === false &&
      positionResult.error.code === positionResult.error.PERMISSION_DENIED
    ) {
      return failure('location-permission-not-granted');
    }

    if (positionResult.ok === false) {
      return failure('location-unavailable');
    }

    const { value: position } = positionResult;

    const coordinates: GeographicCoordinate = {
      lat: position.coords.latitude,
      lon: position.coords.longitude,
    };

    return success(coordinates);
  } catch (error: unknown) {
    return failure(error);
  }
}

export function useUserLocation(): UserLocationState {
  const [userLocation, setUserLocation] = useState<UserLocationState>({
    userLocationStatus: 'loading',
    coordinate: null,
    error: null,
  });

  useEffect(() => {
    void getUserCoordinates().then((userCoordinatesResult) => {
      if (userCoordinatesResult.ok === false) {
        setUserLocation({
          userLocationStatus: 'error',
          coordinate: null,
          error: userCoordinatesResult.error,
        });
      } else {
        const { value: coordinate } = userCoordinatesResult;

        setUserLocation({
          userLocationStatus: 'success',
          coordinate,
          error: null,
        });
      }
    });
  }, []);

  return userLocation;
}
