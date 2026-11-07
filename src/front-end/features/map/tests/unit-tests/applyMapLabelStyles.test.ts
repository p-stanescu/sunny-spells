import { describe, expect, it, vi } from 'vitest';

import { applyMapLabelStyles } from '../../adapters/map-libre/labels/applyMapLabelStyles.ts';

describe('applyMapLabelStyles', () => {
  it('applies text and icon styling only to layers present in the map style', () => {
    const setLayoutProperty = vi.fn();

    const setLayerZoomRange = vi.fn();

    const availableLayers = new Set([
      'label_town',
      'label_city',
      'label_city_capital',
      'poi_transit',
    ]);

    const map = {
      getLayer: vi.fn((layerId: string) => {
        const layerIsAvailable = availableLayers.has(layerId);

        if (layerIsAvailable) {
          return {};
        }

        return undefined;
      }),
      setLayoutProperty,
      setLayerZoomRange,
    } satisfies Parameters<typeof applyMapLabelStyles>[0];

    applyMapLabelStyles(map);

    expect(setLayoutProperty).toHaveBeenCalledTimes(15);
    for (const { id, minZoom, textSize } of [
      {
        id: 'label_town',
        minZoom: 8,
        textSize: ['interpolate', ['linear'], ['zoom'], 8, 14, 12, 17, 16, 20],
      },
      {
        id: 'label_city_capital',
        minZoom: 5,
        textSize: ['interpolate', ['linear'], ['zoom'], 5, 17, 9, 20, 14, 24],
      },
    ]) {
      expect(setLayoutProperty).toHaveBeenCalledWith(id, 'text-size', textSize);
      expect(setLayoutProperty).toHaveBeenCalledWith(
        id,
        'text-allow-overlap',
        false,
      );
      expect(setLayoutProperty).toHaveBeenCalledWith(
        id,
        'text-ignore-placement',
        false,
      );
      expect(setLayerZoomRange).toHaveBeenCalledWith(id, minZoom, 24);
    }
    expect(setLayoutProperty).toHaveBeenCalledWith('label_city', 'text-size', [
      'interpolate',
      ['linear'],
      ['zoom'],
      5,
      16,
      9,
      19,
      14,
      23,
    ]);
    expect(setLayoutProperty).toHaveBeenCalledWith(
      'label_city',
      'text-allow-overlap',
      false,
    );
    expect(setLayoutProperty).toHaveBeenCalledWith(
      'label_city',
      'text-ignore-placement',
      false,
    );
    expect(setLayoutProperty).toHaveBeenCalledWith('poi_transit', 'icon-size', [
      'interpolate',
      ['linear'],
      ['zoom'],
      15,
      1.4,
      18,
      1.8,
    ]);
    expect(setLayoutProperty).toHaveBeenCalledWith(
      'poi_transit',
      'icon-allow-overlap',
      false,
    );
    expect(setLayoutProperty).toHaveBeenCalledWith(
      'poi_transit',
      'icon-ignore-placement',
      false,
    );
    expect(setLayerZoomRange).toHaveBeenCalledTimes(4);
    expect(setLayerZoomRange).toHaveBeenCalledWith('label_city', 5, 24);
    expect(setLayerZoomRange).toHaveBeenCalledWith('poi_transit', 15, 24);
  });

  it('does not mutate the map when none of the configured layers exist', () => {
    const setLayoutProperty = vi.fn();

    const setLayerZoomRange = vi.fn();

    const map = {
      getLayer: vi.fn().mockReturnValue(undefined),
      setLayoutProperty,
      setLayerZoomRange,
    } satisfies Parameters<typeof applyMapLabelStyles>[0];

    applyMapLabelStyles(map);

    expect(setLayoutProperty).not.toHaveBeenCalled();
    expect(setLayerZoomRange).not.toHaveBeenCalled();
  });
});
