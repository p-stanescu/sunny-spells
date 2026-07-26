import maplibregl from 'maplibre-gl';

import 'maplibre-gl/dist/maplibre-gl.css';
import { applyMapLabelStyles } from '../../../map-labels/applyMapLabelStyles.ts';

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
 * Creates and configures one MapLibre map and returns its cleanup operation.
 *
 * @param mapContainer - The HTML element that will contain the map canvas.
 * @returns A callback that removes the initialized map.
 */
function mountMap(mapContainer: HTMLDivElement): () => void {
  const map = createMap(mapContainer);

  /**
   * Applies the map-label presentation after the MapLibre style loads.
   *
   * @returns `void`; the initialized map receives its label presentation.
   */
  const initializeMapPresentation = (): void => {
    applyMapLabelStyles(map);
  };

  onMapLoad(map, initializeMapPresentation);
  addNavigationControl(map);

  /**
   * Removes the map created by this mount operation.
   *
   * @returns `void`; the mounted map is released.
   */
  const unmountMap = (): void => {
    removeMap(map);
  };

  return unmountMap;
}

export const mapLibreMapLifecycleAdapter = {
  mountMap,
};
