import { useEffect } from 'react';

import type {
  ApplyTemperaturePoints,
  TemperatureData,
} from './temperaturePointTypes.ts';

/**
 * Displays temperature points after both their data and loaded map exist.
 *
 * @param initializedMap - The initialized map, or `null`.
 * @param temperatureData - Current temperature data, or `undefined` while
 * loading.
 * @param applyTemperaturePoints - The operation that applies the temperature
 * source and layers to the initialized map.
 * @returns `void`; React applies presentation when the inputs become ready.
 */
export function useDisplayTemperaturePoints<MapInstance>(
  initializedMap: MapInstance | null,
  temperatureData: TemperatureData | undefined,
  applyTemperaturePoints: ApplyTemperaturePoints<MapInstance>,
): void {
  useEffect(() => {
    if (initializedMap === null) {
      return;
    }

    if (temperatureData === undefined) {
      return;
    }

    applyTemperaturePoints(initializedMap, temperatureData);
  }, [applyTemperaturePoints, initializedMap, temperatureData]);
}
