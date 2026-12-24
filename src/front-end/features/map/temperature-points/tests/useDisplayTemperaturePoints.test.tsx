import { renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useWeatherDataCache } from '../../../../weather-data/weather-data-cache/useWeatherDataCache.ts';
import { displayTemperaturePointsOnMap } from '../displayTemperaturePointsOnMap.ts';
import { useDisplayTemperaturePoints } from '../useDisplayTemperaturePoints.ts';
import { createTemperatureMap } from './fixtures/createTemperatureMap.ts';
import { createWeatherData } from './fixtures/weatherData.ts';

vi.mock('../../../../weather-data/weather-data-cache/useWeatherDataCache.ts');
vi.mock('../displayTemperaturePointsOnMap.ts');

describe('useDisplayTemperaturePoints', () => {
  const mockWeatherCache = vi.mocked(useWeatherDataCache, { partial: true });

  const { map } = createTemperatureMap();

  const weatherData = createWeatherData(15);

  const newWeatherData = createWeatherData(20);

  beforeEach(() => {
    vi.clearAllMocks();
    mockWeatherCache.mockReturnValue({ data: weatherData });
  });

  it('waits for weather data before displaying temperatures', () => {
    mockWeatherCache.mockReturnValue({ data: undefined });
    const { rerender } = renderHook(() => useDisplayTemperaturePoints(map));

    expect(displayTemperaturePointsOnMap).not.toHaveBeenCalled();

    mockWeatherCache.mockReturnValue({ data: weatherData });
    rerender();

    expect(displayTemperaturePointsOnMap).toHaveBeenCalledExactlyOnceWith(
      map,
      weatherData.nationalParks,
    );
  });

  it('only updates temperatures when the weather changes', () => {
    const { rerender } = renderHook(() => useDisplayTemperaturePoints(map));

    rerender();

    expect(displayTemperaturePointsOnMap).toHaveBeenCalledExactlyOnceWith(
      map,
      weatherData.nationalParks,
    );

    mockWeatherCache.mockReturnValue({ data: newWeatherData });
    rerender();

    expect(displayTemperaturePointsOnMap).toHaveBeenCalledTimes(2);
    expect(displayTemperaturePointsOnMap).toHaveBeenLastCalledWith(
      map,
      newWeatherData.nationalParks,
    );
  });

  it('uses the latest weather received while the map is still loading', () => {
    const { rerender } = renderHook<void, typeof map | null>(
      useDisplayTemperaturePoints,
      { initialProps: null },
    );

    mockWeatherCache.mockReturnValue({ data: newWeatherData });
    rerender(null);

    expect(displayTemperaturePointsOnMap).not.toHaveBeenCalled();

    rerender(map);

    expect(displayTemperaturePointsOnMap).toHaveBeenCalledExactlyOnceWith(
      map,
      newWeatherData.nationalParks,
    );
  });
});
