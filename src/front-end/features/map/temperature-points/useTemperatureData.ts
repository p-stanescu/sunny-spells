import { useQuery, type UseQueryResult } from '@tanstack/react-query';

import { getTemperatureData } from './getTemperatureData.ts';
import type { TemperatureData } from './temperaturePointTypes.ts';

const TEMPERATURE_STALE_TIME_IN_MILLISECONDS = 15 * 60 * 1000;

/**
 * Loads temperature data after the base map reports that its style is ready.
 *
 * @param mapIsReady - Whether the map can receive its temperature source and
 * layers.
 * @returns The React Query result containing current temperature data.
 */
export function useTemperatureData(
  mapIsReady: boolean,
): UseQueryResult<TemperatureData, Error> {
  const temperatureQuery = useQuery({
    queryKey: ['map-temperature-data'],
    queryFn: getTemperatureData,
    enabled: mapIsReady,
    retry: false,
    staleTime: TEMPERATURE_STALE_TIME_IN_MILLISECONDS,
  });

  return temperatureQuery;
}
