import { useEffect } from 'react';

import type {
  MapDataLayerLifecycleDependencies,
  MapDataLayerLifecycleParameters,
} from '../types/mapDataLayerLifecycleTypes.ts';
import { initializeMapDataLayers } from '../utilities/initializeMapDataLayers.ts';
import { synchronizeMapDataLayers } from '../utilities/synchronizeMapDataLayers.ts';

/**
 * Creates a MapLibre-independent hook that manages the shared lifecycle of the
 * boundary and temperature data layers.
 *
 * @param dependencies - Grouped map-event and data-layer operations.
 * @returns A hook that initializes and synchronizes both map data-layer groups.
 */
export function createUseMapDataLayerLifecycle<MapInstance>(
  dependencies: MapDataLayerLifecycleDependencies<MapInstance>,
): (parameters: MapDataLayerLifecycleParameters<MapInstance>) => void {
  const { dataLayerOperations, mapEvents } = dependencies;

  const { isStyleLoaded, onMapLoad, onceMapLoad } = mapEvents;

  /**
   * Registers data-layer initialization and synchronizes available data for one
   * retained map instance.
   *
   * @param parameters - The map-instance ref and current optional weather data.
   * @returns `void`; React effects own the shared data-layer lifecycle.
   */
  const useMapDataLayerLifecycle = ({
    mapInstanceRef,
    weatherData,
  }: MapDataLayerLifecycleParameters<MapInstance>): void => {
    /**
     * Registers both data-layer groups for initialization on map load.
     *
     * @returns `void`; no listener is registered before a map is available.
     */
    const initializeDataLayersWhenMapLoads = (): void => {
      const map = mapInstanceRef.current;

      const mapIsUnavailable = map === null;

      if (mapIsUnavailable) {
        return;
      }

      /**
       * Initializes both data-layer groups on the current map.
       *
       * @returns `void`; initialization is delegated to the shared operation.
       */
      const initializeCurrentMapDataLayers = (): void => {
        initializeMapDataLayers(map, dataLayerOperations);
      };

      onMapLoad(map, initializeCurrentMapDataLayers);
    };

    useEffect(initializeDataLayersWhenMapLoads, [mapInstanceRef]);

    /**
     * Synchronizes both data layers when map and weather data are available.
     *
     * @returns `void`; synchronization occurs now or after map load.
     */
    const synchronizeAvailableMapDataLayers = (): void => {
      const map = mapInstanceRef.current;

      const mapIsUnavailable = map === null;

      const weatherDataIsUnavailable = weatherData === undefined;

      if (mapIsUnavailable) {
        return;
      }

      if (weatherDataIsUnavailable) {
        return;
      }

      /**
       * Synchronizes both data-layer groups with the current weather data.
       *
       * @returns `void`; synchronization is delegated to the shared operation.
       */
      const synchronizeCurrentMapDataLayers = (): void => {
        synchronizeMapDataLayers(map, weatherData, dataLayerOperations);
      };

      const mapStyleIsLoaded = isStyleLoaded(map);

      if (mapStyleIsLoaded) {
        synchronizeCurrentMapDataLayers();
        return;
      }

      onceMapLoad(map, synchronizeCurrentMapDataLayers);
    };

    useEffect(synchronizeAvailableMapDataLayers, [mapInstanceRef, weatherData]);
  };

  return useMapDataLayerLifecycle;
}
