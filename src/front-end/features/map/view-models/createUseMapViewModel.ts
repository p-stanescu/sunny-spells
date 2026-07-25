import { useEffect, useRef } from 'react';

import type {
  MapViewModelDependencies,
  MapViewModelParameters,
} from '../types/mapViewModelTypes.ts';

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

  const useMapViewModel = ({
    mapContainerRef,
    weatherData,
  }: MapViewModelParameters): void => {
    const mapRef = useRef<MapInstance | null>(null);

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

      const initializeMapPresentation = (): void => {
        applyMapLabelStyles(map);
        initializeNationalParkBoundaryLayers(map);
        initializeWeatherPointLayers(map);
      };

      onMapLoad(map, initializeMapPresentation);
      addNavigationControl(map);
      mapRef.current = map;

      const removeInitializedMap = (): void => {
        removeMap(map);
        mapRef.current = null;
      };

      return removeInitializedMap;
    };

    useEffect(initializeMap, [mapContainerRef]);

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
