import { useQuery, type UseQueryResult } from '@tanstack/react-query';

import type { GeoLocationWeatherData } from '../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { getWeatherDataCache } from './getWeatherDataCache.ts';

const WEATHER_DATA_STALE_TIME_IN_MILLISECONDS = 15 * 60 * 1000;

export const WEATHER_DATA_CACHE_QUERY_KEY: readonly ['weather-data-cache'] = [
  'weather-data-cache',
];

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
  const weatherDataQuery = useQuery({
    queryKey: WEATHER_DATA_CACHE_QUERY_KEY,
    queryFn: async () => {
      const result = await getWeatherDataCache();

      if (result.ok === false) {
        throw result.error;
      }

      return result.value;
    },
    staleTime: WEATHER_DATA_STALE_TIME_IN_MILLISECONDS,
    retry: false,
  });

  return weatherDataQuery;
}
