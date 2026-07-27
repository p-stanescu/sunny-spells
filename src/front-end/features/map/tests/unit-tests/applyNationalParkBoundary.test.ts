import { describe, expect, it, vi } from 'vitest';

import { applyNationalParkBoundary } from '../../national-park-boundary/applyNationalParkBoundary.ts';
import type { NationalParkBoundary } from '../../national-park-boundary/nationalParkBoundaryTypes.ts';

const nationalParkBoundary: NationalParkBoundary = {
  id: 'north-york-moors',
  name: 'North York Moors',
  boundary: {
    type: 'Polygon',
    coordinates: [
      [
        [-1.3, 54.3],
        [-0.4, 54.3],
        [-0.4, 53.9],
        [-1.3, 54.3],
      ],
    ],
  },
};

describe('applyNationalParkBoundary', () => {
  it('adds the actual boundary source, translucent fill, and solid outline', () => {
    const map = {
      getSource: vi.fn().mockReturnValue(undefined),
      addSource: vi.fn(),
      addLayer: vi.fn(),
    } satisfies Parameters<typeof applyNationalParkBoundary>[0];

    applyNationalParkBoundary(map, nationalParkBoundary);

    const featureCollection = {
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          properties: {
            id: 'north-york-moors',
            name: 'North York Moors',
          },
          geometry: nationalParkBoundary.boundary,
        },
      ],
    };

    expect(map.getSource).toHaveBeenCalledWith('national-park-boundaries');
    expect(map.addSource).toHaveBeenCalledWith('national-park-boundaries', {
      type: 'geojson',
      data: featureCollection,
    });
    expect(map.addLayer).toHaveBeenNthCalledWith(1, {
      id: 'national-park-boundaries-fill',
      type: 'fill',
      source: 'national-park-boundaries',
      paint: {
        'fill-color': '#6f8f63',
        'fill-opacity': 0.18,
      },
    });
    expect(map.addLayer).toHaveBeenNthCalledWith(2, {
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

  it('does not add a duplicate source or layers', () => {
    const map = {
      getSource: vi.fn().mockReturnValue({}),
      addSource: vi.fn(),
      addLayer: vi.fn(),
    } satisfies Parameters<typeof applyNationalParkBoundary>[0];

    applyNationalParkBoundary(map, nationalParkBoundary);

    expect(map.addSource).not.toHaveBeenCalled();
    expect(map.addLayer).not.toHaveBeenCalled();
  });
});
