import { describe, expect, it, vi } from 'vitest';

import { applyTemperaturePoints } from '../../temperature-points/applyTemperaturePoints.ts';
import type { TemperatureData } from '../../temperature-points/temperaturePointTypes.ts';

const temperatureData: TemperatureData = {
  generatedAt: '2026-08-01T12:00:00.000Z',
  nationalParks: {
    northYorkMoors: {
      name: 'North York Moors',
      points: [
        {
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
        },
      ],
    },
  },
};

describe('applyTemperaturePoints', () => {
  it('adds actual point data followed by every circle and label tier', () => {
    const map = {
      getSource: vi.fn().mockReturnValue(undefined),
      addSource: vi.fn(),
      addLayer: vi.fn(),
    } satisfies Parameters<typeof applyTemperaturePoints>[0];

    applyTemperaturePoints(map, temperatureData);

    expect(map.addSource).toHaveBeenCalledWith('weather-points', {
      type: 'geojson',
      data: {
        type: 'FeatureCollection',
        features: [
          {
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
          },
        ],
      },
    });
    expect(map.addLayer).toHaveBeenCalledTimes(8);

    const addedLayerIds = map.addLayer.mock.calls.map(([layer]) => layer.id);

    expect(addedLayerIds).toEqual([
      'weather-points-broad-circle',
      'weather-points-broad-label',
      'weather-points-regional-circle',
      'weather-points-regional-label',
      'weather-points-park-circle',
      'weather-points-park-label',
      'weather-points-local-circle',
      'weather-points-local-label',
    ]);
  });

  it('does not add an empty source when there are no points', () => {
    const map = {
      getSource: vi.fn().mockReturnValue(undefined),
      addSource: vi.fn(),
      addLayer: vi.fn(),
    } satisfies Parameters<typeof applyTemperaturePoints>[0];

    const emptyTemperatureData: TemperatureData = {
      generatedAt: '2026-08-01T12:00:00.000Z',
      nationalParks: {},
    };

    applyTemperaturePoints(map, emptyTemperatureData);

    expect(map.addSource).not.toHaveBeenCalled();
    expect(map.addLayer).not.toHaveBeenCalled();
  });

  it('does not add a duplicate source or layers', () => {
    const map = {
      getSource: vi.fn().mockReturnValue({}),
      addSource: vi.fn(),
      addLayer: vi.fn(),
    } satisfies Parameters<typeof applyTemperaturePoints>[0];

    applyTemperaturePoints(map, temperatureData);

    expect(map.addSource).not.toHaveBeenCalled();
    expect(map.addLayer).not.toHaveBeenCalled();
  });

  it('does not replace an unrecognized existing source', () => {
    const map = {
      getSource: vi.fn().mockReturnValue(null),
      addSource: vi.fn(),
      addLayer: vi.fn(),
    } satisfies Parameters<typeof applyTemperaturePoints>[0];

    applyTemperaturePoints(map, temperatureData);

    expect(map.addSource).not.toHaveBeenCalled();
    expect(map.addLayer).not.toHaveBeenCalled();
  });

  it('updates an existing temperature source without recreating its layers', () => {
    const setData = vi.fn();

    const map = {
      getSource: vi.fn().mockReturnValue({
        setData,
      }),
      addSource: vi.fn(),
      addLayer: vi.fn(),
    } satisfies Parameters<typeof applyTemperaturePoints>[0];

    applyTemperaturePoints(map, temperatureData);

    expect(setData).toHaveBeenCalledWith(
      expect.objectContaining({
        type: 'FeatureCollection',
      }),
    );
    expect(map.addSource).not.toHaveBeenCalled();
    expect(map.addLayer).not.toHaveBeenCalled();
  });
});
