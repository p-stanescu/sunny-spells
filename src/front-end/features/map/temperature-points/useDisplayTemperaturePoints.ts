import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';

import { applyTemperaturePoints } from './applyTemperaturePoints.ts';
import { createTemperaturePointFeatureCollection } from './createTemperaturePointFeatureCollection.ts';
import type {
  GetTemperatureData,
  TemperaturePointMapOperations,
} from './temperaturePointTypes.ts';

const TEMPERATURE_STALE_TIME_IN_MILLISECONDS = 15 * 60 * 1000;

/**
 * Retrieves temperature data and applies its points after the initialized map
 * and query data are both available.
 *
 * @param initializedMap - The initialized map, or `null`.
 * @param getTemperatureData - The query function that retrieves and validates
 * current temperature data.
 * @returns `void`; React applies presentation when the inputs become ready.
 */
export function useDisplayTemperaturePoints(
  initializedMap: TemperaturePointMapOperations | null,
  getTemperatureData: GetTemperatureData,
): void {
  const temperatureQuery = useQuery({
    queryKey: ['map-temperature-data'],
    queryFn: getTemperatureData,
    retry: false,
    staleTime: TEMPERATURE_STALE_TIME_IN_MILLISECONDS,
  });

  const { data: temperatureData } = temperatureQuery;

  useEffect(() => {
    if (initializedMap === null) {
      return;
    }

    if (temperatureData === undefined) {
      return;
    }

    const temperaturePointFeatureCollection =
      createTemperaturePointFeatureCollection(temperatureData);

    applyTemperaturePoints(initializedMap, temperaturePointFeatureCollection);
  }, [initializedMap, temperatureData]);
}
