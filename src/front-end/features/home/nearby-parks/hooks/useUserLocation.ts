import { useEffect, useState } from 'react';
import type { Coordinate } from '../../../../utilities/findNearestParkPoints.ts';

type UserLocationState = {
  coordinate: Coordinate | null;
  isPending: boolean;
  hasLocationAccess: boolean | null;
  error: GeolocationPositionError | null;
};

export function useUserLocation(): UserLocationState {
  const [state, setState] = useState<UserLocationState>({
    coordinate: null,
    isPending: true,
    hasLocationAccess: null,
    error: null,
  });

  useEffect(() => {
    let isMounted = true;

    let permissionStatus: PermissionStatus | null = null;

    const showLocationAccessError = (): void => {
      if (!isMounted) {
        return;
      }

      setState({
        coordinate: null,
        isPending: false,
        hasLocationAccess: false,
        error: null,
      });
    };

    if (!navigator.geolocation) {
      showLocationAccessError();

      return;
    }

    const requestCurrentPosition = (): void => {
      if (!isMounted) {
        return;
      }

      setState({
        coordinate: null,
        isPending: true,
        hasLocationAccess: true,
        error: null,
      });

      navigator.geolocation.getCurrentPosition(
        (position) => {
          const permissionWasRevoked =
            permissionStatus !== null && permissionStatus.state !== 'granted';

          if (!isMounted || permissionWasRevoked) {
            return;
          }

          setState({
            coordinate: {
              lat: position.coords.latitude,
              lon: position.coords.longitude,
            },
            isPending: false,
            hasLocationAccess: true,
            error: null,
          });
        },
        (error) => {
          if (!isMounted) {
            return;
          }

          const permissionWasDenied = error.code === 1;

          if (permissionWasDenied) {
            showLocationAccessError();

            return;
          }

          setState({
            coordinate: null,
            isPending: false,
            hasLocationAccess: true,
            error,
          });
        },
      );
    };

    const handlePermissionChange = (): void => {
      const locationAccessIsGranted = permissionStatus?.state === 'granted';

      if (!locationAccessIsGranted) {
        showLocationAccessError();

        return;
      }

      requestCurrentPosition();
    };

    const checkLocationPermission = async (): Promise<void> => {
      if (!navigator.permissions) {
        requestCurrentPosition();

        return;
      }

      try {
        permissionStatus = await navigator.permissions.query({
          name: 'geolocation',
        });

        if (!isMounted) {
          return;
        }

        permissionStatus.addEventListener('change', handlePermissionChange);
        handlePermissionChange();
      } catch {
        requestCurrentPosition();
      }
    };

    void checkLocationPermission();

    return (): void => {
      isMounted = false;

      if (permissionStatus === null) {
        return;
      }

      permissionStatus.removeEventListener('change', handlePermissionChange);
    };
  }, []);

  return state;
}
