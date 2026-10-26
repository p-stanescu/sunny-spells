import { useEffect, useState } from 'react';
import { displayTemperaturePointsOnMap } from '../adapters/map-libre/temperatures/displayTemperaturePointsOnMap.ts';
import { useTemperaturePointFeatureCollection } from './useTemperaturePointFeatureCollection.ts';
import type { TemperaturePointDisplayMap } from '../adapters/map-libre/temperatures/types/temperatureRenderingTypes.ts';

/** Fetches and prepares temperature data independently of map readiness. */
export function useDisplayTemperaturePoints(
  initializedMap: TemperaturePointDisplayMap | null,
): void {
  const [displayFailure, setDisplayFailure] = useState<{
    error: unknown;
  } | null>(null);

  const temperaturePointFeatureCollection =
    useTemperaturePointFeatureCollection();

  useEffect(() => {
    if (initializedMap) {
      if (temperaturePointFeatureCollection === undefined) {
        return;
      }

      const controller = new AbortController();

      void displayTemperaturePointsOnMap(
        initializedMap,
        temperaturePointFeatureCollection,
        controller.signal,
      ).then((displayResult) => {
        if (controller.signal.aborted === false && displayResult.ok === false) {
          setDisplayFailure({ error: displayResult.error });
        }
      });

      const cancelDisplay = (): void => controller.abort();

      return cancelDisplay;
    }

    return undefined;
  }, [initializedMap, temperaturePointFeatureCollection]);

  if (displayFailure !== null) {
    throw displayFailure.error;
  }
}
