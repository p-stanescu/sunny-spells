import { useEffect, useState } from 'react';

import type { GeographicCoordinate } from '../../../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';
import {
  failure,
  success,
  type Result,
} from '../../../../../result-utils/result.ts';
import type {
  UserLocationState,
  UserLocationSupportError,
} from '../types/userLocationTypes.ts';

export function checkLocationSupport(
  setUserLocation: (state: UserLocationState) => void,
): Result<null, UserLocationSupportError> {
  if (navigator.geolocation === undefined) {
    setUserLocation({
      userLocationStatus: 'error',
      coordinate: null,
      error: 'location-unavailable',
    });
    return failure('location-unavailable');
  }

  return success(null);
}

export function getUserCoordinates(
  setUserLocation: (state: UserLocationState) => void,
): void {
  const fifteenSecondsTimeout = 15_000;

  setUserLocation({
    userLocationStatus: 'loading',
    coordinate: null,
    error: null,
  });

  navigator.geolocation.getCurrentPosition(
    (position: GeolocationPosition): void => {
      const coordinate: GeographicCoordinate = {
        lat: position.coords.latitude,
        lon: position.coords.longitude,
      };

      setUserLocation({
        userLocationStatus: 'success',
        coordinate,
        error: null,
      });
    },
    (positionError: GeolocationPositionError): void => {
      if (positionError.code === positionError.PERMISSION_DENIED) {
        setUserLocation({
          userLocationStatus: 'error',
          coordinate: null,
          error: 'location-permission-not-granted',
        });
      } else if (
        positionError.code === positionError.POSITION_UNAVAILABLE ||
        positionError.code === positionError.TIMEOUT
      ) {
        setUserLocation({
          userLocationStatus: 'error',
          coordinate: null,
          error: 'location-unavailable',
        });
      }
    },
    { timeout: fifteenSecondsTimeout },
  );
}

export function subscribeToLocationPermissionChanges(
  permissionStatus: PermissionStatus,
  setUserLocation: (state: UserLocationState) => void,
  signal: AbortSignal,
): void {
  /*
  Accepting the initial prompt already has a coordinate request pending.
  Remember the previous permission so only restoring denied access starts
  another request. onPermissionChange updates previousPermissionState to
  currentPermissionState after handling each change.
  */
  let previousPermissionState: PermissionState = permissionStatus.state;

  const onPermissionChange = (): void => {
    const currentPermissionState = permissionStatus.state;

    if (currentPermissionState === 'denied') {
      setUserLocation({
        userLocationStatus: 'error',
        coordinate: null,
        error: 'location-permission-not-granted',
      });
    } else if (previousPermissionState === 'denied') {
      // permission is no longer denied, so request the location again
      getUserCoordinates(setUserLocation);
    }

    previousPermissionState = currentPermissionState;
  };

  // connect this listener to the effect's controller so abort() removes it
  permissionStatus.addEventListener('change', onPermissionChange, { signal });
}

export async function initialiseUserLocation(
  setUserLocation: (state: UserLocationState) => void,
  signal: AbortSignal,
): Promise<void> {
  try {
    const permissionStatus = await navigator.permissions.query({
      name: 'geolocation',
    });

    subscribeToLocationPermissionChanges(
      permissionStatus,
      setUserLocation,
      signal,
    );

    if (permissionStatus.state === 'denied') {
      setUserLocation({
        userLocationStatus: 'error',
        coordinate: null,
        error: 'location-permission-not-granted',
      });
    } else {
      getUserCoordinates(setUserLocation);
    }
  } catch (error: unknown) {
    setUserLocation({
      userLocationStatus: 'error',
      coordinate: null,
      error,
    });
  }
}

export function useUserLocation(): UserLocationState {
  const [userLocation, setUserLocation] = useState<UserLocationState>({
    userLocationStatus: 'loading',
    coordinate: null,
    error: null,
  });

  useEffect(() => {
    /*
    Connects the permission listener to effect cleanup so it stops listening
    when the component unmounts or the effect restarts. This prevents unused
    listeners from continuing to react to permission changes.
    */
    const permissionSubscriptionController = new AbortController();

    const locationSupport = checkLocationSupport(setUserLocation);

    if (locationSupport.ok === true) {
      void initialiseUserLocation(
        setUserLocation,
        permissionSubscriptionController.signal,
      );
    }

    return (): void => {
      // remove the permission-change listener
      permissionSubscriptionController.abort();
    };
  }, []);

  return userLocation;
}
