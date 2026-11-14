import { beforeEach, describe, expect, it, vi } from 'vitest';

import { displayNationalParksOnMap } from '../../national-park-boundary/displayNationalParksOnMap.ts';
import type { NationalParkBoundaryFeatureCollection } from '../../national-park-boundary/display-national-parks/types/nationalParkTypes.ts';

const { createNationalParkBoundaryFeatureCollection } = vi.hoisted(() => ({
  createNationalParkBoundaryFeatureCollection: vi.fn(),
}));

vi.mock(
  '../../national-park-boundary/display-national-parks/createNationalParkBoundaryFeatureCollection.ts',
  () => ({ createNationalParkBoundaryFeatureCollection }),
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
    createNationalParkBoundaryFeatureCollection.mockReset();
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

    displayNationalParksOnMap(map);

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

    displayNationalParksOnMap(map);

    expect(createNationalParkBoundaryFeatureCollection).not.toHaveBeenCalled();
    expect(map.addSource).not.toHaveBeenCalled();
    expect(map.addLayer).not.toHaveBeenCalled();
  });
  it('propagates a renderer exception without continuing layer setup', () => {
    const error = new Error('Map style unavailable');

    const map = {
      getSource: (): never => {
        throw error;
      },
      addSource: vi.fn(),
      addLayer: vi.fn(),
    };

    expect(() => displayNationalParksOnMap(map)).toThrow(error);
    expect(map.addSource).not.toHaveBeenCalled();
    expect(map.addLayer).not.toHaveBeenCalled();
  });
});
