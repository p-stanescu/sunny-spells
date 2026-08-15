import { useEffect } from 'react';

import { applyNationalParkBoundaries } from './applyNationalParkBoundaries.ts';
import type {
  MapInstance,
  NationalParkBoundaryFeatureCollection,
} from './nationalParkBoundaryTypes.ts';

/**
 * Applies prepared national-park boundary GeoJSON after the map initializes.
 *
 * @param initializedMap - The initialized map, or `null`.
 * @param featureCollection - Prepared build-time boundary GeoJSON.
 * @returns `void`; React applies the boundaries when the map is ready.
 */
export function useDisplayNationalParkBoundaries(
  initializedMap: MapInstance | null,
  featureCollection: NationalParkBoundaryFeatureCollection,
): void {
  useEffect(() => {
    if (initializedMap === null) {
      return;
    }

    if (featureCollection.features.length === 0) {
      return;
    }

    applyNationalParkBoundaries(initializedMap, featureCollection);
  }, [featureCollection, initializedMap]);
}
