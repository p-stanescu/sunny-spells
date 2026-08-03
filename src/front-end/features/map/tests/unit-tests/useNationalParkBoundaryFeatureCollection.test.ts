import { renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { useNationalParkBoundaryFeatureCollection } from '../../national-park-boundary/useNationalParkBoundaryFeatureCollection.ts';
import type { NationalParks } from '../../national-park-boundary/nationalParkBoundaryTypes.ts';

describe('useNationalParkBoundaryFeatureCollection', () => {
  it('does not create GeoJSON before boundary data arrives', () => {
    const { result } = renderHook(() =>
      useNationalParkBoundaryFeatureCollection(undefined),
    );

    expect(result.current).toBeUndefined();
  });

  it('creates and memoizes GeoJSON after boundary data arrives', () => {
    const nationalParks: NationalParks = {
      northYorkMoors: {
        id: 'north-york-moors',
        name: 'North York Moors',
        boundary: {
          type: 'Polygon',
          coordinates: [],
        },
      },
    };

    const { rerender, result } = renderHook(
      ({ parks }) => useNationalParkBoundaryFeatureCollection(parks),
      {
        initialProps: {
          parks: nationalParks,
        },
      },
    );

    const firstFeatureCollection = result.current;

    rerender({
      parks: nationalParks,
    });

    expect(result.current).toBe(firstFeatureCollection);
    expect(result.current).toEqual({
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
    });
  });
});
