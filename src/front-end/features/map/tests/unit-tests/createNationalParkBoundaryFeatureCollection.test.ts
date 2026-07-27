import { describe, expect, it } from 'vitest';

import { createNationalParkBoundaryFeatureCollection } from '../../national-park-boundary/createNationalParkBoundaryFeatureCollection.ts';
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

describe('createNationalParkBoundaryFeatureCollection', () => {
  it('creates one GeoJSON feature containing the park identity and geometry', () => {
    const featureCollection =
      createNationalParkBoundaryFeatureCollection(nationalParkBoundary);

    expect(featureCollection).toEqual({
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
    });
  });
});
