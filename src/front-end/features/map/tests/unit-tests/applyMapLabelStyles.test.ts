import { describe, expect, it, vi } from 'vitest';

import { applyMapLabelStyles } from '../../base-map-presentation/map-labels/utilities/applyMapLabelStyles.ts';

describe('applyMapLabelStyles', () => {
  it('applies text and icon styling only to layers present in the map style', () => {
    const setLayoutProperty = vi.fn();

    const setLayerZoomRange = vi.fn();

    const availableLayers = new Set(['label_city', 'poi_transit']);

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

    expect(setLayoutProperty).toHaveBeenCalledTimes(9);
    expect(setLayoutProperty).toHaveBeenCalledWith('label_city', 'text-size', [
      'interpolate',
      ['linear'],
      ['zoom'],
      5,
      29,
      9,
      34,
      14,
      41,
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
    expect(setLayerZoomRange).toHaveBeenCalledTimes(2);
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
