import { vi, type Mock } from 'vitest';
import type { TemperaturePointMap } from '../../../adapters/temperatures/types/temperatureRenderingTypes.ts';

export function createTemperatureMap(): {
  map: { [Method in keyof TemperaturePointMap]: Mock };
} {
  const map = {
    getSource: vi.fn(),
    getLayer: vi.fn(),
    addSource: vi.fn(),
    addLayer: vi.fn(),
  } satisfies TemperaturePointMap;

  return { map };
}
