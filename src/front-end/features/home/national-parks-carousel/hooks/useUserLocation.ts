import { useEffect, useState } from 'react';

import {
  failure,
  type Result,
  success,
} from '../../../../../result-utils/result.ts';
import type { Coordinate } from '../../../../utilities/findNearestParkPoints.ts';

export type DeviceLocationUnsupportedError = 'device-location-unsupported';

export type LocationPermissionNotGrantedError =
  'location-permission-not-granted';

export type UserCoordinatesFetchError = 'user-coordinates-fetch-failed';

export type UserLocationError =
  | DeviceLocationUnsupportedError
  | LocationPermissionNotGrantedError
  | UserCoordinatesFetchError;

export type UserLocationCoordinates = Coordinate;

export type UserLocationState =
  | {
      coordinate: null;
      isLoadingUserLocation: true;
      isUserLocationError: null;
    }
  | {
      coordinate: null;
      isLoadingUserLocation: false;
      isUserLocationError: UserLocationError;
    }
  | {
      coordinate: UserLocationCoordinates;
      isLoadingUserLocation: false;
      isUserLocationError: null;
    };

/**
 * Checks whether the browser supports device location.
 *
 * @returns Success when geolocation exists, otherwise the unsupported error.
 */
export function checkDeviceSupportsLocation(): Result<
  boolean,
  DeviceLocationUnsupportedError
> {
  const deviceLocation = navigator.geolocation;

  if (deviceLocation === undefined || deviceLocation === null) {
    return failure('device-location-unsupported');
  }

  return success(true);
}

/**
 * Checks whether device-location permission is available or can be requested.
 *
 * @returns Success when permission is granted or promptable, otherwise the permission error.
 */
export async function checkUserLocationPermission(): Promise<
  Result<boolean, LocationPermissionNotGrantedError>
> {
  try {
    const locationPermission = await navigator.permissions.query({
      name: 'geolocation',
    });

    if (locationPermission.state === 'denied') {
      return failure('location-permission-not-granted');
    }

    return success(true);
  } catch {
    return failure('location-permission-not-granted');
  }
}

/**
 * Converts browser geolocation's callback API into an asynchronous request.
 *
 * @returns The browser's current geolocation position.
 */
function requestCurrentPosition(): Promise<GeolocationPosition> {
  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(resolve, reject);
  });
}

/**
 * Fetches the user's current coordinates from browser geolocation.
 *
 * @returns The coordinates or the browser's coordinate-fetch error.
 */
export async function fetchUserLocationCoordinates(): Promise<
  Result<UserLocationCoordinates, UserCoordinatesFetchError>
> {
  try {
    const position = await requestCurrentPosition();

    const coordinates: UserLocationCoordinates = {
      lat: position.coords.latitude,
      lon: position.coords.longitude,
    };

    return success(coordinates);
  } catch {
    return failure('user-coordinates-fetch-failed');
  }
}

/**
 * Runs the asynchronous location checks and updates the user-location state.
 *
 * @param setUserLocationState - Updates the current user-location state.
 * @returns Nothing after the location state has been updated.
 */
async function getUserLocation(
  setUserLocationState: (state: UserLocationState) => void,
): Promise<void> {
  const deviceSupportsLocation = checkDeviceSupportsLocation();

  if (!deviceSupportsLocation.ok) {
    setUserLocationState({
      coordinate: null,
      isLoadingUserLocation: false,
      isUserLocationError: deviceSupportsLocation.error,
    });
    return;
  }

  const userLocationPermission = await checkUserLocationPermission();

  if (!userLocationPermission.ok) {
    setUserLocationState({
      coordinate: null,
      isLoadingUserLocation: false,
      isUserLocationError: userLocationPermission.error,
    });
    return;
  }

  const userCoordinates = await fetchUserLocationCoordinates();

  if (!userCoordinates.ok) {
    setUserLocationState({
      coordinate: null,
      isLoadingUserLocation: false,
      isUserLocationError: userCoordinates.error,
    });
    return;
  }

  setUserLocationState({
    coordinate: userCoordinates.value,
    isLoadingUserLocation: false,
    isUserLocationError: null,
  });
}

/**
 * Provides the current user-location state.
 *
 * @returns The current user-location state.
 */
export function useUserLocation(): UserLocationState {
  const [userLocationState, setUserLocationState] = useState<UserLocationState>(
    {
      coordinate: null,
      isLoadingUserLocation: true,
      isUserLocationError: null,
    },
  );

  useEffect(() => {
    let locationPermission: PermissionStatus | null = null;

    let isPermissionChangeListenerActive = true;

    /**
     * Reloads the user location after the browser permission changes.
     *
     * @returns Nothing after the user-location state has been updated.
     */
    async function handleLocationPermissionChange(): Promise<void> {
      setUserLocationState({
        coordinate: null,
        isLoadingUserLocation: true,
        isUserLocationError: null,
      });

      await getUserLocation(setUserLocationState);
    }

    /**
     * Starts listening for browser geolocation permission changes.
     *
     * @returns Nothing after the permission listener has been registered.
     */
    async function checkLocationPermissionChange(): Promise<void> {
      const currentLocationPermission = await navigator.permissions.query({
        name: 'geolocation',
      });

      if (!isPermissionChangeListenerActive) {
        return;
      }

      locationPermission = currentLocationPermission;
      locationPermission.addEventListener(
        'change',
        handleLocationPermissionChange,
      );
    }

    getUserLocation(setUserLocationState);
    checkLocationPermissionChange();

    return (): void => {
      isPermissionChangeListenerActive = false;

      if (locationPermission === null) {
        return;
      }

      locationPermission.removeEventListener(
        'change',
        handleLocationPermissionChange,
      );
    };
  }, []);

  return userLocationState;
}
