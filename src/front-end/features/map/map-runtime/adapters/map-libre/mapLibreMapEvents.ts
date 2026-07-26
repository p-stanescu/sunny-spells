import type maplibregl from 'maplibre-gl';

/**
 * Registers a listener that runs whenever MapLibre emits its load event.
 *
 * @param map - The MapLibre map that owns the load event.
 * @param listener - The callback to run when the event is emitted.
 * @returns `void`; the listener is registered on the map.
 */
export function onMapLoad(map: maplibregl.Map, listener: () => void): void {
  map.on('load', listener);
}
