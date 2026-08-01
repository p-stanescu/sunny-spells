import maplibregl from 'maplibre-gl';

import 'maplibre-gl/dist/maplibre-gl.css';
import { applyMapLabelStyles } from '../../../map-labels/applyMapLabelStyles.ts';
import type { SetInitializedMap } from '../../types/mapViewModelTypes.ts';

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
    center: [-3.2, 55.2],
    zoom: 6,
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

  const navigationControl = new maplibregl.NavigationControl(
    navigationControlOptions,
  );

  const navigationControlPosition = 'bottom-right';

  map.addControl(navigationControl, navigationControlPosition);
}

/**
 * Mounts and configures one MapLibre map. It asks `createMap` to construct the
 * only map instance, registers the work that requires its style to load, and
 * adds the navigation control that can be attached immediately.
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
   * Navigation controls use MapLibre's container DOM rather than its loaded
   * style, so this control can be attached without waiting for the load event.
   */
  addNavigationControl(map);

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
