import { useEffect } from 'react';

import type {
  DisplayNationalParkBoundaries,
  NationalParkBoundaries,
} from './nationalParkBoundaryTypes.ts';

/**
 * Displays national-park boundaries after both their data and the loaded map
 * are available.
 *
 * @param initializedMap - The initialized map, or `null`.
 * @param nationalParkBoundaries - Loaded boundary data or `undefined` while
 * loading.
 * @param displayNationalParkBoundaries - The injected map presentation
 * operation.
 * @returns `void`; React runs the presentation effect when its inputs change.
 */
export function useDisplayNationalParkBoundaries<MapInstance>(
  initializedMap: MapInstance | null,
  nationalParkBoundaries: NationalParkBoundaries | undefined,
  displayNationalParkBoundaries: DisplayNationalParkBoundaries<MapInstance>,
): void {
  useEffect(() => {
    if (initializedMap === null) {
      return;
    }

    if (nationalParkBoundaries === undefined) {
      return;
    }

    if (nationalParkBoundaries.length === 0) {
      return;
    }

    displayNationalParkBoundaries(initializedMap, nationalParkBoundaries);
  }, [displayNationalParkBoundaries, initializedMap, nationalParkBoundaries]);
}
