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

/**
 * Registers a listener that runs only for the next MapLibre load event.
 *
 * @param map - The MapLibre map that owns the load event.
 * @param listener - The callback to run once when the event is emitted.
 * @returns `void`; the one-time listener is registered on the map.
 */
export function onceMapLoad(map: maplibregl.Map, listener: () => void): void {
  map.once('load', listener);
}

/**
 * Reads whether the MapLibre style has completed loading.
 *
 * @param map - The MapLibre map whose style state is inspected.
 * @returns The `boolean | void` style-loaded result exposed through the port.
 */
export function isStyleLoaded(map: maplibregl.Map): boolean | void {
  const mapStyleIsLoaded = map.isStyleLoaded();

  return mapStyleIsLoaded;
}
