import { vi, type Mock } from 'vitest';
import type { TemperaturePointMap } from '../../../adapters/map-libre/temperatures/types/temperatureRenderingTypes.ts';

export function createTemperatureMap(): {
  image: HTMLImageElement;
  map: { [Method in keyof TemperaturePointMap]: Mock };
} {
  const image = new Image(192, 240);

  const map = {
    getSource: vi.fn(),
    getLayer: vi.fn(),
    loadImage: vi.fn().mockResolvedValue({ data: image }),
    addImage: vi.fn(),
    addSource: vi.fn(),
    addLayer: vi.fn(),
  } satisfies TemperaturePointMap;

  return { map, image };
}
