import { describe, expect, it } from 'vitest';

import { createEmptyWeatherPointFeatureCollection } from '../../weather-point-presentation/utilities/createEmptyWeatherPointFeatureCollection.ts';

describe('createEmptyWeatherPointFeatureCollection', () => {
  it('creates an empty GeoJSON feature collection', () => {
    expect(createEmptyWeatherPointFeatureCollection()).toEqual({
      type: 'FeatureCollection',
      features: [],
    });
  });
});
