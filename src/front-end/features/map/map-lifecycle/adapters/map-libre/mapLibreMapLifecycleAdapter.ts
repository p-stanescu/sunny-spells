import * as maplibregl from 'maplibre-gl';
import mapLibreWorkerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';

import 'maplibre-gl/dist/maplibre-gl.css';
import { AnimatedNavigationControl } from './AnimatedNavigationControl.ts';
import { applyMapLabelStyles } from '../../../map-labels/applyMapLabelStyles.ts';
import type { SetInitializedMap } from '../../types/mapViewModelTypes.ts';
import {
  createResetMapViewControl,
  type MapView,
} from './createResetMapViewControl.ts';

const DEFAULT_MAP_VIEW: MapView = {
  bounds: [
    [-11, 49.8],
    [2, 61],
  ],
  padding: 32,
};

const MAP_CONTROL_ANIMATION_SPEED = 1.2;

// Let Vite bundle the map's module worker and its shared dependencies.
maplibregl.setWorkerUrl(mapLibreWorkerUrl);

/**
 * Constructs the single `maplibregl.Map` instance controlled by this adapter.
 * The constructor receives the React-owned container div and the initial map
 * configuration, then starts loading the style asynchronously.
 *
 * @param mapContainer - The div where MapLibre appends its canvas and internal
 * DOM elements.
 * @returns The newly constructed map instance; its style may still be loading.
 */
function createMap(mapContainer: HTMLDivElement): maplibregl.Map {
  const mapOptions: maplibregl.MapOptions = {
    container: mapContainer,
    style: 'https://tiles.openfreemap.org/styles/liberty',
    bounds: [
      [-6.5, 49.8],
      [2, 61],
    ],
    fitBoundsOptions: { padding: 16 },
  };

  const map = new maplibregl.Map(mapOptions);

  return map;
}

/**
 * Creates a navigation control with zoom buttons but no compass and asks the
 * supplied map instance to attach that control at the bottom-right.
 *
 * @param map - The actual MapLibre map instance that receives the control.
 * @returns `void`; MapLibre attaches the control to its container.
 */
function addNavigationControl(map: maplibregl.Map): void {
  const navigationControlOptions = {
    showCompass: false,
  };

  const navigationControl = new AnimatedNavigationControl(
    navigationControlOptions,
  );

  const navigationControlPosition = 'bottom-right';

  map.addControl(navigationControl, navigationControlPosition);
}

/**
 * Creates a target-shaped control that asks the browser for the user's current
 * position and moves the map camera to that location when pressed.
 *
 * The control is added after the navigation control because MapLibre inserts
 * bottom-positioned controls in reverse order. This places geolocation above
 * the zoom buttons in the bottom-right control stack.
 *
 * @param map - The actual MapLibre map instance that receives the control.
 * @returns `void`; MapLibre attaches the control to its container.
 */
function addGeolocationControl(map: maplibregl.Map): void {
  const geolocationControlOptions = {
    positionOptions: {
      enableHighAccuracy: true,
      maximumAge: 0,
      timeout: 10_000,
    },
    fitBoundsOptions: {
      maxZoom: 15,
      speed: MAP_CONTROL_ANIMATION_SPEED,
    },
    trackUserLocation: false,
    showAccuracyCircle: true,
    showUserLocation: true,
  };

  const geolocationControl = new maplibregl.GeolocateControl(
    geolocationControlOptions,
  );

  const geolocationControlPosition = 'bottom-right';

  map.addControl(geolocationControl, geolocationControlPosition);
}

/**
 * Creates a square-icon control that restores the initial UK map view.
 *
 * This control is attached last because MapLibre inserts bottom-positioned
 * controls in reverse order, placing it above geolocation and zoom.
 *
 * @param map - The actual MapLibre map instance that receives the control.
 * @returns `void`; MapLibre attaches the control to its container.
 */
function addResetMapViewControl(map: maplibregl.Map): void {
  const resetMapViewControl = createResetMapViewControl(
    DEFAULT_MAP_VIEW,
    MAP_CONTROL_ANIMATION_SPEED,
  );

  const resetMapViewControlPosition = 'bottom-right';

  map.addControl(resetMapViewControl, resetMapViewControlPosition);
}

/**
 * Mounts and configures one MapLibre map. It asks `createMap` to construct the
 * only map instance, registers the work that requires its style to load, and
 * adds the controls that can be attached immediately.
 *
 * @param mapContainer - The React-owned div where MapLibre renders the map.
 * @param setInitializedMap - The React state setter called with the map after
 * its style loads and its label presentation is applied.
 * @returns The same map instance constructed by `createMap`; its style may
 * still be loading when this function returns.
 */
export function mountMap(
  mapContainer: HTMLDivElement,
  setInitializedMap: SetInitializedMap<maplibregl.Map>,
): maplibregl.Map {
  const map = createMap(mapContainer);

  /*
   * Label styling reads and changes style layers, so it must wait for the
   * MapLibre style to load. The map is stored in React state only after that
   * work finishes, marking this instance as initialized for MapPage.
   */
  map.on('load', (): void => {
    applyMapLabelStyles(map);
    setInitializedMap(map);
  });

  /*
   * Map controls use MapLibre's container DOM rather than its loaded style, so
   * they can be attached without waiting for the load event.
   */
  addNavigationControl(map);
  addGeolocationControl(map);
  addResetMapViewControl(map);

  return map;
}

/**
 * Removes the supplied MapLibre map instance and releases the WebGL context,
 * event listeners, controls, and generated DOM that it owns.
 *
 * @param map - The exact map instance previously returned by `mountMap`.
 * @returns `void`; `map.remove()` performs MapLibre's resource cleanup.
 */
export function unmountMap(map: maplibregl.Map): void {
  map.remove();
}
