import type { GeoLocationWeatherData } from '../../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import type { MapInstanceReference } from '../../types/mapViewModelTypes.ts';

export type MapOverlayLifecycleParameters<MapInstance> = {
  mapInstanceRef: MapInstanceReference<MapInstance>;
  weatherData: GeoLocationWeatherData | undefined;
};

export type MapOverlayLifecycleDependencies<MapInstance> = {
  onMapLoad(map: MapInstance, listener: () => void): void;
  onceMapLoad(map: MapInstance, listener: () => void): void;
  isStyleLoaded(map: MapInstance): boolean | void;
  initializeNationalParkBoundaryLayers(map: MapInstance): void;
  initializeWeatherPointLayers(map: MapInstance): void;
  updateNationalParkBoundarySource(
    map: MapInstance,
    weatherData: GeoLocationWeatherData,
  ): void;
  updateWeatherPointSource(
    map: MapInstance,
    weatherData: GeoLocationWeatherData,
  ): void;
};

export type MapOverlayInitializationDependencies<MapInstance> = {
  initializeNationalParkBoundaryLayers(map: MapInstance): void;
  initializeWeatherPointLayers(map: MapInstance): void;
};

export type MapOverlaySynchronizationDependencies<MapInstance> = {
  initializeNationalParkBoundaryLayers(map: MapInstance): void;
  initializeWeatherPointLayers(map: MapInstance): void;
  updateNationalParkBoundarySource(
    map: MapInstance,
    weatherData: GeoLocationWeatherData,
  ): void;
  updateWeatherPointSource(
    map: MapInstance,
    weatherData: GeoLocationWeatherData,
  ): void;
};
