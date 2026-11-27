import { renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useWeatherDataCache } from '../../../../weather-data/weather-data-cache/useWeatherDataCache.ts';
import { displayTemperaturePointsOnMap } from '../displayTemperaturePointsOnMap.ts';
import type { TemperaturePointMap } from '../types/temperatureRenderingTypes.ts';
import { useDisplayTemperaturePoints } from '../useDisplayTemperaturePoints.ts';
import { createTemperatureMap } from './fixtures/createTemperatureMap.ts';
import { createWeatherData } from './fixtures/weatherData.ts';

vi.mock(
  '../../../../weather-data/weather-data-cache/useWeatherDataCache.ts',
  () => ({
    useWeatherDataCache: vi.fn(),
  }),
);
vi.mock('../displayTemperaturePointsOnMap.ts', () => ({
  displayTemperaturePointsOnMap: vi.fn(),
}));

describe('useDisplayTemperaturePoints', () => {
  const mockUseWeatherDataCache = vi.mocked(useWeatherDataCache, {
    partial: true,
  });

  const mockDisplayTemperaturePointsOnMap = vi.mocked(
    displayTemperaturePointsOnMap,
  );

  const { map: initializedMap } = createTemperatureMap();

  const weatherData = createWeatherData(15);

  const refreshedWeatherData = createWeatherData(20);

  beforeEach(() => {
    mockUseWeatherDataCache.mockReset();
    mockUseWeatherDataCache.mockReturnValue({ data: weatherData });
    mockDisplayTemperaturePointsOnMap.mockReset();
    mockDisplayTemperaturePointsOnMap.mockResolvedValue(undefined);
  });

  it('waits for weather data before displaying temperatures', () => {
    mockUseWeatherDataCache.mockReturnValue({ data: undefined });

    const { rerender } = renderHook(() =>
      useDisplayTemperaturePoints(initializedMap),
    );

    expect(mockDisplayTemperaturePointsOnMap).not.toHaveBeenCalled();

    mockUseWeatherDataCache.mockReturnValue({ data: weatherData });
    rerender();

    expect(mockDisplayTemperaturePointsOnMap).toHaveBeenCalledExactlyOnceWith(
      initializedMap,
      weatherData.nationalParks,
    );
  });

  it('does not display temperatures again when weather and map are unchanged', () => {
    const { rerender } = renderHook(() =>
      useDisplayTemperaturePoints(initializedMap),
    );

    rerender();

    expect(mockDisplayTemperaturePointsOnMap).toHaveBeenCalledExactlyOnceWith(
      initializedMap,
      weatherData.nationalParks,
    );
  });

  it('passes refreshed weather to the display function', () => {
    const { rerender } = renderHook(() =>
      useDisplayTemperaturePoints(initializedMap),
    );

    mockUseWeatherDataCache.mockReturnValue({ data: refreshedWeatherData });
    rerender();

    const expectedDisplayCalls = [
      [initializedMap, weatherData.nationalParks],
      [initializedMap, refreshedWeatherData.nationalParks],
    ] satisfies Parameters<typeof displayTemperaturePointsOnMap>[];

    expect(mockDisplayTemperaturePointsOnMap.mock.calls).toEqual(
      expectedDisplayCalls,
    );
  });

  it('uses the latest weather received while the map is still loading', () => {
    const { rerender } = renderHook<void, TemperaturePointMap | null>(
      useDisplayTemperaturePoints,
      { initialProps: null },
    );

    expect(mockDisplayTemperaturePointsOnMap).not.toHaveBeenCalled();

    mockUseWeatherDataCache.mockReturnValue({ data: refreshedWeatherData });
    rerender(null);

    expect(mockDisplayTemperaturePointsOnMap).not.toHaveBeenCalled();

    rerender(initializedMap);

    expect(mockDisplayTemperaturePointsOnMap).toHaveBeenCalledExactlyOnceWith(
      initializedMap,
      refreshedWeatherData.nationalParks,
    );
  });

  it('applies cached weather to a replacement map', () => {
    const replacementMap = createTemperatureMap().map;

    const { rerender } = renderHook(useDisplayTemperaturePoints, {
      initialProps: initializedMap,
    });

    rerender(replacementMap);

    expect(mockDisplayTemperaturePointsOnMap).toHaveBeenCalledTimes(2);
    expect(mockDisplayTemperaturePointsOnMap).toHaveBeenLastCalledWith(
      replacementMap,
      weatherData.nationalParks,
    );
  });
});
