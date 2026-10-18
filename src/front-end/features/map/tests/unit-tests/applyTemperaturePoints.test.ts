import { describe, expect, it, vi } from 'vitest';

import { applyTemperaturePoints } from '../../adapters/map-libre/temperatures/applyTemperaturePoints.ts';
import type { TemperaturePointFeatureCollection } from '../../temperature-points/display-temperatures/types/temperatureTypes.ts';

const temperaturePointFeatureCollection: TemperaturePointFeatureCollection = {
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
};

describe('applyTemperaturePoints', () => {
  it('adds actual point data followed by every paired marker tier', () => {
    const map = {
      getSource: vi.fn().mockReturnValue(undefined),
      addSource: vi.fn(),
      addLayer: vi.fn(),
      hasImage: vi.fn().mockReturnValue(false),
      addImage: vi.fn(),
    } satisfies Parameters<typeof applyTemperaturePoints>[0];

    applyTemperaturePoints(map, temperaturePointFeatureCollection);

    expect(map.addSource).toHaveBeenCalledWith('weather-points', {
      type: 'geojson',
      data: temperaturePointFeatureCollection,
    });
    expect(map.addImage).toHaveBeenCalledWith(
      'weather-temperature-pill',
      { width: 64, height: 48, data: expect.any(Uint8Array) },
      { pixelRatio: 2, stretchX: [[32, 40]], content: [32, 0, 44, 48] },
    );
    expect(map.addLayer).toHaveBeenCalledTimes(4);

    const addedLayerIds = map.addLayer.mock.calls.map(([layer]) => layer.id);

    expect(addedLayerIds).toEqual([
      'weather-points-broad-label',

      'weather-points-regional-label',

      'weather-points-park-label',

      'weather-points-local-label',
    ]);
  });

  it('does not add an empty source when there are no points', () => {
    const map = {
      getSource: vi.fn().mockReturnValue(undefined),
      addSource: vi.fn(),
      addLayer: vi.fn(),
      hasImage: vi.fn().mockReturnValue(false),
      addImage: vi.fn(),
    } satisfies Parameters<typeof applyTemperaturePoints>[0];

    const emptyTemperaturePointFeatureCollection: TemperaturePointFeatureCollection =
      {
        type: 'FeatureCollection',
        features: [],
      };

    applyTemperaturePoints(map, emptyTemperaturePointFeatureCollection);

    expect(map.addSource).not.toHaveBeenCalled();
    expect(map.addLayer).not.toHaveBeenCalled();
  });

  it('clears an existing source when no temperature points remain', () => {
    const setData = vi.fn();

    const map = {
      getSource: vi.fn().mockReturnValue({
        setData,
      }),
      addSource: vi.fn(),
      addLayer: vi.fn(),
      hasImage: vi.fn().mockReturnValue(false),
      addImage: vi.fn(),
    } satisfies Parameters<typeof applyTemperaturePoints>[0];

    const emptyTemperaturePointFeatureCollection: TemperaturePointFeatureCollection =
      {
        type: 'FeatureCollection',
        features: [],
      };

    applyTemperaturePoints(map, emptyTemperaturePointFeatureCollection);

    expect(setData).toHaveBeenCalledWith(
      emptyTemperaturePointFeatureCollection,
    );
    expect(map.addSource).not.toHaveBeenCalled();
    expect(map.addLayer).not.toHaveBeenCalled();
  });

  it('does not add a duplicate source or layers', () => {
    const map = {
      getSource: vi.fn().mockReturnValue({}),
      addSource: vi.fn(),
      addLayer: vi.fn(),
      hasImage: vi.fn().mockReturnValue(false),
      addImage: vi.fn(),
    } satisfies Parameters<typeof applyTemperaturePoints>[0];

    applyTemperaturePoints(map, temperaturePointFeatureCollection);

    expect(map.addSource).not.toHaveBeenCalled();
    expect(map.addLayer).not.toHaveBeenCalled();
  });

  it('does not replace an unrecognized existing source', () => {
    const map = {
      getSource: vi.fn().mockReturnValue(null),
      addSource: vi.fn(),
      addLayer: vi.fn(),
      hasImage: vi.fn().mockReturnValue(false),
      addImage: vi.fn(),
    } satisfies Parameters<typeof applyTemperaturePoints>[0];

    applyTemperaturePoints(map, temperaturePointFeatureCollection);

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
      hasImage: vi.fn().mockReturnValue(false),
      addImage: vi.fn(),
    } satisfies Parameters<typeof applyTemperaturePoints>[0];

    applyTemperaturePoints(map, temperaturePointFeatureCollection);

    expect(setData).toHaveBeenCalledWith(temperaturePointFeatureCollection);
    expect(map.addSource).not.toHaveBeenCalled();
    expect(map.addLayer).not.toHaveBeenCalled();
  });
});
