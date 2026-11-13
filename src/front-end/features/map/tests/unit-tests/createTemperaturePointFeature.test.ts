import { describe, expect, it } from 'vitest';

import { createTemperaturePointFeature } from '../../temperature-points/display-temperatures/createTemperaturePointFeatureCollection.ts';
import type { WeatherDataPoint } from '../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';

const weatherDataPoint: WeatherDataPoint = {
  id: 'fylingdales',
  name: 'Fylingdales',
  coordinate: {
    lat: 54.35857,
    lon: -0.66999,
  },
  populationRank: 0,
  type: 'metoffice-auto-weather-station',
  zone: 'north-east',
  weather: {
    temperature: {
      value: 14.6,
      unit: 'celsius',
    },
  },
};

describe('createTemperaturePointFeature', () => {
  it('creates longitude-first GeoJSON with a rounded Celsius label', () => {
    const temperaturePointFeature =
      createTemperaturePointFeature(weatherDataPoint);

    expect(temperaturePointFeature).toEqual({
      type: 'Feature',
      properties: {
        populationRank: 0,
        temperatureLabel: '15°C',
      },
      geometry: {
        type: 'Point',
        coordinates: [-0.66999, 54.35857],
      },
    });
  });
});
