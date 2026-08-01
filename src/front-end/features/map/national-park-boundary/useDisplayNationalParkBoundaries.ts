import { useEffect } from 'react';

import type {
  DisplayNationalParkBoundaries,
  NationalParkBoundaries,
} from './nationalParkBoundaryTypes.ts';

/**
 * Displays national-park boundaries after both their data and the loaded map
 * are available.
 *
 * @param loadedMap - The map whose base style has loaded, or `null`.
 * @param nationalParkBoundaries - Loaded boundary data or `undefined` while
 * loading.
 * @param displayNationalParkBoundaries - The injected map presentation
 * operation.
 * @returns `void`; React runs the presentation effect when its inputs change.
 */
export function useDisplayNationalParkBoundaries<MapInstance>(
  loadedMap: MapInstance | null,
  nationalParkBoundaries: NationalParkBoundaries | undefined,
  displayNationalParkBoundaries: DisplayNationalParkBoundaries<MapInstance>,
): void {
  useEffect(() => {
    if (loadedMap === null) {
      return;
    }

    if (nationalParkBoundaries === undefined) {
      return;
    }

    if (nationalParkBoundaries.length === 0) {
      return;
    }

    displayNationalParkBoundaries(loadedMap, nationalParkBoundaries);
  }, [displayNationalParkBoundaries, loadedMap, nationalParkBoundaries]);
}
