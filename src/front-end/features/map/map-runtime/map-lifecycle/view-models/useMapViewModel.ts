import { useEffect, useRef } from 'react';

import type {
  MapViewModel,
  MountMap,
  UnmountMap,
} from '../types/mapViewModelTypes.ts';

/**
 * Coordinates map creation, cleanup, navigation, and label presentation using
 * supplied MapLibre-independent lifecycle operations.
 *
 * @param mountMap - The operation that mounts one map and returns its instance.
 * @param unmountMap - The operation that unmounts a previously mounted map.
 * @returns The `MapViewModel` data required to render the map element.
 */
export function useMapViewModel<MapInstance>(
  mountMap: MountMap<MapInstance>,
  unmountMap: UnmountMap<MapInstance>,
): MapViewModel {
  const mapContainerRef = useRef<HTMLDivElement>(null);

  const mountedMapRef = useRef<MapInstance | null>(null);

  /**
   * Mounts one map after its container element becomes available.
   *
   * @returns `void`; the mounted instance is retained for later cleanup.
   */
  const mountMapInContainer = (): void => {
    const mapContainer = mapContainerRef.current;

    if (mapContainer === null) {
      return;
    }

    const mountedMap = mountMap(mapContainer);

    mountedMapRef.current = mountedMap;
  };

  /**
   * Unmounts and releases the retained map instance when one is available.
   *
   * @returns `void`; the retained map is removed and its reference is cleared.
   */
  const unmountMapInContainer = (): void => {
    const mountedMap = mountedMapRef.current;

    if (mountedMap === null) {
      return;
    }

    unmountMap(mountedMap);
    mountedMapRef.current = null;
  };

  useEffect(() => {
    mountMapInContainer();

    return unmountMapInContainer;
  }, [mountMap, unmountMap]);

  return {
    mapContainerRef,
  };
}
