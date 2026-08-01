import { useQuery, type UseQueryResult } from '@tanstack/react-query';

import { getTemperatureData } from './getTemperatureData.ts';
import type { TemperatureData } from './temperaturePointTypes.ts';

const TEMPERATURE_STALE_TIME_IN_MILLISECONDS = 15 * 60 * 1000;

/**
 * Loads current temperature data.
 *
 * @returns The React Query result containing current temperature data.
 */
export function useTemperatureDataQuery(): UseQueryResult<
  TemperatureData,
  Error
> {
  const temperatureQuery = useQuery({
    queryKey: ['map-temperature-data'],
    queryFn: getTemperatureData,
    retry: false,
    staleTime: TEMPERATURE_STALE_TIME_IN_MILLISECONDS,
  });

  return temperatureQuery;
}
