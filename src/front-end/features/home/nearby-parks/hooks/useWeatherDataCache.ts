import { useQuery, type UseQueryResult } from '@tanstack/react-query';

import type { GeoLocationWeatherData } from '../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';

type WeatherDataCacheResponse = {
  cacheHit: boolean;
  data: GeoLocationWeatherData;
};

async function fetchWeatherDataCache(): Promise<GeoLocationWeatherData> {
  const response = await fetch('/dev/weather-cache');

  if (!response.ok) {
    throw new Error(
      `Weather data request failed with status ${response.status}`,
    );
  }

  const result = (await response.json()) as WeatherDataCacheResponse;

  return result.data;
}

export function useWeatherDataCache(): UseQueryResult<
  GeoLocationWeatherData,
  Error
> {
  return useQuery({
    queryKey: ['weather-data-cache'],
    queryFn: fetchWeatherDataCache,
    staleTime: 15 * 60 * 1000,
  });
}
