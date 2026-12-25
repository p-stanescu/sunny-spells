import { type Dispatch, useEffect, useReducer } from 'react';

import { logger } from '../../../../../shared-utils/logger/createLogger.ts';
import { getUserCoordinates } from './getUserCoordinates.ts';
import type { PermissionTransitions } from './types/locationPermissionTypes.ts';
import type { CoordinateTransitions } from './types/userCoordinatesTypes.ts';
import type {
  UserLocationEvent,
  UserLocationState,
} from './types/userLocationTypes.ts';

const loadingUserLocation: UserLocationState = { status: 'loading' };

const permissionDenied: UserLocationState = {
  status: 'error',
  error: 'location-permission-denied',
};

const permissionTransitions: PermissionTransitions = {
  loading: {
    granted: 'currentState',
    denied: 'permissionDenied',
    prompt: 'permissionDenied',
  },
  success: {
    granted: 'currentState',
    denied: 'permissionDenied',
    prompt: 'permissionDenied',
  },
  error: {
    granted: 'loadingUserLocation',
    denied: 'currentState',
    prompt: 'currentState',
  },
};

const coordinateTransitions: CoordinateTransitions = {
  loading: { success: 'coordinatesResult', error: 'coordinatesResult' },
  success: { success: 'currentState', error: 'coordinatesResult' },
  error: { success: 'currentState', error: 'currentState' },
};

function getNextUserLocationState(
  currentState: UserLocationState,
  event: UserLocationEvent,
): UserLocationState {
  const { status } = currentState;

  if (event.type === 'permissionChanged') {
    const states = { currentState, loadingUserLocation, permissionDenied };

    const stateKey = permissionTransitions[status][event.value];

    return states[stateKey];
  } else {
    const states = { currentState, coordinatesResult: event.value };

    const stateKey = coordinateTransitions[status][event.value.status];

    return states[stateKey];
  }
}

async function subscribeToPermissionChanges(
  dispatch: Dispatch<UserLocationEvent>,
  signal: AbortSignal,
): Promise<void> {
  try {
    const permission = await navigator.permissions.query({
      name: 'geolocation',
    });

    const onPermissionChange = (): void => {
      dispatch({ type: 'permissionChanged', value: permission.state });
    };

    permission.addEventListener('change', onPermissionChange, { signal });
  } catch (error) {
    logger.warn('Unable to monitor location permission changes', { error });
  }
}

export function useUserLocation(): UserLocationState {
  const [userLocation, dispatch] = useReducer(
    getNextUserLocationState,
    loadingUserLocation,
  );

  // Request coordinates when Home opens and when location access is restored.
  useEffect(() => {
    if (userLocation.status === 'loading') {
      void getUserCoordinates().then((coordinatesResult) => {
        dispatch({ type: 'coordinatesResolved', value: coordinatesResult });
      });
    }
  }, [userLocation.status]);

  // Listen for later permission changes while Home is open.
  useEffect(() => {
    const controller = new AbortController();
    void subscribeToPermissionChanges(dispatch, controller.signal);

    return (): void => controller.abort();
  }, []);

  return userLocation;
}
