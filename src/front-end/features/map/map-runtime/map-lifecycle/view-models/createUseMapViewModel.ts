import { useEffect } from 'react';

import type {
  MapViewModelDependencies,
  MapViewModelParameters,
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
): (parameters: MapViewModelParameters) => void {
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
   * @param parameters - The ref for the element that will contain the map.
   * @returns `void`; the hook owns the initialized map internally.
   */
  const useMapViewModel = ({
    mapContainerRef,
  }: MapViewModelParameters): void => {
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
  };

  return useMapViewModel;
}
