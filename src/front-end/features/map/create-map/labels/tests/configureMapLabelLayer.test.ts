import { describe, expect, it, vi } from 'vitest';

import { configureMapLabelLayer } from '../configureMapLabelLayer.ts';
import type { MapInstance } from '../types/mapLabelTypes.ts';

const id = 'poi_transit';

function createMap(): MapInstance {
  return {
    getLayer: (layerId) => (layerId === id ? { id } : undefined),
    setLayoutProperty: vi.fn(),
    setLayerZoomRange: vi.fn(),
  };
}

describe('configureMapLabelLayer', () => {
  it('leaves the map unchanged when the layer is missing', () => {
    const map = createMap();

    configureMapLabelLayer(map, 'missing', { textSize: 24, iconSize: 1 });

    expect(map.setLayoutProperty).not.toHaveBeenCalled();
    expect(map.setLayerZoomRange).not.toHaveBeenCalled();
  });

  it('applies only text properties and uses the supplied zoom limits', () => {
    const map = createMap();

    configureMapLabelLayer(map, id, { textSize: 24, minZoom: 5, maxZoom: 14 });

    const setLayout = map.setLayoutProperty;
    expect(setLayout).toHaveBeenCalledTimes(3);
    expect(setLayout).toHaveBeenCalledWith(id, 'text-size', 24);
    expect(setLayout).toHaveBeenCalledWith(id, 'text-allow-overlap', false);
    expect(setLayout).toHaveBeenCalledWith(id, 'text-ignore-placement', false);
    expect(map.setLayerZoomRange).toHaveBeenCalledExactlyOnceWith(id, 5, 14);
  });

  it('applies text and icon properties with the default zoom limits', () => {
    const map = createMap();

    configureMapLabelLayer(map, id, { textSize: 18, iconSize: 1.4 });

    const setLayout = map.setLayoutProperty;
    expect(setLayout).toHaveBeenCalledTimes(6);
    expect(setLayout).toHaveBeenCalledWith(id, 'text-size', 18);
    expect(setLayout).toHaveBeenCalledWith(id, 'text-allow-overlap', false);
    expect(setLayout).toHaveBeenCalledWith(id, 'text-ignore-placement', false);
    expect(setLayout).toHaveBeenCalledWith(id, 'icon-size', 1.4);
    expect(setLayout).toHaveBeenCalledWith(id, 'icon-allow-overlap', false);
    expect(setLayout).toHaveBeenCalledWith(id, 'icon-ignore-placement', false);
    expect(map.setLayerZoomRange).toHaveBeenCalledExactlyOnceWith(id, 0, 24);
  });
});
