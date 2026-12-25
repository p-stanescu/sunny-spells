import { useEffect, useEffectEvent, useState } from 'react';

import { logger } from '../../../../../shared-utils/logger/createLogger.ts';
import { getUserCoordinates, permissionDenied } from './getUserCoordinates.ts';
import type { UserLocationState } from './types/userLocationTypes.ts';

function subscribeToPermissionChanges(
  onPermissionChange: (state: PermissionState) => void,
): () => void {
  const controller = new AbortController();

  const handleSubscriptionChange = async (): Promise<void> => {
    try {
      const permissionStatus = await navigator.permissions.query({
        name: 'geolocation',
      });

      permissionStatus.addEventListener(
        'change',
        () => onPermissionChange(permissionStatus.state),
        { signal: controller.signal },
      );
    } catch (error) {
      // keep the initial location result if permission monitoring fails but log the warning
      logger.warn('Unable to monitor location permission changes', { error });
    }
  };

  void handleSubscriptionChange();

  return (): void => controller.abort();
}

export function useUserLocation(): UserLocationState {
  const [userLocation, setUserLocation] = useState<UserLocationState>({
    status: 'loading',
  });

  // Request the user's location when Home opens, prompting for permission if needed.
  useEffect(() => {
    void getUserCoordinates().then(setUserLocation);
  }, []);

  const onPermissionChange = useEffectEvent((state: PermissionState) => {
    const shouldClearLocation = state === 'denied' || state === 'prompt';

    const shouldRetryLocationRequest =
      state === 'granted' && userLocation === permissionDenied;

    if (shouldClearLocation === true) {
      setUserLocation(permissionDenied);
    }

    if (shouldRetryLocationRequest === true) {
      setUserLocation({ status: 'loading' });
      void getUserCoordinates().then(setUserLocation);
    }
  });

  // Listen for later permission changes so Home can update without a reload.
  useEffect(() => {
    const unsubscribeFromPermissionChanges =
      subscribeToPermissionChanges(onPermissionChange);

    return (): void => unsubscribeFromPermissionChanges();
  }, []);

  return userLocation;
}
