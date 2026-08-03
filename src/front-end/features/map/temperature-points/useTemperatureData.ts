import { useQuery } from '@tanstack/react-query';

import type {
  GetTemperatureData,
  TemperatureDataState,
} from './temperaturePointTypes.ts';

const TEMPERATURE_STALE_TIME_IN_MILLISECONDS = 15 * 60 * 1000;

/**
 * Retrieves temperature data independently of the map lifecycle.
 *
 * @param getTemperatureData - The operation that retrieves and validates the
 * current temperature readings.
 * @returns The fetched readings and their loading and error state.
 */
export function useTemperatureData(
  getTemperatureData: GetTemperatureData,
): TemperatureDataState {
  const {
    data: temperatureData,
    isError,
    isLoading,
  } = useQuery({
    queryKey: ['map-temperature-data'],
    queryFn: getTemperatureData,
    retry: false,
    staleTime: TEMPERATURE_STALE_TIME_IN_MILLISECONDS,
  });

  const temperatureDataState: TemperatureDataState = {
    temperatureData,
    isError,
    isLoading,
  };

  return temperatureDataState;
}
