import type { TemperatureMarkerImage } from './types/temperatureMarkerImageTypes.ts';

export const TEMPERATURE_MARKER_IMAGE_ID = 'weather-temperature-pill';

/** Creates a stretchable white pill with a fixed blue dot and pale blue border. */
export function createTemperatureMarkerImage(): TemperatureMarkerImage {
  const width = 64;

  const height = 48;

  const data = new Uint8Array(width * height * 4);

  for (let pixel = 0; pixel < width * height; pixel += 1) {
    const x = (pixel % width) + 0.5;

    const y = Math.floor(pixel / width) + 0.5;

    // Only the middle strip stretches: the rounded ends and dot stay circular.
    const edgeDistance = Math.hypot(x - Math.max(24, Math.min(40, x)), y - 24);

    const dotDistance = Math.hypot(x - 18, y - 24);

    const dotCoverage = Math.max(0, Math.min(1, 9 - dotDistance));

    const background = edgeDistance > 21 ? [180, 205, 236] : [255, 255, 255];

    const blue = [40, 130, 255];

    const color = background.map((channel, index) =>
      Math.round(channel * (1 - dotCoverage) + blue[index] * dotCoverage),
    );

    data.set(
      [...color, Math.round(255 * Math.max(0, Math.min(1, 23 - edgeDistance)))],
      pixel * 4,
    );
  }

  return { width, height, data };
}
