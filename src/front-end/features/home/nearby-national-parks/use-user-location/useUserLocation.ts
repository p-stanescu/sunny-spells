import { useEffect, useState } from 'react';

import { getUserCoordinates, locationState } from './getUserCoordinates.ts';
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
    setUserLocation(locationState.error('location-permission-not-granted'));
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
  // Accepting the initial prompt must not repeat the request that opened it.
  let previousPermissionState: PermissionState | null = null;

  const onPermissionChange = (): void => {
    const currentPermissionState = permissionStatus.state;

    if (
      previousPermissionState === 'granted' &&
      currentPermissionState === 'prompt'
    ) {
      setUserLocation(locationState.error('location-permission-not-granted'));
      // Wait for a new grant without reopening the prompt.
      previousPermissionState = null;
    } else {
      handleLocationPermissionChange(
        currentPermissionState,
        previousPermissionState,
        setUserLocation,
      );

      previousPermissionState = currentPermissionState;
    }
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
