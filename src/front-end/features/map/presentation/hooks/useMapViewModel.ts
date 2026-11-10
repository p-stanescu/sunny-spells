import { useEffect, useRef, useState } from 'react';
import {
  mountMap,
  unmountMap,
} from '../../adapters/map-libre/lifecycle/mapLibreMapLifecycleAdapter.ts';
import type { MapViewModel, MountedMap } from '../types/mapViewModelTypes.ts';

/** Mounts the map in React's container and removes it during cleanup. */
export function useMapViewModel(): MapViewModel<MountedMap> {
  const mapContainerRef = useRef<HTMLDivElement>(null);

  const [initializedMap, setInitializedMap] = useState<MountedMap | null>(null);

  useEffect((): void | (() => void) => {
    const container = mapContainerRef.current;

    if (container !== null) {
      const mountedMap = mountMap(container, setInitializedMap);

      const removeMap = (): void => {
        unmountMap(mountedMap);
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
