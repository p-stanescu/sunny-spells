import { renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { weatherData as fixtureWeatherData } from '../../../../weather-data/weather-data-cache/tests/weatherDataCacheFixture.ts';
import { useWeatherDataCache } from '../../../../weather-data/weather-data-cache/useWeatherDataCache.ts';
import type { UserLocationState } from '../use-user-location/types/userLocationTypes.ts';
import { useUserLocation } from '../use-user-location/useUserLocation.ts';
import { useNearbyNationalParks } from '../useNearbyNationalParks.ts';

vi.mock(
  '../../../../weather-data/weather-data-cache/useWeatherDataCache.ts',
  () => ({
    useWeatherDataCache: vi.fn(),
  }),
);

vi.mock('../use-user-location/useUserLocation.ts', () => ({
  useUserLocation: vi.fn(),
}));

describe('useNearbyNationalParks', () => {
  const mockUseWeatherDataCache = vi.mocked(useWeatherDataCache, {
    partial: true,
  });

  const mockUseUserLocation = vi.mocked(useUserLocation);

  const testWeatherData = structuredClone(fixtureWeatherData);

  const testPark = testWeatherData.nationalParks.newForest;

  const testPoint = testPark.points[0];

  // Keep one real backend location so these tests exercise coordination, not ranking.
  for (const park of Object.values(testWeatherData.nationalParks)) {
    park.points = [];
  }
  testPark.points = [testPoint];

  const successfulLocationState = {
    userLocationStatus: 'success',
    coordinate: testPoint.coordinate,
    error: null,
  } satisfies UserLocationState;

  const pendingLocationState = {
    userLocationStatus: 'loading',
    coordinate: null,
    error: null,
  } satisfies UserLocationState;

  const successfulWeatherState = {
    data: testWeatherData,
    isError: false,
    isPending: false,
  } satisfies Pick<
    ReturnType<typeof useWeatherDataCache>,
    'data' | 'isError' | 'isPending'
  >;

  const pendingWeatherState = {
    data: undefined,
    isError: false,
    isPending: true,
  } satisfies Pick<
    ReturnType<typeof useWeatherDataCache>,
    'data' | 'isError' | 'isPending'
  >;

  const failedWeatherState = {
    data: undefined,
    isError: true,
    isPending: false,
  } satisfies Pick<
    ReturnType<typeof useWeatherDataCache>,
    'data' | 'isError' | 'isPending'
  >;

  const expectedSuccessState = {
    status: 'success',
    nearbyNationalParkPoints: [
      { park: testPark, point: testPoint, distanceMiles: 0 },
    ],
  };

  const expectedUnavailableState = {
    status: 'error',
    error: 'nearby-parks-unavailable',
  };

  beforeEach(() => {
    mockUseWeatherDataCache.mockReset();
    mockUseWeatherDataCache.mockReturnValue(successfulWeatherState);
    mockUseUserLocation.mockReset();
    mockUseUserLocation.mockReturnValue(successfulLocationState);
  });

  describe('success test cases', () => {
    const pendingInputsTestCases = [
      {
        description: 'location',
        location: pendingLocationState,
        weather: successfulWeatherState,
      },
      {
        description: 'weather',
        location: successfulLocationState,
        weather: pendingWeatherState,
      },
      {
        description: 'both inputs',
        location: pendingLocationState,
        weather: pendingWeatherState,
      },
    ];

    it.each(pendingInputsTestCases)(
      'waits for $description and returns nearby parks when both inputs are ready',
      ({ location, weather }) => {
        mockUseUserLocation.mockReturnValue(location);
        mockUseWeatherDataCache.mockReturnValue(weather);

        const { result, rerender } = renderHook(useNearbyNationalParks);

        expect(result.current).toEqual({ status: 'loading' });

        mockUseUserLocation.mockReturnValue(successfulLocationState);
        mockUseWeatherDataCache.mockReturnValue(successfulWeatherState);
        rerender();

        expect(result.current).toEqual(expectedSuccessState);
      },
    );

    it('returns the latest weather when the shared cache updates', () => {
      const { result, rerender } = renderHook(useNearbyNationalParks);

      const refreshedWeatherData = structuredClone(testWeatherData);

      const refreshedPark = refreshedWeatherData.nationalParks.newForest;

      const refreshedPoint = refreshedPark.points[0];

      refreshedPoint.weather.temperature.value += 5;

      mockUseWeatherDataCache.mockReturnValue({
        ...successfulWeatherState,
        data: refreshedWeatherData,
      });
      rerender();

      expect(result.current).toEqual({
        status: 'success',
        nearbyNationalParkPoints: [
          { park: refreshedPark, point: refreshedPoint, distanceMiles: 0 },
        ],
      });
    });

    it('returns an empty collection when the weather data contains no park points', () => {
      const emptyWeatherData = structuredClone(testWeatherData);

      emptyWeatherData.nationalParks.newForest.points = [];
      mockUseWeatherDataCache.mockReturnValue({
        ...successfulWeatherState,
        data: emptyWeatherData,
      });

      const { result } = renderHook(useNearbyNationalParks);

      expect(result.current).toEqual({
        status: 'success',
        nearbyNationalParkPoints: [],
      });
    });
  });

  describe('failure test cases', () => {
    it.each(['location-permission-not-granted', 'location-unavailable'])(
      'prioritises %s over a weather failure and recovers when both inputs succeed',
      (testLocationError) => {
        mockUseUserLocation.mockReturnValue({
          userLocationStatus: 'error',
          coordinate: null,
          error: testLocationError,
        });
        mockUseWeatherDataCache.mockReturnValue(failedWeatherState);

        const { result, rerender } = renderHook(useNearbyNationalParks);

        expect(result.current).toEqual({
          status: 'error',
          error: testLocationError,
        });

        mockUseUserLocation.mockReturnValue(successfulLocationState);
        mockUseWeatherDataCache.mockReturnValue(successfulWeatherState);
        rerender();

        expect(result.current).toEqual(expectedSuccessState);
      },
    );

    it('returns a weather failure while location is still loading', () => {
      mockUseWeatherDataCache.mockReturnValue(failedWeatherState);
      mockUseUserLocation.mockReturnValue(pendingLocationState);

      const { result } = renderHook(useNearbyNationalParks);

      expect(result.current).toEqual(expectedUnavailableState);
    });

    it('returns an unexpected location failure while weather is still loading', () => {
      mockUseUserLocation.mockReturnValue({
        userLocationStatus: 'error',
        coordinate: null,
        error: new Error('Permission query failed'),
      });
      mockUseWeatherDataCache.mockReturnValue(pendingWeatherState);

      const { result } = renderHook(useNearbyNationalParks);

      expect(result.current).toEqual(expectedUnavailableState);
    });

    it('returns an error when a weather refresh fails even with cached data', () => {
      const { result, rerender } = renderHook(useNearbyNationalParks);

      expect(result.current).toEqual(expectedSuccessState);

      mockUseWeatherDataCache.mockReturnValue({
        ...failedWeatherState,
        data: testWeatherData,
      });
      rerender();

      expect(result.current).toEqual(expectedUnavailableState);
    });
  });
});
