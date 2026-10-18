import { beforeEach, describe, expect, it, vi } from 'vitest';

import { displayNationalParksOnMap } from '../../adapters/map-libre/national-parks/displayNationalParksOnMap.ts';
import type { NationalParkBoundaryFeatureCollection } from '../../national-park-boundary/display-national-parks/types/nationalParkTypes.ts';

const { createNationalParkBoundaryFeatureCollection } = vi.hoisted(() => {
  const preparation = { createNationalParkBoundaryFeatureCollection: vi.fn() };

  return preparation;
});

vi.mock(
  '../../national-park-boundary/display-national-parks/createNationalParkBoundaryFeatureCollection.ts',
  () => {
    const preparation = { createNationalParkBoundaryFeatureCollection };

    return preparation;
  },
);

const boundaryFeatureCollection: NationalParkBoundaryFeatureCollection = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: {
        id: 'north-york-moors',
        name: 'North York Moors',
      },
      geometry: {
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
    },
  ],
};

describe('displayNationalParksOnMap', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    createNationalParkBoundaryFeatureCollection.mockReturnValue(
      boundaryFeatureCollection,
    );
  });

  it('adds all boundaries, a translucent fill, and a solid outline', () => {
    const map = {
      getSource: vi.fn().mockReturnValue(undefined),
      addSource: vi.fn(),
      addLayer: vi.fn(),
    } satisfies Parameters<typeof displayNationalParksOnMap>[0];

    const result = displayNationalParksOnMap(map);

    expect(result).toEqual({ ok: true, value: boundaryFeatureCollection });

    expect(map.getSource).toHaveBeenCalledWith('national-park-boundaries');
    expect(map.addSource).toHaveBeenCalledWith('national-park-boundaries', {
      type: 'geojson',
      data: boundaryFeatureCollection,
    });
    expect(map.addLayer).toHaveBeenNthCalledWith(1, {
      id: 'national-park-boundaries-fill',
      type: 'fill',
      source: 'national-park-boundaries',
      paint: {
        'fill-color': '#6F8F63',
        'fill-opacity': 0.18,
      },
    });
    expect(map.addLayer).toHaveBeenNthCalledWith(2, {
      id: 'national-park-boundaries-outline',
      type: 'line',
      source: 'national-park-boundaries',
      paint: {
        'line-color': '#1F5F2A',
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
    } satisfies Parameters<typeof displayNationalParksOnMap>[0];

    const result = displayNationalParksOnMap(map);

    expect(result).toEqual({ ok: true, value: null });

    expect(createNationalParkBoundaryFeatureCollection).not.toHaveBeenCalled();
    expect(map.addSource).not.toHaveBeenCalled();
    expect(map.addLayer).not.toHaveBeenCalled();
  });
});
