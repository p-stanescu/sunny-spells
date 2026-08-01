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

const lakeDistrictBoundary: NationalParkBoundary = {
  id: 'lake-district',
  name: 'Lake District',
  boundary: {
    type: 'MultiPolygon',
    coordinates: [],
  },
};

describe('createNationalParkBoundaryFeatureCollection', () => {
  it('creates one GeoJSON feature for each park identity and geometry', () => {
    const nationalParkBoundaries = [nationalParkBoundary, lakeDistrictBoundary];

    const featureCollection = createNationalParkBoundaryFeatureCollection(
      nationalParkBoundaries,
    );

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
        {
          type: 'Feature',
          properties: {
            id: 'lake-district',
            name: 'Lake District',
          },
          geometry: lakeDistrictBoundary.boundary,
        },
      ],
    });
  });

  it('creates an empty feature collection when there are no boundaries', () => {
    const featureCollection = createNationalParkBoundaryFeatureCollection([]);

    expect(featureCollection).toEqual({
      type: 'FeatureCollection',
      features: [],
    });
  });
});
