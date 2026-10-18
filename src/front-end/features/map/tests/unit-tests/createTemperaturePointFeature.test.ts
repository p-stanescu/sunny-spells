import { describe, expect, it } from 'vitest';

import { createTemperaturePointFeature } from '../../temperature-points/display-temperatures/createTemperaturePointFeatureCollection.ts';
import type { TemperatureDataPoint } from '../../temperature-points/display-temperatures/types/temperatureTypes.ts';

const temperatureDataPoint: TemperatureDataPoint = {
  id: 'fylingdales',
  name: 'Fylingdales',
  coordinate: {
    lat: 54.35857,
    lon: -0.66999,
  },
  populationRank: 0,
  weather: {
    temperature: {
      value: 14.6,
      unit: 'celsius',
    },
  },
};

describe('createTemperaturePointFeature', () => {
  it('creates longitude-first GeoJSON with a rounded Celsius label', () => {
    const temperaturePointFeature = createTemperaturePointFeature(
      'North York Moors',
      temperatureDataPoint,
    );

    expect(temperaturePointFeature).toEqual({
      type: 'Feature',
      properties: {
        id: 'fylingdales',
        name: 'Fylingdales',
        parkName: 'North York Moors',
        populationRank: 0,
        temperature: 15,
        temperatureLabel: '15°C',
      },
      geometry: {
        type: 'Point',
        coordinates: [-0.66999, 54.35857],
      },
    });
  });
});
