import { describe, expect, it } from 'vitest';

import type { WeatherDataPoint } from '../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { createWeatherPointFeature } from '../../data-layer-presentation/weather-points/utilities/createWeatherPointFeature.ts';

const weatherPoint: WeatherDataPoint = {
  id: 'fylingdales',
  name: 'Fylingdales',
  coordinate: {
    lat: 54.35857,
    lon: -0.66999,
  },
  type: 'metoffice-auto-weather-station',
  zone: 'north-east',
  populationRank: 0,
  weather: {
    temperature: {
      value: 14.6,
      unit: 'celsius',
    },
  },
};

describe('createWeatherPointFeature', () => {
  it('creates a weather feature for one national-park point', () => {
    const weatherPointFeature = createWeatherPointFeature(
      'North York Moors',
      weatherPoint,
    );

    expect(weatherPointFeature).toEqual({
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
