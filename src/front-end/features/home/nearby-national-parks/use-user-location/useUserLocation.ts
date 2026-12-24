import { useEffect, useEffectEvent, useState } from 'react';

import { getUserCoordinates, locationState } from './getUserCoordinates.ts';
import type { UserLocationState } from './types/userLocationTypes.ts';

const loadingState: UserLocationState = {
  userLocationStatus: 'loading',
  coordinate: null,
  error: null,
};

function createLocationPermissionHandler(
  permissionStatus: PermissionStatus,
  getUserLocationState: () => UserLocationState,
  setUserLocation: (state: UserLocationState) => void,
): () => void {
  // Accepting the initial prompt continues the request that opened it.
  let hasRequestedCoordinates = false;

  return () => {
    const permissionWasReset =
      permissionStatus.state === 'prompt' && hasRequestedCoordinates;

    const shouldRetry =
      permissionStatus.state === 'granted' &&
      getUserLocationState().error === 'location-permission-not-granted';

    if (permissionStatus.state === 'denied' || permissionWasReset) {
      hasRequestedCoordinates = false;
      setUserLocation(locationState.error('location-permission-not-granted'));
    } else if (hasRequestedCoordinates === false || shouldRetry) {
      hasRequestedCoordinates = true;
      getUserCoordinates(setUserLocation);
    }
  };
}

export async function subscribeToLocationPermissionChanges(
  getUserLocationState: () => UserLocationState,
  setUserLocation: (state: UserLocationState) => void,
  signal: AbortSignal,
): Promise<void> {
  try {
    const permissionStatus = await navigator.permissions.query({
      name: 'geolocation',
    });

    const onPermissionChange = createLocationPermissionHandler(
      permissionStatus,
      getUserLocationState,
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

  const getUserLocationState = useEffectEvent(() => userLocation);

  useEffect(() => {
    const permissionSubscriptionController = new AbortController();

    void subscribeToLocationPermissionChanges(
      getUserLocationState,
      setUserLocation,
      permissionSubscriptionController.signal,
    );

    return (): void => {
      permissionSubscriptionController.abort();
    };
  }, []);

  return userLocation;
}
