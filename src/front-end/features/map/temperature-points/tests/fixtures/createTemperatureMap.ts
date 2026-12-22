import type { GeoJSONSource } from 'maplibre-gl';
import { vi, type Mocked } from 'vitest';
import type { TemperaturePointMap } from '../../types/temperatureRenderingTypes.ts';

export function createTemperatureMap(source?: {
  setData: GeoJSONSource['setData'];
}): {
  map: Mocked<TemperaturePointMap>;
} {
  const map: Mocked<TemperaturePointMap> = {
    getSource: vi.fn(() => undefined),
    getLayer: vi.fn<TemperaturePointMap['getLayer']>(),
    addSource: vi.fn<TemperaturePointMap['addSource']>(),
    addLayer: vi.fn<TemperaturePointMap['addLayer']>(),
  };

  vi.mocked(map.getSource<GeoJSONSource>, { partial: true }).mockReturnValue(
    source,
  );

  return { map };
}
