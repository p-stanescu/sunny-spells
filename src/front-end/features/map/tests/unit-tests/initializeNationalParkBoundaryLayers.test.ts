import { describe, expect, it, vi } from 'vitest';

import { initializeNationalParkBoundaryLayers } from '../../data-layer-presentation/national-park-boundary/utilities/initializeNationalParkBoundaryLayers.ts';

describe('initializeNationalParkBoundaryLayers', () => {
  it('adds the empty source, fill layer, and outline layer', () => {
    const getSource = vi.fn().mockReturnValue(undefined);

    const addSource = vi.fn();

    const addLayer = vi.fn();

    const map = {
      getSource,
      addSource,
      addLayer,
    } satisfies Parameters<typeof initializeNationalParkBoundaryLayers>[0];

    initializeNationalParkBoundaryLayers(map);

    expect(getSource).toHaveBeenCalledWith('national-park-boundaries');
    expect(addSource).toHaveBeenCalledWith('national-park-boundaries', {
      type: 'geojson',
      data: {
        type: 'FeatureCollection',
        features: [],
      },
    });
    expect(addLayer).toHaveBeenNthCalledWith(1, {
      id: 'national-park-boundaries-fill',
      type: 'fill',
      source: 'national-park-boundaries',
      paint: {
        'fill-color': '#6f8f63',
        'fill-opacity': 0.18,
      },
    });
    expect(addLayer).toHaveBeenNthCalledWith(2, {
      id: 'national-park-boundaries-outline',
      type: 'line',
      source: 'national-park-boundaries',
      paint: {
        'line-color': '#1f5f2a',
        'line-opacity': 1,
        'line-width': ['interpolate', ['linear'], ['zoom'], 5, 3, 10, 5],
      },
      layout: {
        'line-cap': 'round',
        'line-join': 'round',
      },
    });
  });

  it('does not add duplicate layers when the source already exists', () => {
    const addSource = vi.fn();

    const addLayer = vi.fn();

    const map = {
      getSource: vi.fn().mockReturnValue({}),
      addSource,
      addLayer,
    } satisfies Parameters<typeof initializeNationalParkBoundaryLayers>[0];

    initializeNationalParkBoundaryLayers(map);

    expect(addSource).not.toHaveBeenCalled();
    expect(addLayer).not.toHaveBeenCalled();
  });
});
