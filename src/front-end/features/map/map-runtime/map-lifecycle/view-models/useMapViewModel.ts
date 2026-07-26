import { useEffect, useRef } from 'react';

import type {
  MapViewModel,
  MapViewModelDependencies,
} from '../types/mapViewModelTypes.ts';

/**
 * Coordinates map creation, cleanup, navigation, and label presentation using
 * the supplied MapLibre-independent lifecycle operations.
 *
 * @param dependencies - The `MapViewModelDependencies` implementation to use.
 * @returns The `MapViewModel` data required to render the map element.
 */
export function useMapViewModel(
  dependencies: MapViewModelDependencies,
): MapViewModel {
  const { mountMap } = dependencies;

  const mapContainerRef = useRef<HTMLDivElement>(null);

  /**
   * Mounts one map after its container element becomes available.
   *
   * @returns A cleanup callback with return type `() => void`, or `undefined`
   * when no map can be initialized.
   */
  const mountMapInContainer = (): (() => void) | undefined => {
    const mapContainer = mapContainerRef.current;

    if (mapContainer === null) {
      return;
    }

    const unmountMap = mountMap(mapContainer);

    return unmountMap;
  };

  useEffect(mountMapInContainer, [mapContainerRef, mountMap]);

  return {
    mapContainerRef,
  };
}
