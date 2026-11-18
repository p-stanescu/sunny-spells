import { describe, expect, it } from 'vitest';

import { createNationalParkBoundaryFeatureCollection } from '../../national-park-boundary/display-national-parks/createNationalParkBoundaryFeatureCollection.ts';
import type {
  NationalParkBoundaryConfiguration,
  NationalParkBoundaryGeometry,
} from '../../national-park-boundary/display-national-parks/types/nationalParkTypes.ts';

const northYorkMoorsBoundary: NationalParkBoundaryGeometry = {
  type: 'Polygon',
  coordinates: [
    [
      [-1.3, 54.3],
      [-0.4, 54.3],
      [-0.4, 53.9],
      [-1.3, 54.3],
    ],
  ],
};

describe('createNationalParkBoundaryFeatureCollection', () => {
  it('creates one GeoJSON feature for every available park boundary', () => {
    const nationalParkBoundaries: NationalParkBoundaryConfiguration = {
      northYorkMoors: northYorkMoorsBoundary,
    };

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
          geometry: northYorkMoorsBoundary,
        },
      ],
    });
  });

  it('creates an empty collection when no boundaries are configured', () => {
    const nationalParkBoundaries: NationalParkBoundaryConfiguration = {};

    const featureCollection = createNationalParkBoundaryFeatureCollection(
      nationalParkBoundaries,
    );

    expect(featureCollection).toEqual({
      type: 'FeatureCollection',
      features: [],
    });
  });
});
