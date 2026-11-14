import { useEffect, useRef, useState } from 'react';
import { createMap } from '../../adapters/createMap.ts';
import { useDisplayNationalParkBoundaries } from '../../national-park-boundary/useDisplayNationalParkBoundaries.ts';
import { useDisplayTemperaturePoints } from '../../temperature-points/useDisplayTemperaturePoints.ts';
import type { MapLoadState, MapViewModel } from '../types/mapViewModelTypes.ts';

/** Owns the map lifecycle and synchronises its park boundaries and weather. */
export function useMapViewModel(): MapViewModel {
  const mapContainerRef = useRef<HTMLDivElement>(null);

  const [mapState, setMapState] = useState<MapLoadState>({
    status: 'loading',
    initializedMap: null,
  });

  useEffect((): void | (() => void) => {
    const container = mapContainerRef.current;

    if (container !== null) {
      const mountedMap = createMap(container);

      const subscription = mountedMap.on('load', (): void => {
        setMapState({ status: 'ready', initializedMap: mountedMap });
      });

      return (): void => {
        subscription.unsubscribe();
        mountedMap.remove();
      };
    }
  }, []);

  useDisplayNationalParkBoundaries(mapState.initializedMap);
  useDisplayTemperaturePoints(mapState.initializedMap);

  return {
    status: mapState.status,
    mapContainerRef,
  };
}
