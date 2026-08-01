import { useQuery, type UseQueryResult } from '@tanstack/react-query';

import { getTemperatureData } from './getTemperatureData.ts';
import type { TemperatureData } from './temperaturePointTypes.ts';

const TEMPERATURE_STALE_TIME_IN_MILLISECONDS = 15 * 60 * 1000;

/**
 * Loads temperature data after the boundary request has settled.
 *
 * @param boundaryRequestHasSettled - Whether boundary loading has completed.
 * @returns The React Query result containing current temperature data.
 */
export function useTemperatureData(
  boundaryRequestHasSettled: boolean,
): UseQueryResult<TemperatureData, Error> {
  const temperatureQuery = useQuery({
    queryKey: ['map-temperature-data'],
    queryFn: getTemperatureData,
    enabled: boundaryRequestHasSettled,
    retry: false,
    staleTime: TEMPERATURE_STALE_TIME_IN_MILLISECONDS,
  });

  return temperatureQuery;
}
