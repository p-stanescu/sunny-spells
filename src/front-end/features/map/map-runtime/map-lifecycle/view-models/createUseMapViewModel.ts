import { useEffect, useRef } from 'react';

import type {
  MapViewModel,
  MapViewModelDependencies,
} from '../types/mapViewModelTypes.ts';

/**
 * Creates a MapLibre-independent React hook from the supplied map lifecycle and
 * presentation operations.
 *
 * @param dependencies - The `MapViewModelDependencies` implementation to use.
 * @returns A hook that owns the lifecycle of one map instance.
 */
export function createUseMapViewModel<MapInstance>(
  dependencies: MapViewModelDependencies<MapInstance>,
): () => MapViewModel {
  const {
    addNavigationControl,
    applyMapLabelStyles,
    createMap,
    onMapLoad,
    removeMap,
  } = dependencies;

  /**
   * Coordinates map creation, cleanup, navigation, and base-map label styling
   * for one mounted map container.
   *
   * @returns The `MapViewModel` data required to render the map element.
   */
  const useMapViewModel = (): MapViewModel => {
    const mapContainerRef = useRef<HTMLDivElement>(null);

    /**
     * Creates and configures one map after the container mounts.
     *
     * @returns A cleanup callback with return type `() => void`, or `undefined`
     * when no map can be initialized.
     */
    const initializeMap = (): (() => void) | undefined => {
      const mapContainer = mapContainerRef.current;

      const mapContainerIsUnavailable = mapContainer === null;

      if (mapContainerIsUnavailable) {
        return;
      }

      const map = createMap(mapContainer);

      /**
       * Applies the base-map label rules after the map style loads.
       *
       * @returns `void`; base-map label presentation is initialized.
       */
      const initializeBaseMapPresentation = (): void => {
        applyMapLabelStyles(map);
      };

      onMapLoad(map, initializeBaseMapPresentation);
      addNavigationControl(map);

      /**
       * Removes the initialized map.
       *
       * @returns `void`; the initialized map is released.
       */
      const removeInitializedMap = (): void => {
        removeMap(map);
      };

      return removeInitializedMap;
    };

    useEffect(initializeMap, [mapContainerRef]);

    const mapViewModel = {
      mapContainerRef,
    };

    return mapViewModel;
  };

  return useMapViewModel;
}
