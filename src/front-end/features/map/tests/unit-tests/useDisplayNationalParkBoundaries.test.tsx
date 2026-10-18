import { renderHook } from '@testing-library/react';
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

  it('does not apply boundaries before the map initializes', () => {
    renderHook(() => useDisplayNationalParkBoundaries(null));

    expect(initializedMap.getSource).not.toHaveBeenCalled();
    expect(initializedMap.addSource).not.toHaveBeenCalled();
    expect(initializedMap.addLayer).not.toHaveBeenCalled();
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
      {
        type: 'geojson',
        data: emptyBoundaryFeatureCollection,
      },
    );
  });

  it('applies prepared boundaries after the map initializes', () => {
    renderHook(() => useDisplayNationalParkBoundaries(initializedMap));

    expect(initializedMap.addSource).toHaveBeenCalledWith(
      'national-park-boundaries',
      {
        type: 'geojson',
        data: boundaryFeatureCollection,
      },
    );
  });
});
