import { useEffect, useRef } from 'react';

import type {
  MapViewModelDependencies,
  MapViewModelParameters,
} from '../types/mapViewModelTypes.ts';

export function createUseMapViewModel<MapInstance>(
  dependencies: MapViewModelDependencies<MapInstance>,
): (parameters: MapViewModelParameters) => void {
  return function useMapViewModel({
    mapContainerRef,
    weatherData,
  }: MapViewModelParameters): void {
    const mapRef = useRef<MapInstance | null>(null);

    useEffect(() => {
      const mapContainer = mapContainerRef.current;

      if (!mapContainer || mapRef.current) {
        return;
      }

      const map = dependencies.createMap(mapContainer);

      dependencies.onMapLoad(map, () => {
        dependencies.applyMapLabelStyles(map);
        dependencies.initializeNationalParkBoundaryLayers(map);
        dependencies.initializeWeatherPointLayers(map);
      });

      dependencies.addNavigationControl(map);
      mapRef.current = map;

      return (): void => {
        dependencies.removeMap(map);
        mapRef.current = null;
      };
    }, [mapContainerRef]);

    useEffect(() => {
      const map = mapRef.current;

      if (!map || !weatherData) {
        return;
      }

      const updateWeatherPresentation = (): void => {
        dependencies.initializeNationalParkBoundaryLayers(map);
        dependencies.updateNationalParkBoundarySource(map, weatherData);
        dependencies.initializeWeatherPointLayers(map);
        dependencies.updateWeatherPointSource(map, weatherData);
      };

      if (dependencies.isStyleLoaded(map)) {
        updateWeatherPresentation();
      } else {
        dependencies.onceMapLoad(map, updateWeatherPresentation);
      }
    }, [weatherData]);
  };
}
