import { useEffect, useState } from 'react';

import type { GeographicCoordinate } from '../../../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';
import type { UserLocationState } from './types/userLocationTypes.ts';

const locationState = {
  loading: {
    userLocationStatus: 'loading',
    coordinate: null,
    error: null,
  } satisfies UserLocationState,

  success(coordinate: GeographicCoordinate): UserLocationState {
    return { userLocationStatus: 'success', coordinate, error: null };
  },

  error(error: unknown): UserLocationState {
    return { userLocationStatus: 'error', coordinate: null, error };
  },
};

export function getUserCoordinates(
  setUserLocation: (state: UserLocationState) => void,
): void {
  setUserLocation(locationState.loading);

  navigator.geolocation.getCurrentPosition(
    (position: GeolocationPosition): void => {
      const coordinate: GeographicCoordinate = {
        lat: position.coords.latitude,
        lon: position.coords.longitude,
      };

      setUserLocation(locationState.success(coordinate));
    },
    (positionError: GeolocationPositionError): void => {
      if (positionError.code === positionError.PERMISSION_DENIED) {
        setUserLocation(locationState.error('location-permission-not-granted'));
      } else if (
        positionError.code === positionError.POSITION_UNAVAILABLE ||
        positionError.code === positionError.TIMEOUT
      ) {
        setUserLocation(locationState.error('location-unavailable'));
      }
    },
    { maximumAge: 60_000, timeout: 15_000 },
  );
}

function createLocationPermissionHandler(
  permissionStatus: PermissionStatus,
  setUserLocation: (state: UserLocationState) => void,
  signal: AbortSignal,
): () => void {
  let shouldRequestCoordinates = true;

  let permissionVersion = 0;

  return (): void => {
    if (permissionStatus.state === 'denied') {
      shouldRequestCoordinates = true;

      // Ignore pending coordinates even if access is restored before they arrive.
      permissionVersion += 1;
      setUserLocation(locationState.error('location-permission-not-granted'));
    } else if (shouldRequestCoordinates) {
      // Accepting the prompt continues the request that opened it.
      shouldRequestCoordinates = false;
      const requestVersion = permissionVersion;

      getUserCoordinates((state) => {
        const isCurrentRequest = requestVersion === permissionVersion;

        if (signal.aborted === false && isCurrentRequest) {
          setUserLocation(state);
        }
      });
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

    if (signal.aborted === false) {
      const onPermissionChange = createLocationPermissionHandler(
        permissionStatus,
        setUserLocation,
        signal,
      );

      permissionStatus.addEventListener('change', onPermissionChange, {
        signal,
      });
      onPermissionChange();
    }
  } catch (error: unknown) {
    if (signal.aborted === false) {
      setUserLocation(locationState.error(error));
    }
  }
}

export function useUserLocation(): UserLocationState {
  const [userLocation, setUserLocation] = useState<UserLocationState>(
    locationState.loading,
  );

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
