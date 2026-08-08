import { useQuery, type UseQueryResult } from '@tanstack/react-query';
import axios from 'axios';

import type { GeoLocationWeatherData } from '../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';

type WeatherDataCacheResponse = {
  cacheHit: boolean;
  data: GeoLocationWeatherData;
};

async function fetchWeatherDataCache(): Promise<GeoLocationWeatherData> {
  const response =
    await axios.get<WeatherDataCacheResponse>('/dev/weather-cache');

  return response.data.data;
}

export function useWeatherDataCache(): UseQueryResult<
  GeoLocationWeatherData,
  Error
> {
  return useQuery({
    queryKey: ['weather-data-cache'],
    queryFn: fetchWeatherDataCache,
    staleTime: 15 * 60 * 1000,
    retry: false,
  });
}
