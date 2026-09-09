export const TEMPERATURE_MARKER_IMAGE_ID = 'weather-temperature-dot';

/** Creates a small blue marker with a white rim, without external image loading. */
export function createTemperatureMarkerImage(): {
  width: number;
  height: number;
  data: Uint8Array;
} {
  const width = 24;

  const data = new Uint8Array(width * width * 4);

  for (let pixel = 0; pixel < width * width; pixel += 1) {
    const x = (pixel % width) - 11.5;

    const y = Math.floor(pixel / width) - 11.5;

    const distance = Math.hypot(x, y);

    const color = distance < 7 ? [53, 166, 200] : [255, 255, 255];
    data.set(
      [...color, Math.round(255 * Math.max(0, Math.min(1, 10 - distance)))],
      pixel * 4,
    );
  }

  return { width, height: width, data };
}
