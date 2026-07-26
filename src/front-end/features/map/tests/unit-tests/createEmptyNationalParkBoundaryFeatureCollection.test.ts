import { describe, expect, it } from 'vitest';

import { createEmptyNationalParkBoundaryFeatureCollection } from '../../data-layer-presentation/national-park-boundary/utilities/createEmptyNationalParkBoundaryFeatureCollection.ts';

describe('createEmptyNationalParkBoundaryFeatureCollection', () => {
  it('creates an empty GeoJSON feature collection', () => {
    expect(createEmptyNationalParkBoundaryFeatureCollection()).toEqual({
      type: 'FeatureCollection',
      features: [],
    });
  });
});
