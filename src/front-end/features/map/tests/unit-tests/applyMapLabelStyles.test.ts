import { describe, expect, it, vi } from 'vitest';
import { applyMapLabelStyles } from '../../adapters/labels/applyMapLabelStyles.ts';

describe('applyMapLabelStyles', () => {
  it('applies configured visibility ranges only to layers present in the style', () => {
    const availableLayers = new Set([
      'label_town',
      'label_city',
      'label_city_capital',
      'poi_transit',
    ]);

    const map = {
      getLayer: vi.fn((id: string) =>
        availableLayers.has(id) ? { id } : undefined,
      ),
      setLayoutProperty: vi.fn(),
      setLayerZoomRange: vi.fn(),
    } satisfies Parameters<typeof applyMapLabelStyles>[0];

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
    expect(new Set(map.setLayoutProperty.mock.calls.map(([id]) => id))).toEqual(
      availableLayers,
    );
  });
});
