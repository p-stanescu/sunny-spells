import { renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { useNationalParkBoundaryFeatureCollection } from '../../national-park-boundary/useNationalParkBoundaryFeatureCollection.ts';
import type { NationalParkBoundaryConfiguration } from '../../national-park-boundary/nationalParkBoundaryTypes.ts';

describe('useNationalParkBoundaryFeatureCollection', () => {
  it('creates empty GeoJSON when no boundaries are configured', () => {
    const { result } = renderHook(() =>
      useNationalParkBoundaryFeatureCollection({}),
    );

    expect(result.current).toEqual({
      type: 'FeatureCollection',
      features: [],
    });
  });

  it('creates and memoizes GeoJSON from boundary configuration', () => {
    const nationalParkBoundaries: NationalParkBoundaryConfiguration = {
      northYorkMoors: {
        type: 'Polygon',
        coordinates: [],
      },
    };

    const { rerender, result } = renderHook(
      ({ boundaries }) => useNationalParkBoundaryFeatureCollection(boundaries),
      {
        initialProps: {
          boundaries: nationalParkBoundaries,
        },
      },
    );

    const firstFeatureCollection = result.current;

    rerender({
      boundaries: nationalParkBoundaries,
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
