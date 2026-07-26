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
export function useMapViewModel<MapInstance>(
  dependencies: MapViewModelDependencies<MapInstance>,
): MapViewModel {
  const {
    addNavigationControl,
    applyMapLabelStyles,
    createMap,
    onMapLoad,
    removeMap,
  } = dependencies;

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
}
