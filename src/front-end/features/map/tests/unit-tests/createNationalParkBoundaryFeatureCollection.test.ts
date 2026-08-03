import { describe, expect, it } from 'vitest';

import { createNationalParkBoundaryFeatureCollection } from '../../national-park-boundary/createNationalParkBoundaryFeatureCollection.ts';
import type {
  NationalParkBoundaryGeometry,
  NationalParks,
} from '../../national-park-boundary/nationalParkBoundaryTypes.ts';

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
    const nationalParks: NationalParks = {
      northYorkMoors: {
        id: 'north-york-moors',
        name: 'North York Moors',
        boundary: northYorkMoorsBoundary,
      },
      parkWithoutBoundary: {
        id: 'park-without-boundary',
        name: 'Park without boundary',
      },
    };

    const featureCollection =
      createNationalParkBoundaryFeatureCollection(nationalParks);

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

  it('creates an empty collection when no park has boundary data', () => {
    const nationalParks: NationalParks = {
      parkWithoutBoundary: {
        id: 'park-without-boundary',
        name: 'Park without boundary',
      },
    };

    const featureCollection =
      createNationalParkBoundaryFeatureCollection(nationalParks);

    expect(featureCollection).toEqual({
      type: 'FeatureCollection',
      features: [],
    });
  });
});
