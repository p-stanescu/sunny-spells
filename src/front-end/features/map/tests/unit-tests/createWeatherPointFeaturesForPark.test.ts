import { describe, expect, it } from 'vitest';

import type { WeatherDataNationalPark } from '../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { createWeatherPointFeaturesForPark } from '../../data-layer-presentation/weather-points/utilities/createWeatherPointFeaturesForPark.ts';

const nationalPark: WeatherDataNationalPark = {
  id: 'north-york-moors',
  name: 'North York Moors',
  designation: 'national-park',
  points: [
    {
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
    },
    {
      id: 'danby',
      name: 'Danby',
      coordinate: {
        lat: 54.466,
        lon: -0.91,
      },
      type: 'settlement',
      zone: 'central',
      populationRank: 2,
      weather: {
        temperature: {
          value: 11.2,
          unit: 'celsius',
        },
      },
    },
  ],
};

describe('createWeatherPointFeaturesForPark', () => {
  it('creates one weather feature for each point in a national park', () => {
    const weatherPointFeatures =
      createWeatherPointFeaturesForPark(nationalPark);

    expect(weatherPointFeatures).toHaveLength(2);
    expect(weatherPointFeatures).toEqual([
      expect.objectContaining({
        properties: expect.objectContaining({
          id: 'fylingdales',
          parkName: 'North York Moors',
        }),
      }),
      expect.objectContaining({
        properties: expect.objectContaining({
          id: 'danby',
          parkName: 'North York Moors',
        }),
      }),
    ]);
  });
});
