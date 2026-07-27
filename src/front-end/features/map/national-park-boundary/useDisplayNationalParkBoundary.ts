import { useEffect } from 'react';

import type {
  DisplayNationalParkBoundary,
  NationalParkBoundary,
} from './nationalParkBoundaryTypes.ts';

/**
 * Displays a national-park boundary after both its data and the loaded map are
 * available.
 *
 * @param loadedMap - The map whose base style has loaded, or `null`.
 * @param nationalParkBoundary - Loaded boundary data, `null` when absent, or
 * `undefined` while loading.
 * @param displayNationalParkBoundary - The injected map presentation operation.
 * @returns `void`; React runs the presentation effect when its inputs change.
 */
export function useDisplayNationalParkBoundary<MapInstance>(
  loadedMap: MapInstance | null,
  nationalParkBoundary: NationalParkBoundary | null | undefined,
  displayNationalParkBoundary: DisplayNationalParkBoundary<MapInstance>,
): void {
  useEffect(() => {
    if (loadedMap === null) {
      return;
    }

    if (nationalParkBoundary === undefined) {
      return;
    }

    if (nationalParkBoundary === null) {
      return;
    }

    displayNationalParkBoundary(loadedMap, nationalParkBoundary);
  }, [displayNationalParkBoundary, loadedMap, nationalParkBoundary]);
}
