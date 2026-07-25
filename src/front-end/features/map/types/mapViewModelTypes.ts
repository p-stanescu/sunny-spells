import type { RefObject } from 'react';

import type { GeoLocationWeatherData } from '../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';

export type MapContainerReference = RefObject<HTMLDivElement | null>;

export type MapViewModelParameters = {
  mapContainerRef: MapContainerReference;
  weatherData: GeoLocationWeatherData | undefined;
};

export type MapViewModelDependencies<MapInstance> = {
  createMap(mapContainer: HTMLDivElement): MapInstance;
  onMapLoad(map: MapInstance, listener: () => void): void;
  onceMapLoad(map: MapInstance, listener: () => void): void;
  addNavigationControl(map: MapInstance): void;
  removeMap(map: MapInstance): void;
  isStyleLoaded(map: MapInstance): boolean | void;
  applyMapLabelStyles(map: MapInstance): void;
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

export type WeatherDataCacheResult = {
  data: GeoLocationWeatherData | undefined;
};

export type MapPageViewModelDependencies = {
  useWeatherDataCache(): WeatherDataCacheResult;
  useMapViewModel(parameters: MapViewModelParameters): void;
};

export type MapPageViewModel = {
  mapContainerRef: MapContainerReference;
  mapAriaLabel: string;
};
