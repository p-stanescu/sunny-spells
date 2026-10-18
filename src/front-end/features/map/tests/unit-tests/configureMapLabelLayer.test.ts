import { describe, expect, it, vi } from 'vitest';

import { configureMapLabelLayer } from '../../adapters/map-libre/labels/configureMapLabelLayer.ts';

describe('configureMapLabelLayer', () => {
  it('leaves the map unchanged when the requested layer does not exist', () => {
    const map = {
      getLayer: vi.fn().mockReturnValue(undefined),
      setLayoutProperty: vi.fn(),
      setLayerZoomRange: vi.fn(),
    } satisfies Parameters<typeof configureMapLabelLayer>[0];

    const labelStyle = {
      textSize: 24,
    };

    configureMapLabelLayer(map, 'missing-label-layer', labelStyle);

    expect(map.getLayer).toHaveBeenCalledWith('missing-label-layer');
    expect(map.setLayoutProperty).not.toHaveBeenCalled();
    expect(map.setLayerZoomRange).not.toHaveBeenCalled();
  });

  it('configures text presentation and zoom limits for an existing layer', () => {
    const map = {
      getLayer: vi.fn().mockReturnValue({}),
      setLayoutProperty: vi.fn(),
      setLayerZoomRange: vi.fn(),
    } satisfies Parameters<typeof configureMapLabelLayer>[0];

    const textSize = ['interpolate', ['linear'], ['zoom'], 5, 29, 14, 41];

    const labelStyle = {
      minZoom: 5,
      maxZoom: 14,
      textSize,
    };

    configureMapLabelLayer(map, 'label_city', labelStyle);

    expect(map.setLayoutProperty).toHaveBeenCalledTimes(3);
    expect(map.setLayoutProperty).toHaveBeenCalledWith(
      'label_city',
      'text-size',
      textSize,
    );
    expect(map.setLayoutProperty).toHaveBeenCalledWith(
      'label_city',
      'text-allow-overlap',
      false,
    );
    expect(map.setLayoutProperty).toHaveBeenCalledWith(
      'label_city',
      'text-ignore-placement',
      false,
    );
    expect(map.setLayerZoomRange).toHaveBeenCalledWith('label_city', 5, 14);
  });

  it('configures icon presentation when the layer has an icon size', () => {
    const map = {
      getLayer: vi.fn().mockReturnValue({}),
      setLayoutProperty: vi.fn(),
      setLayerZoomRange: vi.fn(),
    } satisfies Parameters<typeof configureMapLabelLayer>[0];

    const iconSize = ['interpolate', ['linear'], ['zoom'], 15, 1.4, 18, 1.8];

    const labelStyle = {
      textSize: 18,
      iconSize,
    };

    configureMapLabelLayer(map, 'poi_transit', labelStyle);

    expect(map.setLayoutProperty).toHaveBeenCalledTimes(6);
    expect(map.setLayoutProperty).toHaveBeenCalledWith(
      'poi_transit',
      'icon-size',
      iconSize,
    );
    expect(map.setLayoutProperty).toHaveBeenCalledWith(
      'poi_transit',
      'icon-allow-overlap',
      false,
    );
    expect(map.setLayoutProperty).toHaveBeenCalledWith(
      'poi_transit',
      'icon-ignore-placement',
      false,
    );
    expect(map.setLayerZoomRange).toHaveBeenCalledWith('poi_transit', 0, 24);
  });
});
