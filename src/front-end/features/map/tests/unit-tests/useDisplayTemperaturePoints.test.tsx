import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import type { TemperaturePointFeatureCollection } from '../../temperature-points/display-temperatures/types/temperatureTypes.ts';

const { applyTemperaturePoints, useTemperaturePointFeatureCollection } =
  vi.hoisted(() => ({
    applyTemperaturePoints: vi.fn(),
    useTemperaturePointFeatureCollection: vi.fn(),
  }));

vi.mock(
  '../../adapters/map-libre/temperatures/applyTemperaturePoints.ts',
  () => ({
    applyTemperaturePoints,
  }),
);

vi.mock(
  '../../temperature-points/useTemperaturePointFeatureCollection.ts',
  () => {
    const temperaturePreparation = { useTemperaturePointFeatureCollection };

    return temperaturePreparation;
  },
);

import { useDisplayTemperaturePoints } from '../../temperature-points/useDisplayTemperaturePoints.ts';

const temperaturePointFeatureCollection: TemperaturePointFeatureCollection = {
  type: 'FeatureCollection',
  features: [],
};

const initializedMap = {
  getSource: vi.fn(),
  addSource: vi.fn(),
  addLayer: vi.fn(),
  hasImage: vi.fn(),
  loadImage: vi.fn(),
  addImage: vi.fn(),
};

describe('useDisplayTemperaturePoints', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useTemperaturePointFeatureCollection.mockReturnValue(
      temperaturePointFeatureCollection,
    );
  });

  it('does not apply temperatures before the map initializes', () => {
    renderHook(() => useDisplayTemperaturePoints(null));

    expect(applyTemperaturePoints).not.toHaveBeenCalled();
  });

  it('does not apply temperatures before GeoJSON is created', () => {
    useTemperaturePointFeatureCollection.mockReturnValue(undefined);

    renderHook(() => useDisplayTemperaturePoints(initializedMap));

    expect(applyTemperaturePoints).not.toHaveBeenCalled();
  });

  it('applies prepared temperatures after the map initializes', () => {
    renderHook(() => useDisplayTemperaturePoints(initializedMap));

    expect(applyTemperaturePoints).toHaveBeenCalledWith(
      initializedMap,
      temperaturePointFeatureCollection,
    );
  });
  it('does not display again when the map and prepared data are unchanged', () => {
    const { rerender } = renderHook(() =>
      useDisplayTemperaturePoints(initializedMap),
    );

    rerender();

    expect(applyTemperaturePoints).toHaveBeenCalledExactlyOnceWith(
      initializedMap,
      temperaturePointFeatureCollection,
    );
  });

  it('displays updated readings when the prepared data changes', () => {
    const { rerender } = renderHook(() =>
      useDisplayTemperaturePoints(initializedMap),
    );

    const updatedTemperaturePointFeatureCollection: TemperaturePointFeatureCollection =
      {
        type: 'FeatureCollection',
        features: [],
      };

    useTemperaturePointFeatureCollection.mockReturnValue(
      updatedTemperaturePointFeatureCollection,
    );
    rerender();

    expect(applyTemperaturePoints).toHaveBeenCalledTimes(2);
    expect(applyTemperaturePoints).toHaveBeenLastCalledWith(
      initializedMap,
      updatedTemperaturePointFeatureCollection,
    );
  });

  it('does not display a marker that finishes loading after unmount', async () => {
    const preparedTemperatures: TemperaturePointFeatureCollection = {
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
          geometry: { type: 'Point', coordinates: [-0.67, 54.36] },
        },
      ],
    };
    useTemperaturePointFeatureCollection.mockReturnValue(preparedTemperatures);
    initializedMap.hasImage.mockReturnValue(false);
    initializedMap.loadImage.mockResolvedValue({ data: new Image(1254, 1254) });

    const { unmount } = renderHook(() =>
      useDisplayTemperaturePoints(initializedMap),
    );
    expect(initializedMap.loadImage).toHaveBeenCalledOnce();
    unmount();

    await act(async () => {
      await Promise.resolve();
    });

    expect(initializedMap.addImage).not.toHaveBeenCalled();
    expect(applyTemperaturePoints).not.toHaveBeenCalled();
  });
});
