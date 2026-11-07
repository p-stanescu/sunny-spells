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

  /*
    Each mount starts a coordinate request and sets up a permission listener.
    Cleanup stops pending results from updating the hook or adding a listener.
  */
  useEffect(() => {
    let isLocationEffectActive = true;

    let permissionStatus: PermissionStatus | null = null;

    /*
      The initial request and permission change listener both use this function.
      Ignore coordinates returned after this effect has been cleaned up.
    */
    async function requestUserCoordinates(): Promise<void> {
      const userCoordinatesResult = await getUserCoordinates();

      if (
        isLocationEffectActive === true &&
        userCoordinatesResult.ok === false
      ) {
        setUserLocation({
          userLocationStatus: 'error',
          coordinate: null,
          error: userCoordinatesResult.error,
        });
      } else if (
        isLocationEffectActive === true &&
        userCoordinatesResult.ok === true
      ) {
        const { value: coordinate } = userCoordinatesResult;

        setUserLocation({
          userLocationStatus: 'success',
          coordinate,
          error: null,
        });
      }
    }

    void requestUserCoordinates();

    /*
      The permission query is asynchronous. Attach the listener only if this
      effect has not been cleaned up while the query was pending.
    */
    async function subscribeToPermissionChanges(): Promise<void> {
      try {
        const status = await navigator.permissions.query({
          name: 'geolocation',
        });

        if (isLocationEffectActive === true) {
          permissionStatus = status;
          status.addEventListener('change', requestUserCoordinates);
        }
      } catch (error: unknown) {
        console.warn('Could not monitor geolocation permission changes', error);
      }
    }

    /*
      The first coordinate request still runs when the Permissions API is
      unavailable. Only the listener setup is skipped.
    */
    if (navigator.permissions) {
      void subscribeToPermissionChanges();
    }

    /*
      On unmount, ignore pending coordinate and permission results and remove
      the listener if it was already attached.
    */
    return (): void => {
      isLocationEffectActive = false;
      permissionStatus?.removeEventListener('change', requestUserCoordinates);
    };
  }, []);

  return userLocation;
}
