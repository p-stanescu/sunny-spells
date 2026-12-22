import { useEffect, useRef, useState } from 'react';
import { createMap } from './create-map/createMap.ts';
import { useDisplayTemperaturePoints } from './temperature-points/useDisplayTemperaturePoints.ts';
import type { MapLoadState, MapViewModel } from './types/mapViewModelTypes.ts';

/** Owns the map lifecycle and synchronises weather data with the loaded map. */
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

  useDisplayTemperaturePoints(mapState.initializedMap);

  return {
    status: mapState.status,
    mapContainerRef,
  };
}
