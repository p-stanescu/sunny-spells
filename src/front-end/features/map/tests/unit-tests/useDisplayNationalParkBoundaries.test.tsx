import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import type { NationalParkBoundaryFeatureCollection } from '../../national-park-boundary/display-national-parks/types/nationalParkTypes.ts';

const { createNationalParkBoundaryFeatureCollection } = vi.hoisted(() => {
  const preparation = { createNationalParkBoundaryFeatureCollection: vi.fn() };

  return preparation;
});

vi.mock(
  '../../national-park-boundary/display-national-parks/createNationalParkBoundaryFeatureCollection.ts',
  () => {
    const boundaryPreparation = { createNationalParkBoundaryFeatureCollection };

    return boundaryPreparation;
  },
);

import { useDisplayNationalParkBoundaries } from '../../national-park-boundary/useDisplayNationalParkBoundaries.ts';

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
        coordinates: [],
      },
    },
  ],
};

const initializedMap = {
  getSource: vi.fn(),
  addSource: vi.fn(),
  addLayer: vi.fn(),
};

describe('useDisplayNationalParkBoundaries', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    createNationalParkBoundaryFeatureCollection.mockReturnValue(
      boundaryFeatureCollection,
    );
  });

  it('passes an empty boundary collection to the renderer', () => {
    const emptyBoundaryFeatureCollection: NationalParkBoundaryFeatureCollection =
      {
        type: 'FeatureCollection',
        features: [],
      };

    createNationalParkBoundaryFeatureCollection.mockReturnValue(
      emptyBoundaryFeatureCollection,
    );

    renderHook(() => useDisplayNationalParkBoundaries(initializedMap));

    expect(initializedMap.addSource).toHaveBeenCalledWith(
      'national-park-boundaries',
      { type: 'geojson', data: emptyBoundaryFeatureCollection },
    );
  });

  it('waits for map initialization before applying prepared boundaries', () => {
    const initialProps: { map: typeof initializedMap | null } = { map: null };

    const { rerender } = renderHook(
      ({ map }) => useDisplayNationalParkBoundaries(map),
      { initialProps },
    );

    expect(initializedMap.addSource).not.toHaveBeenCalled();

    act(() => rerender({ map: initializedMap }));

    expect(initializedMap.addSource).toHaveBeenCalledWith(
      'national-park-boundaries',
      { type: 'geojson', data: boundaryFeatureCollection },
    );
  });
});
