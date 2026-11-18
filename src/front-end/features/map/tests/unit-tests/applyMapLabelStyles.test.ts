import type { Map, SymbolLayerSpecification } from 'maplibre-gl';
import { describe, expect, it, vi } from 'vitest';
import { applyMapLabelStyles } from '../../adapters/labels/applyMapLabelStyles.ts';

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

    const availableLayerIds = new Set(availableLayers.map(({ id }) => id));

    const map = {
      getLayer: vi.fn<Map['getLayer']>(),
      setLayoutProperty: vi.fn<Map['setLayoutProperty']>(),
      setLayerZoomRange: vi.fn<Map['setLayerZoomRange']>(),
    } satisfies Parameters<typeof applyMapLabelStyles>[0];

    vi.mocked(map.getLayer, { partial: true }).mockImplementation((id) =>
      availableLayers.find((layer) => layer.id === id),
    );

    applyMapLabelStyles(map);

    expect(map.setLayerZoomRange.mock.calls).toEqual(
      expect.arrayContaining([
        ['label_town', 8, 24],
        ['label_city', 5, 24],
        ['label_city_capital', 5, 24],
        ['poi_transit', 15, 24],
      ]),
    );
    expect(map.setLayerZoomRange).toHaveBeenCalledTimes(4);
    const styledLayerIds = new Set(
      map.setLayoutProperty.mock.calls.map(([id]) => id),
    );

    expect(styledLayerIds).toEqual(availableLayerIds);
  });
});
