import { describe, expect, it } from 'vitest';

import { createGeoJsonFeature } from '../../geo-json/createGeoJsonFeature.ts';

describe('createGeoJsonFeature', () => {
  it('combines geometry and properties into a GeoJSON feature', () => {
    const geometry = {
      type: 'Point',
      coordinates: [-0.66999, 54.35857],
    };

    const properties = {
      id: 'fylingdales',
      temperatureLabel: '17°C',
    };

    const feature = createGeoJsonFeature(geometry, properties);

    expect(feature).toEqual({
      type: 'Feature',
      geometry,
      properties,
    });
  });
});
