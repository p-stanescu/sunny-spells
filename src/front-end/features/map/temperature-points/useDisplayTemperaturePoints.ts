import { useEffect } from 'react';

import { applyTemperaturePoints } from './applyTemperaturePoints.ts';
import type {
  TemperaturePointFeatureCollection,
  TemperaturePointMapOperations,
} from './temperaturePointTypes.ts';

/**
 * Applies prepared temperature-point GeoJSON after the map initializes.
 *
 * @param initializedMap - The initialized map, or `null`.
 * @param featureCollection - Prepared temperature GeoJSON, or `undefined`.
 * @returns `void`; React applies the points when both inputs are ready.
 */
export function useDisplayTemperaturePoints(
  initializedMap: TemperaturePointMapOperations | null,
  featureCollection: TemperaturePointFeatureCollection | undefined,
): void {
  useEffect(() => {
    if (initializedMap === null) {
      return;
    }

    if (featureCollection === undefined) {
      return;
    }

    applyTemperaturePoints(initializedMap, featureCollection);
  }, [featureCollection, initializedMap]);
}
