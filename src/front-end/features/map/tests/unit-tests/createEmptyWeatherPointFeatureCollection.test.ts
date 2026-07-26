import { describe, expect, it } from 'vitest';

import { createEmptyWeatherPointFeatureCollection } from '../../data-layer-presentation/weather-points/utilities/createEmptyWeatherPointFeatureCollection.ts';

describe('createEmptyWeatherPointFeatureCollection', () => {
  it('creates an empty GeoJSON feature collection', () => {
    expect(createEmptyWeatherPointFeatureCollection()).toEqual({
      type: 'FeatureCollection',
      features: [],
    });
  });
});
