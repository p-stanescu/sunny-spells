import { useEffect, useRef, useState } from 'react';
import { mountMap } from '../../adapters/mapLifecycleAdapter.ts';
import type { MapViewModel } from '../types/mapViewModelTypes.ts';
import type { MapLifecycle } from '../types/mapLifecycleTypes.ts';

/** Mounts the map in React's container and removes it during cleanup. */
export function useMapViewModel(): MapViewModel {
  const mapContainerRef = useRef<HTMLDivElement>(null);

  const [initializedMap, setInitializedMap] = useState<MapLifecycle | null>(
    null,
  );

  useEffect((): void | (() => void) => {
    const container = mapContainerRef.current;

    if (container !== null) {
      const mountedMap = mountMap(container);

      const mapLoadSubscription = mountedMap.subscribeToReady((): void => {
        setInitializedMap(mountedMap);
      });

      const removeMap = (): void => {
        mapLoadSubscription.unsubscribe();
        mountedMap.remove();
        setInitializedMap(null);
      };

      return removeMap;
    }
  }, []);

  return {
    initializedMap,
    mapContainerRef,
  };
}
