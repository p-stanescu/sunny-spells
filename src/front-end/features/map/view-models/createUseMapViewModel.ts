import { useEffect, useRef } from 'react';

import type {
  MapViewModelDependencies,
  MapViewModelParameters,
} from '../types/mapViewModelTypes.ts';

/**
 * Creates a MapLibre-independent React hook from the supplied map lifecycle and
 * presentation operations.
 *
 * @param dependencies - The `MapViewModelDependencies` implementation to use.
 * @returns A hook that accepts `MapViewModelParameters` and returns `void`.
 */
export function createUseMapViewModel<MapInstance>(
  dependencies: MapViewModelDependencies<MapInstance>,
): (parameters: MapViewModelParameters) => void {
  const {
    addNavigationControl,
    applyMapLabelStyles,
    createMap,
    initializeNationalParkBoundaryLayers,
    initializeWeatherPointLayers,
    isStyleLoaded,
    onMapLoad,
    onceMapLoad,
    removeMap,
    updateNationalParkBoundarySource,
    updateWeatherPointSource,
  } = dependencies;

  /**
   * Coordinates map creation, cleanup, initial presentation, and weather-data
   * synchronization for one mounted map container.
   *
   * @param parameters - The map container ref and current optional weather data.
   * @returns `void`; React effects own all lifecycle side effects.
   */
  const useMapViewModel = ({
    mapContainerRef,
    weatherData,
  }: MapViewModelParameters): void => {
    const mapRef = useRef<MapInstance | null>(null);

    /**
     * Creates and configures one map after the container mounts.
     *
     * @returns A cleanup callback with return type `() => void`, or `undefined`
     * when no map can be initialized.
     */
    const initializeMap = (): (() => void) | undefined => {
      const mapContainer = mapContainerRef.current;

      const mapContainerIsUnavailable = mapContainer === null;

      const mapHasAlreadyBeenCreated = mapRef.current !== null;

      if (mapContainerIsUnavailable) {
        return;
      }

      if (mapHasAlreadyBeenCreated) {
        return;
      }

      const map = createMap(mapContainer);

      /**
       * Applies the base-map label rules and registers both feature layer sets
       * after the map style loads.
       *
       * @returns `void`; presentation is initialized on the current map.
       */
      const initializeMapPresentation = (): void => {
        applyMapLabelStyles(map);
        initializeNationalParkBoundaryLayers(map);
        initializeWeatherPointLayers(map);
      };

      onMapLoad(map, initializeMapPresentation);
      addNavigationControl(map);
      mapRef.current = map;

      /**
       * Removes the initialized map and clears the retained map reference.
       *
       * @returns `void`; the initialized map is released.
       */
      const removeInitializedMap = (): void => {
        removeMap(map);
        mapRef.current = null;
      };

      return removeInitializedMap;
    };

    useEffect(initializeMap, [mapContainerRef]);

    /**
     * Synchronizes available weather and boundary data with the current map,
     * waiting for the style load event when necessary.
     *
     * @returns `void`; map sources are updated through injected operations.
     */
    const synchronizeWeatherPresentation = (): void => {
      const map = mapRef.current;

      const mapIsUnavailable = map === null;

      const weatherDataIsUnavailable = weatherData === undefined;

      if (mapIsUnavailable) {
        return;
      }

      if (weatherDataIsUnavailable) {
        return;
      }

      /**
       * Ensures both layer groups exist and writes the current boundary and
       * weather-point GeoJSON to their sources.
       *
       * @returns `void`; the current map presentation is updated.
       */
      const updateWeatherPresentation = (): void => {
        initializeNationalParkBoundaryLayers(map);
        updateNationalParkBoundarySource(map, weatherData);
        initializeWeatherPointLayers(map);
        updateWeatherPointSource(map, weatherData);
      };

      const mapStyleIsLoaded = isStyleLoaded(map);

      if (mapStyleIsLoaded) {
        updateWeatherPresentation();
      } else {
        onceMapLoad(map, updateWeatherPresentation);
      }
    };

    useEffect(synchronizeWeatherPresentation, [weatherData]);
  };

  return useMapViewModel;
}
