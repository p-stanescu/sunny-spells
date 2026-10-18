import { describe, expect, it, vi } from 'vitest';

import { createNationalParkBoundaryFeatureCollection } from '../../national-park-boundary/display-national-parks/createNationalParkBoundaryFeatureCollection.ts';
import type {
  NationalParkBoundaryConfiguration,
  NationalParkBoundaryGeometry,
} from '../../national-park-boundary/display-national-parks/types/nationalParkTypes.ts';

const configuration = vi.hoisted(() => {
  const mockedConfiguration: { boundaries: NationalParkBoundaryConfiguration } =
    {
      boundaries: {},
    };

  return mockedConfiguration;
});

vi.mock(
  '../../national-park-boundary/display-national-parks/nationalParkBoundariesConfiguration.ts',
  async (importOriginal) => {
    const actualConfiguration =
      await importOriginal<
        typeof import('../../national-park-boundary/display-national-parks/nationalParkBoundariesConfiguration.ts')
      >();

    const mockedConfiguration = {
      ...actualConfiguration,
      get nationalParkBoundariesConfiguration(): NationalParkBoundaryConfiguration {
        return configuration.boundaries;
      },
    };

    return mockedConfiguration;
  },
);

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

    configuration.boundaries = nationalParkBoundaries;

    const featureCollection = createNationalParkBoundaryFeatureCollection();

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

    configuration.boundaries = nationalParkBoundaries;

    const featureCollection = createNationalParkBoundaryFeatureCollection();

    expect(featureCollection).toEqual({
      type: 'FeatureCollection',
      features: [],
    });
  });
});
