import { useEffect } from 'react';

import type {
  DisplayTemperaturePoints,
  TemperatureData,
} from './temperaturePointTypes.ts';

/**
 * Displays temperature points after both their data and loaded map exist.
 *
 * @param initializedMap - The initialized map, or `null`.
 * @param temperatureData - Current temperature data, or `undefined` while
 * loading.
 * @param displayTemperaturePoints - The injected map presentation operation.
 * @returns `void`; React applies presentation when the inputs become ready.
 */
export function useDisplayTemperaturePoints<MapInstance>(
  initializedMap: MapInstance | null,
  temperatureData: TemperatureData | undefined,
  displayTemperaturePoints: DisplayTemperaturePoints<MapInstance>,
): void {
  useEffect(() => {
    if (initializedMap === null) {
      return;
    }

    if (temperatureData === undefined) {
      return;
    }

    displayTemperaturePoints(initializedMap, temperatureData);
  }, [displayTemperaturePoints, initializedMap, temperatureData]);
}
