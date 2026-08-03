import { renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import type { NationalParkBoundaryFeatureCollection } from '../../national-park-boundary/nationalParkBoundaryTypes.ts';

const { applyNationalParkBoundaries } = vi.hoisted(() => ({
  applyNationalParkBoundaries: vi.fn(),
}));

vi.mock('../../national-park-boundary/applyNationalParkBoundaries.ts', () => ({
  applyNationalParkBoundaries,
}));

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
  });

  it('does not apply boundaries before the map initializes', () => {
    renderHook(() =>
      useDisplayNationalParkBoundaries(null, boundaryFeatureCollection),
    );

    expect(applyNationalParkBoundaries).not.toHaveBeenCalled();
  });

  it('does not apply boundaries before GeoJSON is created', () => {
    renderHook(() =>
      useDisplayNationalParkBoundaries(initializedMap, undefined),
    );

    expect(applyNationalParkBoundaries).not.toHaveBeenCalled();
  });

  it('does not apply an empty boundary collection', () => {
    const emptyBoundaryFeatureCollection: NationalParkBoundaryFeatureCollection =
      {
        type: 'FeatureCollection',
        features: [],
      };

    renderHook(() =>
      useDisplayNationalParkBoundaries(
        initializedMap,
        emptyBoundaryFeatureCollection,
      ),
    );

    expect(applyNationalParkBoundaries).not.toHaveBeenCalled();
  });

  it('applies prepared boundaries after the map initializes', () => {
    renderHook(() =>
      useDisplayNationalParkBoundaries(
        initializedMap,
        boundaryFeatureCollection,
      ),
    );

    expect(applyNationalParkBoundaries).toHaveBeenCalledWith(
      initializedMap,
      boundaryFeatureCollection,
    );
  });
});
