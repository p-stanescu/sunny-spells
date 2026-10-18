import { useEffect } from 'react';
import { displayTemperaturePointsOnMap } from '../adapters/map-libre/temperatures/displayTemperaturePointsOnMap.ts';
import { useTemperaturePointFeatureCollection } from './useTemperaturePointFeatureCollection.ts';
import type { TemperaturePointMapOperations } from '../adapters/map-libre/temperatures/types/temperatureRenderingTypes.ts';

/** Fetches and prepares temperature data independently of map readiness. */
export function useDisplayTemperaturePoints(
  initializedMap: TemperaturePointMapOperations | null,
): void {
  const temperaturePointFeatureCollection =
    useTemperaturePointFeatureCollection();

  useEffect(() => {
    if (initializedMap) {
      if (temperaturePointFeatureCollection === undefined) {
        return;
      }

      const displayResult = displayTemperaturePointsOnMap(
        initializedMap,
        temperaturePointFeatureCollection,
      );

      if (displayResult.ok === false) {
        throw displayResult.error;
      }
    }
  }, [initializedMap, temperaturePointFeatureCollection]);
}
