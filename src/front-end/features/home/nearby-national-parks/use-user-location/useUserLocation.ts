import { useEffect, useState } from 'react';

import { getUserCoordinates } from './getUserCoordinates.ts';
import type { UserLocationState } from './types/userLocationTypes.ts';

const loadingState: UserLocationState = {
  userLocationStatus: 'loading',
  coordinate: null,
  error: null,
};

function handleLocationPermissionChange(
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

function createLocationPermissionHandler(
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
  const [userLocation, setUserLocation] =
    useState<UserLocationState>(loadingState);

  useEffect(() => {
    const permissionSubscriptionController = new AbortController();

    void subscribeToLocationPermissionChanges(
      setUserLocation,
      permissionSubscriptionController.signal,
    );

    return (): void => {
      permissionSubscriptionController.abort();
    };
  }, []);

  return userLocation;
}
