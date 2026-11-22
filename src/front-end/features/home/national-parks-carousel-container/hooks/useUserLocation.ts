import { useEffect, useState } from 'react';

import type { GeographicCoordinate } from '../../../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';
import type { UserLocationState } from '../types/userLocationTypes.ts';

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

export function handleLocationPermissionChange(
  currentPermissionState: PermissionState,
  previousPermissionState: PermissionState | null,
  setUserLocation: (state: UserLocationState) => void,
): void {
  if (currentPermissionState === 'denied') {
    setUserLocation({
      userLocationStatus: 'error',
      coordinate: null,
      error: 'location-permission-not-granted',
    });
  } else if (
    previousPermissionState === null ||
    previousPermissionState === 'denied'
  ) {
    getUserCoordinates(setUserLocation);
  }
}

export function createLocationPermissionHandler(
  permissionStatus: PermissionStatus,
  setUserLocation: (state: UserLocationState) => void,
): () => void {
  /*
  Each handler remembers its own previous permission. Null identifies the
  first run. Accepting a prompt must not repeat the coordinate request
  that opened it.
  */
  let previousPermissionState: PermissionState | null = null;

  const onPermissionChange = (): void => {
    const currentPermissionState = permissionStatus.state;

    handleLocationPermissionChange(
      currentPermissionState,
      previousPermissionState,
      setUserLocation,
    );

    previousPermissionState = currentPermissionState;
  };

  return onPermissionChange;
}

export async function subscribeToLocationPermissionChanges(
  setUserLocation: (state: UserLocationState) => void,
  signal: AbortSignal,
): Promise<void> {
  try {
    const permissionStatus = await navigator.permissions.query({
      name: 'geolocation',
    });

    const onPermissionChange = createLocationPermissionHandler(
      permissionStatus,
      setUserLocation,
    );

    // Aborting the effect's controller removes this listener.
    permissionStatus.addEventListener('change', onPermissionChange, { signal });
    onPermissionChange();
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
    const permissionSubscriptionController = new AbortController();

    const isLocationSupported = navigator.geolocation !== undefined;

    if (isLocationSupported === true) {
      void subscribeToLocationPermissionChanges(
        setUserLocation,
        permissionSubscriptionController.signal,
      );
    } else if (isLocationSupported === false) {
      setUserLocation({
        userLocationStatus: 'error',
        coordinate: null,
        error: 'location-unavailable',
      });
    }

    return (): void => {
      permissionSubscriptionController.abort();
    };
  }, []);

  return userLocation;
}
