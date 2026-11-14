import type { TemperatureMarkerMap } from './types/temperatureRenderingTypes.ts';

/** MapLibre owns sprite loading and cancels pending requests when the map is removed. */
export function applyMapTemperatureMarkers(map: TemperatureMarkerMap): void {
  const spriteUrl = new URL(
    `${import.meta.env.BASE_URL}map/temperature-markers/sprite`,
    window.location.href,
  ).href;

  map.addSprite('temperatures', spriteUrl);
}
