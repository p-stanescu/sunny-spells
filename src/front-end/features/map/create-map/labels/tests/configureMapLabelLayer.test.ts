import type { Map, SymbolLayerSpecification } from 'maplibre-gl';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { configureMapLabelLayer } from '../configureMapLabelLayer.ts';
import type { MapInstance, MapLabelStyle } from '../types/mapLabelTypes.ts';

// MapLibre makes layout optional; remove undefined so we can access its property types.
type SymbolLayout = NonNullable<SymbolLayerSpecification['layout']>;

describe('configureMapLabelLayer', () => {
  const layer = {
    id: 'poi_transit',
    type: 'symbol',
    source: 'test-labels',
  } satisfies SymbolLayerSpecification;

  const mockGetLayer = vi.mocked(vi.fn<Map['getLayer']>(), { partial: true });

  const map = {
    getLayer: mockGetLayer,
    setLayoutProperty: vi.fn<Map['setLayoutProperty']>(),
    setLayerZoomRange: vi.fn<Map['setLayerZoomRange']>(),
  } satisfies MapInstance;

  beforeEach(() => {
    mockGetLayer.mockReset().mockReturnValue(layer);
    map.setLayoutProperty.mockClear();
    map.setLayerZoomRange.mockClear();
  });

  it('leaves the map unchanged when the requested layer does not exist', () => {
    mockGetLayer.mockReturnValue(undefined);

    configureMapLabelLayer(map, layer.id, { textSize: 24, iconSize: 1 });

    expect(map.setLayoutProperty).not.toHaveBeenCalled();
    expect(map.setLayerZoomRange).not.toHaveBeenCalled();
  });

  it('configures text presentation and zoom limits for an existing layer', () => {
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

    const expectedLayoutProperties = [
      [layer.id, 'text-size', textSize],
      [layer.id, 'text-allow-overlap', false],
      [layer.id, 'text-ignore-placement', false],
    ];
    expect(map.setLayoutProperty.mock.calls).toEqual(expectedLayoutProperties);
    expect(map.setLayerZoomRange).toHaveBeenCalledExactlyOnceWith(
      layer.id,
      5,
      14,
    );
  });

  it('configures text and icons with default zoom limits when none are supplied', () => {
    const iconSize: NonNullable<SymbolLayout['icon-size']> = [
      'interpolate',
      ['linear'],
      ['zoom'],
      15,
      1.4,
      18,
      1.8,
    ];

    const labelStyle = { textSize: 18, iconSize } satisfies MapLabelStyle;

    configureMapLabelLayer(map, layer.id, labelStyle);

    const expectedLayoutProperties = [
      [layer.id, 'text-size', labelStyle.textSize],
      [layer.id, 'text-allow-overlap', false],
      [layer.id, 'text-ignore-placement', false],
      [layer.id, 'icon-size', iconSize],
      [layer.id, 'icon-allow-overlap', false],
      [layer.id, 'icon-ignore-placement', false],
    ];
    expect(map.setLayoutProperty.mock.calls).toEqual(expectedLayoutProperties);
    expect(map.setLayerZoomRange).toHaveBeenCalledExactlyOnceWith(
      layer.id,
      0,
      24,
    );
  });
});
