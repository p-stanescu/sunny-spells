import { describe, expect, it } from 'vitest';

import { createGeoJsonFeature } from '../../geo-json/createGeoJsonFeature.ts';
import { createGeoJsonFeatureCollection } from '../../geo-json/createGeoJsonFeatureCollection.ts';

describe('createGeoJsonFeatureCollection', () => {
  it('wraps supplied features in a GeoJSON feature collection', () => {
    const feature = createGeoJsonFeature(
      {
        type: 'Point',
        coordinates: [-0.66999, 54.35857],
      },
      {
        id: 'fylingdales',
      },
    );

    const featureCollection = createGeoJsonFeatureCollection([feature]);

    expect(featureCollection).toEqual({
      type: 'FeatureCollection',
      features: [feature],
    });
  });

  it('creates an empty collection from an empty feature list', () => {
    const featureCollection = createGeoJsonFeatureCollection([]);

    expect(featureCollection).toEqual({
      type: 'FeatureCollection',
      features: [],
    });
  });
});
