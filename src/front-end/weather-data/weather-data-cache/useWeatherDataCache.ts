import { useQuery, type UseQueryResult } from '@tanstack/react-query';

import type { GeoLocationWeatherData } from '../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { getWeatherDataCache } from './getWeatherDataCache.ts';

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
