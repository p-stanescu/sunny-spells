import { useEffect, useState } from 'react';
import type { Coordinate } from '../../../../utilities/findNearestParkPoints.ts';

type UserLocationState = {
  coordinate: Coordinate | null;
  isPending: boolean;
  error: GeolocationPositionError | null;
};

export function useUserLocation(): UserLocationState {
  const [state, setState] = useState<UserLocationState>({
    coordinate: null,
    isPending: true,
    error: null,
  });

  useEffect(() => {
    if (!navigator.geolocation) {
      setState({
        coordinate: null,
        isPending: false,
        error: null,
      });

      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setState({
          coordinate: {
            lat: position.coords.latitude,
            lon: position.coords.longitude,
          },
          isPending: false,
          error: null,
        });
      },
      (error) => {
        setState({
          coordinate: null,
          isPending: false,
          error,
        });
      },
    );
  }, []);

  return state;
}
