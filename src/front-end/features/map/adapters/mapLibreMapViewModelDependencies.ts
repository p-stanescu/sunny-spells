import maplibregl from 'maplibre-gl';

import 'maplibre-gl/dist/maplibre-gl.css';
import type { GeoLocationWeatherData } from '../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { applyMapLabelStyles } from '../utilities/applyMapLabelStyles.ts';
import { initializeNationalParkBoundaryLayers } from '../utilities/initializeNationalParkBoundaryLayers.ts';
import { initializeWeatherPointLayers } from '../utilities/initializeWeatherPointLayers.ts';
import { updateNationalParkBoundarySource } from '../utilities/updateNationalParkBoundarySource.ts';
import { updateWeatherPointSource } from '../utilities/updateWeatherPointSource.ts';
import type { MapViewModelDependencies } from '../types/mapViewModelTypes.ts';

function createMap(mapContainer: HTMLDivElement): maplibregl.Map {
  const mapOptions: maplibregl.MapOptions = {
    container: mapContainer,
    style: 'https://tiles.openfreemap.org/styles/liberty',
    center: [-3.2, 55.2],
    zoom: 6,
  };

  const map = new maplibregl.Map(mapOptions);

  return map;
}

function onMapLoad(map: maplibregl.Map, listener: () => void): void {
  map.on('load', listener);
}

function onceMapLoad(map: maplibregl.Map, listener: () => void): void {
  map.once('load', listener);
}

function addNavigationControl(map: maplibregl.Map): void {
  const navigationControlOptions = {
    showCompass: false,
  };

  const navigationControl = new maplibregl.NavigationControl(
    navigationControlOptions,
  );

  const navigationControlPosition = 'bottom-right';

  map.addControl(navigationControl, navigationControlPosition);
}

function removeMap(map: maplibregl.Map): void {
  map.remove();
}

function isStyleLoaded(map: maplibregl.Map): boolean | void {
  const mapStyleIsLoaded = map.isStyleLoaded();

  return mapStyleIsLoaded;
}

function updateMapNationalParkBoundarySource(
  map: maplibregl.Map,
  weatherData: GeoLocationWeatherData,
): void {
  const boundarySourceId = 'national-park-boundaries';

  const boundarySource =
    map.getSource<maplibregl.GeoJSONSource>(boundarySourceId);

  const updateParameters = {
    source: boundarySource,
    weatherData,
  };

  updateNationalParkBoundarySource(updateParameters);
}

function updateMapWeatherPointSource(
  map: maplibregl.Map,
  weatherData: GeoLocationWeatherData,
): void {
  const weatherPointSourceId = 'weather-points';

  const weatherPointSource =
    map.getSource<maplibregl.GeoJSONSource>(weatherPointSourceId);

  const updateParameters = {
    source: weatherPointSource,
    weatherData,
  };

  updateWeatherPointSource(updateParameters);
}

export const mapLibreMapViewModelDependencies: MapViewModelDependencies<maplibregl.Map> =
  {
    createMap,
    onMapLoad,
    onceMapLoad,
    addNavigationControl,
    removeMap,
    isStyleLoaded,
    applyMapLabelStyles,
    initializeNationalParkBoundaryLayers,
    initializeWeatherPointLayers,
    updateNationalParkBoundarySource: updateMapNationalParkBoundarySource,
    updateWeatherPointSource: updateMapWeatherPointSource,
  };
