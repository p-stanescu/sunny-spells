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
 * Runs the asynchronous location checks and updates the user-location state.
 *
 * @param setUserLocationState - Updates the current user-location state.
 * @returns Nothing after the location state has been updated.
 */
async function getUserLocation(
  setUserLocationState: (state: UserLocationState) => void,
): Promise<void> {
  setUserLocationState({
    coordinate: null,
    isLoadingUserLocation: true,
    isUserLocationError: null,
  });

  const deviceSupportsLocation = checkDeviceSupportsLocation();

  const userLocationPermission = await checkUserLocationPermission();

  if (!deviceSupportsLocation.ok) {
    setUserLocationState({
      coordinate: null,
      isLoadingUserLocation: false,
      isUserLocationError: deviceSupportsLocation.error,
    });
  } else if (!userLocationPermission.ok) {
    setUserLocationState({
      coordinate: null,
      isLoadingUserLocation: false,
      isUserLocationError: userLocationPermission.error,
    });
  } else {
    try {
      // The browser geolocation API is callback-based, so a Promise wrapper is needed to await its result.
      const position = await new Promise<GeolocationPosition>(
        (resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject);
        },
      );

      const coordinates: UserLocationCoordinates = {
        lat: position.coords.latitude,
        lon: position.coords.longitude,
      };

      setUserLocationState({
        coordinate: coordinates,
        isLoadingUserLocation: false,
        isUserLocationError: null,
      });
    } catch {
      setUserLocationState({
        coordinate: null,
        isLoadingUserLocation: false,
        isUserLocationError: 'user-coordinates-fetch-failed',
      });
    }
  }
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

  /*
  Think about refactoring to use the query permission at the top level instead of reassigning it
  to remove some of the condition logic:

   const locationPermissionQuery = navigator.permissions.query({
    name: 'geolocation',
  });
  */

  useEffect(() => {
    let locationPermission: PermissionStatus | null = null;

    let isComponentMounted = true;

    /**
     * Reloads the user location after the browser permission changes.
     *
     * @returns Nothing after the user-location state has been updated.
     */
    async function handleLocationPermissionChange(): Promise<void> {
      await getUserLocation(setUserLocationState);
    }

    /**
     * Starts listening for browser geolocation permission changes.
     *
     * @returns Nothing after the permission listener has been registered.
     */
    async function registerLocationPermissionChangeListener(): Promise<void> {
      const currentLocationPermission = await navigator.permissions.query({
        name: 'geolocation',
      });

      if (isComponentMounted === true) {
        locationPermission = currentLocationPermission;
        locationPermission.addEventListener(
          'change',
          handleLocationPermissionChange,
        );
      }
    }

    // Load the current location immediately, then listen separately for future permission changes.
    getUserLocation(setUserLocationState);
    registerLocationPermissionChangeListener();

    return (): void => {
      isComponentMounted = false;

      if (locationPermission !== null) {
        locationPermission.removeEventListener(
          'change',
          handleLocationPermissionChange,
        );
      }
    };
  }, []);

  return userLocationState;
}
