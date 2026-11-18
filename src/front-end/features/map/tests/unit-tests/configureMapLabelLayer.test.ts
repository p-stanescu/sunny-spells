import type { Map, SymbolLayerSpecification } from 'maplibre-gl';
import { describe, expect, it, vi } from 'vitest';

import { configureMapLabelLayer } from '../../adapters/labels/configureMapLabelLayer.ts';
import type {
  MapInstance,
  MapLabelStyle,
} from '../../adapters/labels/types/mapLabelTypes.ts';

// MapLibre makes layout optional; remove undefined so we can access its property types.
type SymbolLayout = NonNullable<SymbolLayerSpecification['layout']>;

describe('configureMapLabelLayer', () => {
  it('leaves the map unchanged when the requested layer does not exist', () => {
    const map = {
      getLayer: vi.fn<Map['getLayer']>().mockReturnValue(undefined),
      setLayoutProperty: vi.fn<Map['setLayoutProperty']>(),
      setLayerZoomRange: vi.fn<Map['setLayerZoomRange']>(),
    } satisfies MapInstance;

    const labelStyle = {
      textSize: 24,
    } satisfies MapLabelStyle;

    configureMapLabelLayer(map, 'missing-label-layer', labelStyle);

    expect(map.getLayer).toHaveBeenCalledWith('missing-label-layer');
    expect(map.setLayoutProperty).not.toHaveBeenCalled();
    expect(map.setLayerZoomRange).not.toHaveBeenCalled();
  });

  it('configures text presentation and zoom limits for an existing layer', () => {
    const layer = {
      id: 'label_city',
      type: 'symbol',
      source: 'test-labels',
    } satisfies SymbolLayerSpecification;

    const map = {
      getLayer: vi.fn<Map['getLayer']>(),
      setLayoutProperty: vi.fn<Map['setLayoutProperty']>(),
      setLayerZoomRange: vi.fn<Map['setLayerZoomRange']>(),
    } satisfies MapInstance;

    vi.mocked(map.getLayer, { partial: true }).mockReturnValue(layer);

    const textSize: NonNullable<SymbolLayout['text-size']> = [
      'interpolate',
      ['linear'],
      ['zoom'],
      5,
      29,
      14,
      41,
    ];

    const labelStyle = {
      minZoom: 5,
      maxZoom: 14,
      textSize,
    } satisfies MapLabelStyle;

    configureMapLabelLayer(map, layer.id, labelStyle);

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
    const layer = {
      id: 'poi_transit',
      type: 'symbol',
      source: 'test-labels',
    } satisfies SymbolLayerSpecification;

    const map = {
      getLayer: vi.fn<Map['getLayer']>(),
      setLayoutProperty: vi.fn<Map['setLayoutProperty']>(),
      setLayerZoomRange: vi.fn<Map['setLayerZoomRange']>(),
    } satisfies MapInstance;

    vi.mocked(map.getLayer, { partial: true }).mockReturnValue(layer);

    const iconSize: NonNullable<SymbolLayout['icon-size']> = [
      'interpolate',
      ['linear'],
      ['zoom'],
      15,
      1.4,
      18,
      1.8,
    ];

    const labelStyle = {
      textSize: 18,
      iconSize,
    } satisfies MapLabelStyle;

    configureMapLabelLayer(map, layer.id, labelStyle);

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
