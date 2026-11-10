import type * as maplibregl from 'maplibre-gl';

import { applyMapLabelStyles } from './labels/applyMapLabelStyles.ts';
import { addNavigationControl } from './navigation/addNavigationControl.ts';
import { addGeolocationControl } from './navigation/addGeolocationControl.ts';
import { addResetMapViewControl } from './navigation/addResetMapViewControl.ts';
import { createMap } from './createMap.ts';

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
  setInitializedMap: (map: maplibregl.Map) => void,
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
