import { describe, expect, it } from 'vitest';

import { createTemperaturePointFeatureCollection } from '../../temperature-points/display-temperatures/createTemperaturePointFeatureCollection.ts';
import type {
  WeatherDataNationalParks,
  WeatherDataPoint,
} from '../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';

/**
 * Creates one temperature data point for transformation tests.
 *
 * @param id - The stable point identifier.
 * @param temperature - The measured Celsius value.
 * @returns A complete temperature data point.
 */
function createTemperatureDataPoint(
  id: string,
  temperature: number,
): WeatherDataPoint {
  const temperatureDataPoint: WeatherDataPoint = {
    id,
    name: id,
    coordinate: {
      lat: 54,
      lon: -1,
    },
    populationRank: 1,
    type: 'settlement',
    zone: 'north',
    weather: {
      temperature: {
        value: temperature,
        unit: 'celsius',
      },
    },
  };

  return temperatureDataPoint;
}

describe('createTemperaturePointFeatureCollection', () => {
  it('flattens every park point in order with rounded Celsius labels', () => {
    const nationalParks: Partial<WeatherDataNationalParks> = {
      northYorkMoors: {
        id: 'north-york-moors',
        designation: 'national-park',
        name: 'North York Moors',
        points: [
          createTemperatureDataPoint('fylingdales', 14.6),
          createTemperatureDataPoint('danby', 11.2),
        ],
      },
      cairngorms: {
        id: 'cairngorms',
        designation: 'national-park',
        name: 'Cairngorms',
        points: [createTemperatureDataPoint('cairngorm-summit', -2.6)],
      },
    };

    const featureCollection =
      createTemperaturePointFeatureCollection(nationalParks);

    expect(featureCollection.type).toBe('FeatureCollection');
    expect(featureCollection.features).toHaveLength(3);
    expect(featureCollection.features).toEqual([
      expect.objectContaining({
        properties: expect.objectContaining({
          temperatureLabel: '15°C',
        }),
      }),
      expect.objectContaining({
        properties: expect.objectContaining({
          temperatureLabel: '11°C',
        }),
      }),
      expect.objectContaining({
        properties: expect.objectContaining({
          temperatureLabel: '-3°C',
        }),
      }),
    ]);
  });

  it('creates an empty collection when no temperature points exist', () => {
    const nationalParks: Partial<WeatherDataNationalParks> = {
      northYorkMoors: {
        id: 'north-york-moors',
        designation: 'national-park',
        name: 'North York Moors',
        points: [],
      },
    };

    expect(createTemperaturePointFeatureCollection(nationalParks)).toEqual({
      type: 'FeatureCollection',
      features: [],
    });
  });
});
