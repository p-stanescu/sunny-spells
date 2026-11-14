import { useEffect, useRef, useState } from 'react';
import { createMap } from '../../adapters/createMap.ts';
import type { MapLoadState, MapViewModel } from '../types/mapViewModelTypes.ts';

/** Mounts the map in React's container and removes it during cleanup. */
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
        setMapState({ status: 'loading', initializedMap: null });
      };
    }
  }, []);

  return {
    ...mapState,
    mapContainerRef,
  };
}
