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

function checkLocationSupport(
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

function getUserCoordinates(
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

function handleLocationPermissionChange(
  permissionState: PermissionState,
  setUserLocation: (state: UserLocationState) => void,
): void {
  if (permissionState === 'denied') {
    setUserLocation({
      userLocationStatus: 'error',
      coordinate: null,
      error: 'location-permission-not-granted',
    });
  } else {
    getUserCoordinates(setUserLocation);
  }
}

async function subscribeToLocationPermissionChanges(
  setUserLocation: (state: UserLocationState) => void,
  signal: AbortSignal,
): Promise<void> {
  try {
    const permissionStatus = await navigator.permissions.query({
      name: 'geolocation',
    });
    // The callback closes over this variable, preserving the previous permission
    // state between change events instead of resetting it on every call.
    let previousPermissionState: PermissionState = permissionStatus.state;

    const onPermissionChange = (): void => {
      const permissionState = permissionStatus.state;

      if (
        permissionState === 'denied' ||
        previousPermissionState === 'denied'
      ) {
        handleLocationPermissionChange(permissionState, setUserLocation);
      }

      previousPermissionState = permissionState;
    };

    // Connect this listener to the effect's controller so abort() removes it.
    permissionStatus.addEventListener('change', onPermissionChange, {
      signal,
    });
    handleLocationPermissionChange(permissionStatus.state, setUserLocation);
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
    const permissionSubscription = new AbortController();

    const supportResult = checkLocationSupport(setUserLocation);

    if (supportResult.ok === true) {
      void subscribeToLocationPermissionChanges(
        setUserLocation,
        permissionSubscription.signal,
      );
    }

    return (): void => {
      // Remove the permission-change listener; pending coordinate requests are not cancelled.
      permissionSubscription.abort();
    };
  }, []);

  return userLocation;
}
