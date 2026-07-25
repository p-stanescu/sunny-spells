import maplibregl from 'maplibre-gl';

import 'maplibre-gl/dist/maplibre-gl.css';
import { applyMapLabelStyles } from '../utilities/applyMapLabelStyles.ts';
import { initializeNationalParkBoundaryLayers } from '../utilities/initializeNationalParkBoundaryLayers.ts';
import { initializeWeatherPointLayers } from '../utilities/initializeWeatherPointLayers.ts';
import { updateNationalParkBoundarySource } from '../utilities/updateNationalParkBoundarySource.ts';
import { updateWeatherPointSource } from '../utilities/updateWeatherPointSource.ts';
import type { MapViewModelDependencies } from '../types/mapViewModelTypes.ts';

export const mapLibreMapViewModelDependencies: MapViewModelDependencies<maplibregl.Map> =
  {
    createMap: (mapContainer) =>
      new maplibregl.Map({
        container: mapContainer,
        style: 'https://tiles.openfreemap.org/styles/liberty',
        center: [-3.2, 55.2],
        zoom: 6,
      }),
    onMapLoad: (map, listener) => {
      map.on('load', listener);
    },
    onceMapLoad: (map, listener) => {
      map.once('load', listener);
    },
    addNavigationControl: (map) => {
      map.addControl(
        new maplibregl.NavigationControl({
          showCompass: false,
        }),
        'bottom-right',
      );
    },
    removeMap: (map) => {
      map.remove();
    },
    isStyleLoaded: (map) => map.isStyleLoaded(),
    applyMapLabelStyles,
    initializeNationalParkBoundaryLayers,
    initializeWeatherPointLayers,
    updateNationalParkBoundarySource: (map, weatherData) => {
      updateNationalParkBoundarySource({
        source: map.getSource<maplibregl.GeoJSONSource>(
          'national-park-boundaries',
        ),
        weatherData,
      });
    },
    updateWeatherPointSource: (map, weatherData) => {
      updateWeatherPointSource({
        source: map.getSource<maplibregl.GeoJSONSource>('weather-points'),
        weatherData,
      });
    },
  };
