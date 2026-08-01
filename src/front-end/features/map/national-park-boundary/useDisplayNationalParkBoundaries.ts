import { useEffect } from 'react';

import { applyNationalParkBoundaries } from './applyNationalParkBoundaries.ts';
import type {
  NationalParkBoundaries,
  NationalParkBoundaryMapOperations,
} from './nationalParkBoundaryTypes.ts';

/**
 * Displays national-park boundaries after both their data and the loaded map
 * are available.
 *
 * @param initializedMap - The initialized map, or `null`.
 * @param nationalParkBoundaries - Loaded boundary data or `undefined` while
 * loading.
 * @returns `void`; React runs the presentation effect when its inputs change.
 */
export function useDisplayNationalParkBoundaries(
  initializedMap: NationalParkBoundaryMapOperations | null,
  nationalParkBoundaries: NationalParkBoundaries | undefined,
): void {
  useEffect(() => {
    if (initializedMap === null) return;

    if (nationalParkBoundaries === undefined) return;

    if (nationalParkBoundaries.length === 0) return;

    applyNationalParkBoundaries(initializedMap, nationalParkBoundaries);
  }, [initializedMap, nationalParkBoundaries]);
}
