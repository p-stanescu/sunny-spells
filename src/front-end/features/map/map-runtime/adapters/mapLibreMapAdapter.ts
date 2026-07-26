import maplibregl from 'maplibre-gl';

import 'maplibre-gl/dist/maplibre-gl.css';
import type { GeoLocationWeatherData } from '../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { NATIONAL_PARK_BOUNDARY_SOURCE_ID } from '../../data-layer-presentation/national-park-boundary/configuration/nationalParkBoundaryLayerConfiguration.ts';
import { initializeNationalParkBoundaryLayers } from '../../data-layer-presentation/national-park-boundary/utilities/initializeNationalParkBoundaryLayers.ts';
import { updateNationalParkBoundarySource } from '../../data-layer-presentation/national-park-boundary/utilities/updateNationalParkBoundarySource.ts';
import { WEATHER_POINTS_SOURCE_ID } from '../../data-layer-presentation/weather-points/configuration/weatherPointLayerConfiguration.ts';
import { initializeWeatherPointLayers } from '../../data-layer-presentation/weather-points/utilities/initializeWeatherPointLayers.ts';
import { updateWeatherPointSource } from '../../data-layer-presentation/weather-points/utilities/updateWeatherPointSource.ts';
import { applyMapLabelStyles } from '../../utilities/applyMapLabelStyles.ts';

/**
 * Creates the concrete MapLibre map using the feature's initial style, UK
 * center, and zoom level.
 *
 * @param mapContainer - The HTML element that will contain the map canvas.
 * @returns The initialized `maplibregl.Map` instance.
 */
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

/**
 * Registers a listener that runs whenever MapLibre emits its load event.
 *
 * @param map - The MapLibre map that owns the load event.
 * @param listener - The callback to run when the event is emitted.
 * @returns `void`; the listener is registered on the map.
 */
function onMapLoad(map: maplibregl.Map, listener: () => void): void {
  map.on('load', listener);
}

/**
 * Registers a listener that runs only for the next MapLibre load event.
 *
 * @param map - The MapLibre map that owns the load event.
 * @param listener - The callback to run once when the event is emitted.
 * @returns `void`; the one-time listener is registered on the map.
 */
function onceMapLoad(map: maplibregl.Map, listener: () => void): void {
  map.once('load', listener);
}

/**
 * Adds the zoom-only navigation control to the bottom-right of the map.
 *
 * @param map - The MapLibre map that receives the navigation control.
 * @returns `void`; the supplied map is mutated.
 */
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

/**
 * Releases the resources held by a MapLibre map instance.
 *
 * @param map - The MapLibre map to remove.
 * @returns `void`; MapLibre performs the cleanup.
 */
function removeMap(map: maplibregl.Map): void {
  map.remove();
}

/**
 * Reads whether the MapLibre style has completed loading.
 *
 * @param map - The MapLibre map whose style state is inspected.
 * @returns The `boolean | void` style-loaded result exposed through the port.
 */
function isStyleLoaded(map: maplibregl.Map): boolean | void {
  const mapStyleIsLoaded = map.isStyleLoaded();

  return mapStyleIsLoaded;
}

/**
 * Finds the MapLibre boundary source and delegates its GeoJSON update to the
 * MapLibre-independent boundary utility.
 *
 * @param map - The MapLibre map containing the boundary source.
 * @param weatherData - The current weather and national-park boundary data.
 * @returns `void`; the source is updated when it is available.
 */
function updateMapNationalParkBoundarySource(
  map: maplibregl.Map,
  weatherData: GeoLocationWeatherData,
): void {
  const boundarySource = map.getSource<maplibregl.GeoJSONSource>(
    NATIONAL_PARK_BOUNDARY_SOURCE_ID,
  );

  const updateParameters = {
    source: boundarySource,
    weatherData,
  };

  updateNationalParkBoundarySource(updateParameters);
}

/**
 * Finds the MapLibre weather-point source and delegates its GeoJSON update to
 * the weather-point presentation component.
 *
 * @param map - The MapLibre map containing the weather-point source.
 * @param weatherData - The current national-park weather data.
 * @returns `void`; the source is updated when it is available.
 */
function updateMapWeatherPointSource(
  map: maplibregl.Map,
  weatherData: GeoLocationWeatherData,
): void {
  const weatherPointSource = map.getSource<maplibregl.GeoJSONSource>(
    WEATHER_POINTS_SOURCE_ID,
  );

  const updateParameters = {
    source: weatherPointSource,
    weatherData,
  };

  updateWeatherPointSource(updateParameters);
}

export const mapLibreMapAdapter = {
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
