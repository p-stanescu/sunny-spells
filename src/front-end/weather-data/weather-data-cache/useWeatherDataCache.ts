import { useQuery, type UseQueryResult } from '@tanstack/react-query';

import type { GeoLocationWeatherData } from '../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { getWeatherDataCache } from './getWeatherDataCache.ts';

/**
 * Observes the one weather-data cache shared by every frontend feature.
 *
 * Consumers using this hook share the same query key, request, validated
 * snapshot, loading state, and error state.
 *
 * @returns The shared weather-data query result.
 */
export function useWeatherDataCache(): UseQueryResult<
  GeoLocationWeatherData,
  Error
> {
  return useQuery({
    queryKey: ['weather-data-cache'],
    queryFn: getWeatherDataCache,
    staleTime: 15 * 60 * 1000,
    retry: false,
  });
}
