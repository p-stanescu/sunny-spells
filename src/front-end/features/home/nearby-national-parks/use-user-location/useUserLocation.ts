import { useEffect, useState } from 'react';

import { getUserCoordinates, locationState } from './getUserCoordinates.ts';
import type { UserLocationState } from './types/userLocationTypes.ts';

const loadingState: UserLocationState = {
  userLocationStatus: 'loading',
  coordinate: null,
  error: null,
};

function createLocationPermissionHandler(
  permissionStatus: PermissionStatus,
  setUserLocation: (state: UserLocationState) => void,
): () => void {
  // Accepting the initial prompt continues the request that opened it.
  let hasRequestedCoordinates = false;

  return () => {
    const permissionWasReset =
      permissionStatus.state === 'prompt' && hasRequestedCoordinates;

    if (permissionStatus.state === 'denied' || permissionWasReset) {
      hasRequestedCoordinates = false;
      setUserLocation(locationState.error('location-permission-not-granted'));
    } else if (hasRequestedCoordinates === false) {
      hasRequestedCoordinates = true;
      getUserCoordinates(setUserLocation);
    }
  };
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
