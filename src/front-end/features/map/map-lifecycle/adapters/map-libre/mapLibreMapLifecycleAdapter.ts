import maplibregl from 'maplibre-gl';

import 'maplibre-gl/dist/maplibre-gl.css';
import { applyMapLabelStyles } from '../../../map-labels/applyMapLabelStyles.ts';
import type { NotifyMapInitialized } from '../../types/mapViewModelTypes.ts';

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
 * Creates and configures a MapLibre map.
 *
 * @param mapContainer - The HTML element that will contain the map canvas.
 * @param notifyMapInitialized - The callback notified after map initialization.
 * @returns The initialized and configured `maplibregl.Map` instance.
 */
export function mountMap(
  mapContainer: HTMLDivElement,
  notifyMapInitialized: NotifyMapInitialized<maplibregl.Map>,
): maplibregl.Map {
  const map = createMap(mapContainer);

  /**
   * Applies the map-label presentation after the MapLibre style loads.
   *
   * @returns `void`; the initialized map receives its label presentation.
   */
  const initializeMapPresentation = (): void => {
    applyMapLabelStyles(map);
    notifyMapInitialized(map);
  };

  map.on('load', initializeMapPresentation);
  addNavigationControl(map);

  return map;
}

/**
 * Unmounts a MapLibre map and releases its resources.
 *
 * @param map - The MapLibre map to remove.
 * @returns `void`; MapLibre performs the cleanup.
 */
export function unmountMap(map: maplibregl.Map): void {
  map.remove();
}
