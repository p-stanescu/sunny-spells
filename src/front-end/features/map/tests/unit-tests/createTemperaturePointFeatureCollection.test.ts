import { describe, expect, it } from 'vitest';

import { createTemperaturePointFeatureCollection } from '../../temperature-points/display-temperatures/createTemperaturePointFeatureCollection.ts';
import type {
  TemperatureData,
  TemperatureDataPoint,
} from '../../temperature-points/display-temperatures/types/temperatureTypes.ts';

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
): TemperatureDataPoint {
  const temperatureDataPoint: TemperatureDataPoint = {
    id,
    name: id,
    coordinate: {
      lat: 54,
      lon: -1,
    },
    populationRank: 1,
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
  it('flattens every park point while retaining its park name', () => {
    const temperatureData: TemperatureData = {
      generatedAt: '2026-08-01T12:00:00.000Z',
      nationalParks: {
        northYorkMoors: {
          name: 'North York Moors',
          points: [
            createTemperatureDataPoint('fylingdales', 14.6),
            createTemperatureDataPoint('danby', 11.2),
          ],
        },
        cairngorms: {
          name: 'Cairngorms',
          points: [createTemperatureDataPoint('cairngorm-summit', -2.6)],
        },
      },
    };

    const featureCollection =
      createTemperaturePointFeatureCollection(temperatureData);

    expect(featureCollection.type).toBe('FeatureCollection');
    expect(featureCollection.features).toHaveLength(3);
    expect(featureCollection.features).toEqual([
      expect.objectContaining({
        properties: expect.objectContaining({
          id: 'fylingdales',
          parkName: 'North York Moors',
          temperature: 15,
        }),
      }),
      expect.objectContaining({
        properties: expect.objectContaining({
          id: 'danby',
          parkName: 'North York Moors',
          temperature: 11,
        }),
      }),
      expect.objectContaining({
        properties: expect.objectContaining({
          id: 'cairngorm-summit',
          parkName: 'Cairngorms',
          temperature: -3,
        }),
      }),
    ]);
  });

  it('creates an empty collection when no temperature points exist', () => {
    const temperatureData: TemperatureData = {
      generatedAt: '2026-08-01T12:00:00.000Z',
      nationalParks: {
        northYorkMoors: {
          name: 'North York Moors',
          points: [],
        },
      },
    };

    expect(createTemperaturePointFeatureCollection(temperatureData)).toEqual({
      type: 'FeatureCollection',
      features: [],
    });
  });
});
