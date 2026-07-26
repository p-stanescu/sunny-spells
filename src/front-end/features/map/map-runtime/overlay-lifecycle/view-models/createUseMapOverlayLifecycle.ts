import { useEffect } from 'react';

import type {
  MapOverlayInitializationDependencies,
  MapOverlayLifecycleDependencies,
  MapOverlayLifecycleParameters,
  MapOverlaySynchronizationDependencies,
} from '../types/mapOverlayLifecycleTypes.ts';
import { initializeMapOverlays } from '../utilities/initializeMapOverlays.ts';
import { synchronizeMapOverlays } from '../utilities/synchronizeMapOverlays.ts';

/**
 * Creates a MapLibre-independent hook that manages the shared lifecycle of the
 * boundary and temperature overlays.
 *
 * @param dependencies - Map event, style-state, and overlay operations.
 * @returns A hook that initializes and synchronizes both map overlay groups.
 */
export function createUseMapOverlayLifecycle<MapInstance>(
  dependencies: MapOverlayLifecycleDependencies<MapInstance>,
): (parameters: MapOverlayLifecycleParameters<MapInstance>) => void {
  const {
    initializeNationalParkBoundaryLayers,
    initializeWeatherPointLayers,
    isStyleLoaded,
    onMapLoad,
    onceMapLoad,
    updateNationalParkBoundarySource,
    updateWeatherPointSource,
  } = dependencies;

  const initializationDependencies: MapOverlayInitializationDependencies<MapInstance> =
    {
      initializeNationalParkBoundaryLayers,
      initializeWeatherPointLayers,
    };

  const synchronizationDependencies: MapOverlaySynchronizationDependencies<MapInstance> =
    {
      initializeNationalParkBoundaryLayers,
      initializeWeatherPointLayers,
      updateNationalParkBoundarySource,
      updateWeatherPointSource,
    };

  /**
   * Registers overlay initialization and synchronizes available data for one
   * retained map instance.
   *
   * @param parameters - The map-instance ref and current optional weather data.
   * @returns `void`; React effects own the shared overlay lifecycle.
   */
  const useMapOverlayLifecycle = ({
    mapInstanceRef,
    weatherData,
  }: MapOverlayLifecycleParameters<MapInstance>): void => {
    /**
     * Registers both overlay layer groups for initialization on map load.
     *
     * @returns `void`; no listener is registered before a map is available.
     */
    const initializeOverlaysWhenMapLoads = (): void => {
      const map = mapInstanceRef.current;

      const mapIsUnavailable = map === null;

      if (mapIsUnavailable) {
        return;
      }

      /**
       * Initializes both overlay layer groups on the current map.
       *
       * @returns `void`; initialization is delegated to the shared operation.
       */
      const initializeCurrentMapOverlays = (): void => {
        initializeMapOverlays(map, initializationDependencies);
      };

      onMapLoad(map, initializeCurrentMapOverlays);
    };

    useEffect(initializeOverlaysWhenMapLoads, [mapInstanceRef]);

    /**
     * Synchronizes both overlays when map and weather data are available.
     *
     * @returns `void`; synchronization occurs now or after map load.
     */
    const synchronizeAvailableMapOverlays = (): void => {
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
       * Synchronizes both overlay layer groups with the current weather data.
       *
       * @returns `void`; synchronization is delegated to the shared operation.
       */
      const synchronizeCurrentMapOverlays = (): void => {
        synchronizeMapOverlays(map, weatherData, synchronizationDependencies);
      };

      const mapStyleIsLoaded = isStyleLoaded(map);

      if (mapStyleIsLoaded) {
        synchronizeCurrentMapOverlays();
        return;
      }

      onceMapLoad(map, synchronizeCurrentMapOverlays);
    };

    useEffect(synchronizeAvailableMapOverlays, [mapInstanceRef, weatherData]);
  };

  return useMapOverlayLifecycle;
}
