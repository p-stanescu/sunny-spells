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

  useEffect(() => {
    const container = mapContainerRef.current;

    if (container === null) {
      return;
    }

    const mountedMap = mountMap(container, setInitializedMap);

    const removeMap = (): void => {
      unmountMap(mountedMap);
      setInitializedMap(null);
    };

    return removeMap;
  }, []);

  const mapViewModel: MapViewModel<MountedMap> = {
    initializedMap,
    mapContainerRef,
  };

  return mapViewModel;
}
