import type { Map, SymbolLayerSpecification } from 'maplibre-gl';
import { describe, expect, it, vi } from 'vitest';
import { applyMapLabelStyles } from '../applyMapLabelStyles.ts';
import type { MapInstance } from '../types/mapLabelTypes.ts';

describe('applyMapLabelStyles', () => {
  it('applies configured visibility ranges only to layers present in the style', () => {
    const availableLayers = [
      'label_town',
      'label_city',
      'label_city_capital',
      'poi_transit',
    ].map(
      (id) =>
        ({
          id,
          type: 'symbol',
          source: 'test-labels',
        }) satisfies SymbolLayerSpecification,
    );

    const map = {
      getLayer: (id): SymbolLayerSpecification | undefined =>
        availableLayers.find((layer) => layer.id === id),
      setLayoutProperty: vi.fn<Map['setLayoutProperty']>(),
      setLayerZoomRange: vi.fn<Map['setLayerZoomRange']>(),
    } satisfies MapInstance;

    applyMapLabelStyles(map);

    const expectedZoomRanges = [
      ['label_town', 8, 24],
      ['label_city', 5, 24],
      ['label_city_capital', 5, 24],
      ['poi_transit', 15, 24],
    ] satisfies Parameters<Map['setLayerZoomRange']>[];

    expect(map.setLayerZoomRange.mock.calls).toEqual(expectedZoomRanges);

    const actualStyledLayerIds = new Set(
      map.setLayoutProperty.mock.calls.map(([id]) => id),
    );

    const expectedStyledLayerIds = new Set(availableLayers.map(({ id }) => id));

    expect(actualStyledLayerIds).toEqual(expectedStyledLayerIds);
  });
});
