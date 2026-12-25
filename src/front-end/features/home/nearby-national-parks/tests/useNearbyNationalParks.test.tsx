import { renderHook } from '@testing-library/react';
import { assert, beforeEach, describe, expect, it, vi } from 'vitest';

import { weatherData } from '../../../../weather-data/weather-data-cache/tests/weatherDataCacheFixture.ts';
import { useWeatherDataCache } from '../../../../weather-data/weather-data-cache/useWeatherDataCache.ts';
import type { UserLocationState } from '../use-user-location/types/userLocationTypes.ts';
import { useUserLocation } from '../use-user-location/useUserLocation.ts';
import { useNearbyNationalParks } from '../useNearbyNationalParks.ts';

vi.mock('../../../../weather-data/weather-data-cache/useWeatherDataCache.ts');
vi.mock('../use-user-location/useUserLocation.ts');

describe('useNearbyNationalParks', () => {
  const mockWeatherCache = vi.mocked(useWeatherDataCache, { partial: true });

  const mockLocation = vi.mocked(useUserLocation);

  const { newForest } = weatherData.nationalParks;

  const [point] = newForest.points;

  const userLocation: UserLocationState = {
    status: 'success',
    coordinate: point.coordinate,
  };

  const pendingLocation: UserLocationState = { status: 'loading' };

  const availableWeatherData = {
    data: weatherData,
    isPending: false,
    isError: false,
  } as const;

  const pendingWeatherData = { isPending: true, isError: false } as const;

  const failedWeatherData = { isPending: false, isError: true } as const;

  beforeEach(() => {
    mockLocation.mockReturnValue(userLocation);
    mockWeatherCache.mockReturnValue(availableWeatherData);
  });

  describe('success test cases', () => {
    const loading = {
      status: 'loading',
      statusCardProps: { statusType: 'loading' },
    };

    it('waits for the user location before returning nearby parks', () => {
      mockLocation.mockReturnValue(pendingLocation);
      const { result, rerender } = renderHook(useNearbyNationalParks);

      expect(result.current).toMatchObject(loading);

      mockLocation.mockReturnValue(userLocation);
      rerender();

      assert(result.current.status === 'success');
      expect(result.current.nearbyNationalParkPoints[0]).toEqual({
        park: newForest,
        point,
        distanceMiles: 0,
      });
    });

    it('waits for weather when the location is known', () => {
      mockWeatherCache.mockReturnValue(pendingWeatherData);

      const { result } = renderHook(useNearbyNationalParks);

      expect(result.current).toMatchObject(loading);
    });

    it('returns the updated temperature when the weather cache refreshes', () => {
      const { result, rerender } = renderHook(useNearbyNationalParks);

      const refreshed = structuredClone(weatherData);

      const [refreshedPoint] = refreshed.nationalParks.newForest.points;

      const newTemperature = point.weather.temperature.value + 5;
      refreshedPoint.weather.temperature.value = newTemperature;

      mockWeatherCache.mockReturnValue({
        ...availableWeatherData,
        data: refreshed,
      });
      rerender();

      assert(result.current.status === 'success');
      const [nearest] = result.current.nearbyNationalParkPoints;
      expect(nearest.point.weather.temperature.value).toBe(newTemperature);
    });

    it('returns an empty list when no park has weather points', () => {
      const emptyWeather = structuredClone(weatherData);
      for (const park of Object.values(emptyWeather.nationalParks)) {
        park.points = [];
      }
      mockWeatherCache.mockReturnValue({
        ...availableWeatherData,
        data: emptyWeather,
      });

      const { result } = renderHook(useNearbyNationalParks);

      expect(result.current).toEqual({
        status: 'success',
        nearbyNationalParkPoints: [],
      });
    });
  });

  describe('failure test cases', () => {
    const unavailable = {
      status: 'error',
      error: 'nearby-parks-unavailable',
      statusCardProps: { statusType: 'error' },
    };

    it.each([
      ['location-permission-denied', 'Location access is off'],
      ['location-unavailable', 'Location is unavailable'],
    ] as const)('prioritises %s over a weather failure', (error, heading) => {
      mockLocation.mockReturnValue({ status: 'error', error });
      mockWeatherCache.mockReturnValue(failedWeatherData);

      const { result } = renderHook(useNearbyNationalParks);

      expect(result.current).toMatchObject({
        status: 'error',
        error,
        statusCardProps: { heading },
      });
    });

    it('reports a weather failure while location is still loading', () => {
      mockWeatherCache.mockReturnValue(failedWeatherData);
      mockLocation.mockReturnValue(pendingLocation);

      const { result } = renderHook(useNearbyNationalParks);

      expect(result.current).toMatchObject(unavailable);
    });

    it('reports a failed weather refresh even when cached data is available', () => {
      mockWeatherCache.mockReturnValue({
        ...failedWeatherData,
        data: weatherData,
      });

      const { result } = renderHook(useNearbyNationalParks);

      expect(result.current).toMatchObject(unavailable);
    });
  });
});
