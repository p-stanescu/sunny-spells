import { renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import type { TemperaturePointFeatureCollection } from '../../temperature-points/temperaturePointTypes.ts';

const { applyTemperaturePoints } = vi.hoisted(() => ({
  applyTemperaturePoints: vi.fn(),
}));

vi.mock('../../temperature-points/applyTemperaturePoints.ts', () => ({
  applyTemperaturePoints,
}));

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
  addImage: vi.fn(),
};

describe('useDisplayTemperaturePoints', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('does not apply temperatures before the map initializes', () => {
    renderHook(() =>
      useDisplayTemperaturePoints(null, temperaturePointFeatureCollection),
    );

    expect(applyTemperaturePoints).not.toHaveBeenCalled();
  });

  it('does not apply temperatures before GeoJSON is created', () => {
    renderHook(() => useDisplayTemperaturePoints(initializedMap, undefined));

    expect(applyTemperaturePoints).not.toHaveBeenCalled();
  });

  it('applies prepared temperatures after the map initializes', () => {
    renderHook(() =>
      useDisplayTemperaturePoints(
        initializedMap,
        temperaturePointFeatureCollection,
      ),
    );

    expect(applyTemperaturePoints).toHaveBeenCalledWith(
      initializedMap,
      temperaturePointFeatureCollection,
    );
  });
});
