import type { GeoLocationWeatherData } from '../../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import type { MapInstanceReference } from '../../map-lifecycle/types/mapViewModelTypes.ts';

export type MapDataLayerLifecycleParameters<MapInstance> = {
  mapInstanceRef: MapInstanceReference<MapInstance>;
  weatherData: GeoLocationWeatherData | undefined;
};

type MapDataLayerMapEvents<MapInstance> = {
  onMapLoad(map: MapInstance, listener: () => void): void;
  onceMapLoad(map: MapInstance, listener: () => void): void;
  isStyleLoaded(map: MapInstance): boolean | void;
};

export interface MapDataLayerInitializationOperations<MapInstance> {
  initializeNationalParkBoundaryLayers(map: MapInstance): void;
  initializeWeatherPointLayers(map: MapInstance): void;
}

export interface MapDataLayerOperations<
  MapInstance,
> extends MapDataLayerInitializationOperations<MapInstance> {
  updateNationalParkBoundarySource(
    map: MapInstance,
    weatherData: GeoLocationWeatherData,
  ): void;
  updateWeatherPointSource(
    map: MapInstance,
    weatherData: GeoLocationWeatherData,
  ): void;
}

export type MapDataLayerLifecycleDependencies<MapInstance> = {
  mapEvents: MapDataLayerMapEvents<MapInstance>;
  dataLayerOperations: MapDataLayerOperations<MapInstance>;
};
