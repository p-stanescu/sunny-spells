import { useEffect, useState } from 'react';
import { displayTemperaturePointsOnMap } from '../adapters/map-libre/temperatures/displayTemperaturePointsOnMap.ts';
import { useTemperaturePointFeatureCollection } from './useTemperaturePointFeatureCollection.ts';
import type { TemperaturePointDisplayMap } from '../adapters/map-libre/temperatures/types/temperatureRenderingTypes.ts';
import type { Failure } from '../../../../result-utils/result.ts';

/** Fetches and prepares temperature data independently of map readiness. */
export function useDisplayTemperaturePoints(
  initializedMap: TemperaturePointDisplayMap | null,
): void {
  const [displayFailure, setDisplayFailure] = useState<Failure<unknown> | null>(
    null,
  );

  const temperaturePointFeatureCollection =
    useTemperaturePointFeatureCollection();

  useEffect((): void | (() => void) => {
    if (
      initializedMap !== null &&
      temperaturePointFeatureCollection !== undefined
    ) {
      const controller = new AbortController();

      const displayTemperatures = async (): Promise<void> => {
        const displayResult = await displayTemperaturePointsOnMap(
          initializedMap,
          temperaturePointFeatureCollection,
          controller.signal,
        );

        if (controller.signal.aborted === false && displayResult.ok === false) {
          setDisplayFailure(displayResult);
        }
      };

      void displayTemperatures();

      const cancelDisplay = (): void => controller.abort();

      return cancelDisplay;
    }
  }, [initializedMap, temperaturePointFeatureCollection]);

  if (displayFailure !== null) {
    throw displayFailure.error;
  }
}
