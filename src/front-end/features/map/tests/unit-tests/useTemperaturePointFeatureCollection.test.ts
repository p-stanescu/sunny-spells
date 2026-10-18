import { renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useTemperaturePointFeatureCollection } from '../../temperature-points/useTemperaturePointFeatureCollection.ts';
import type { TemperatureData } from '../../temperature-points/display-temperatures/types/temperatureTypes.ts';

const { useWeatherDataCache } = vi.hoisted(() => {
  const weatherQuery = { useWeatherDataCache: vi.fn() };

  return weatherQuery;
});

vi.mock(
  '../../../../weather-data/weather-data-cache/useWeatherDataCache.ts',
  () => {
    const weatherQuery = { useWeatherDataCache };

    return weatherQuery;
  },
);

describe('useTemperaturePointFeatureCollection', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useWeatherDataCache.mockReturnValue({ data: undefined });
  });

  it('does not create GeoJSON before temperature data arrives', () => {
    const { result } = renderHook(() => useTemperaturePointFeatureCollection());

    expect(result.current).toBeUndefined();
  });

  it('creates and memoizes GeoJSON after temperature data arrives', () => {
    const temperatureData: TemperatureData = {
      generatedAt: '2026-08-01T12:00:00.000Z',
      nationalParks: {},
    };

    useWeatherDataCache.mockReturnValue({ data: temperatureData });

    const { rerender, result } = renderHook(() =>
      useTemperaturePointFeatureCollection(),
    );

    const firstFeatureCollection = result.current;

    rerender();

    expect(result.current).toBe(firstFeatureCollection);
    expect(result.current).toEqual({
      type: 'FeatureCollection',
      features: [],
    });
  });
});
