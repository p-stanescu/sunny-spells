import { useEffect } from 'react';

import type {
  DisplayTemperaturePoints,
  TemperatureData,
} from './temperaturePointTypes.ts';

/**
 * Displays temperature points after both their data and loaded map exist.
 *
 * @param loadedMap - The map whose base style has loaded, or `null`.
 * @param temperatureData - Current temperature data, or `undefined` while
 * loading.
 * @param displayTemperaturePoints - The injected map presentation operation.
 * @returns `void`; React applies presentation when the inputs become ready.
 */
export function useDisplayTemperaturePoints<MapInstance>(
  loadedMap: MapInstance | null,
  temperatureData: TemperatureData | undefined,
  displayTemperaturePoints: DisplayTemperaturePoints<MapInstance>,
): void {
  useEffect(() => {
    if (loadedMap === null) {
      return;
    }

    if (temperatureData === undefined) {
      return;
    }

    displayTemperaturePoints(loadedMap, temperatureData);
  }, [displayTemperaturePoints, loadedMap, temperatureData]);
}
