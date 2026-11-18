import { vi, type Mocked } from 'vitest';
import type { TemperaturePointMap } from '../../../temperature-points/types/temperatureRenderingTypes.ts';

export function createTemperatureMap(): {
  map: Mocked<TemperaturePointMap>;
} {
  const map: Mocked<TemperaturePointMap> = {
    getSource: vi.fn(() => undefined),
    getLayer: vi.fn<TemperaturePointMap['getLayer']>(),
    addSource: vi.fn<TemperaturePointMap['addSource']>(),
    addLayer: vi.fn<TemperaturePointMap['addLayer']>(),
  };

  return { map };
}
