import { renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import type { GeoLocationWeatherData } from '../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { createUseMapPageViewModel } from '../../view-models/createUseMapPageViewModel.ts';

const weatherData: GeoLocationWeatherData = {
  generatedAt: '2026-07-25T12:00:00.000Z',
  nationalParks: {},
};

describe('useMapPageViewModel', () => {
  it('connects the map container and current weather data to the map view model', () => {
    const useMapViewModel = vi.fn();

    const useWeatherDataCache = vi.fn(() => ({ data: weatherData }));

    const useMapPageViewModel = createUseMapPageViewModel({
      useMapViewModel,
      useWeatherDataCache,
    });

    const { result } = renderHook(() => useMapPageViewModel());

    expect(useWeatherDataCache).toHaveBeenCalledOnce();
    expect(useMapViewModel).toHaveBeenCalledWith({
      mapContainerRef: result.current.mapContainerRef,
      weatherData,
    });
  });

  it('exposes presentation-ready map attributes', () => {
    const useMapPageViewModel = createUseMapPageViewModel({
      useMapViewModel: vi.fn(),
      useWeatherDataCache: vi.fn(() => ({ data: undefined })),
    });

    const { result } = renderHook(() => useMapPageViewModel());

    expect(result.current.mapContainerRef.current).toBeNull();
    expect(result.current.mapAriaLabel).toBe(
      'Interactive map of UK national parks',
    );
  });

  it('preserves the container ref while forwarding refreshed weather data', () => {
    const useMapViewModel = vi.fn();

    const weatherQuery: {
      data: GeoLocationWeatherData | undefined;
    } = {
      data: undefined,
    };

    const useMapPageViewModel = createUseMapPageViewModel({
      useMapViewModel,
      useWeatherDataCache: vi.fn(() => weatherQuery),
    });

    const { result, rerender } = renderHook(() => useMapPageViewModel());

    const initialMapContainerRef = result.current.mapContainerRef;

    weatherQuery.data = weatherData;
    rerender();

    expect(result.current.mapContainerRef).toBe(initialMapContainerRef);
    expect(useMapViewModel).toHaveBeenLastCalledWith({
      mapContainerRef: initialMapContainerRef,
      weatherData,
    });
  });
});
