import { useMemo } from 'react';

import { createNationalParkBoundaryFeatureCollection } from './createNationalParkBoundaryFeatureCollection.ts';
import type {
  NationalParkBoundaryConfiguration,
  NationalParkBoundaryFeatureCollection,
} from './nationalParkBoundaryTypes.ts';

/**
 * Creates stable, display-ready boundary GeoJSON from build-time configuration.
 *
 * @param nationalParkBoundaries - The configured national-park boundaries.
 * @returns A memoized boundary feature collection.
 */
export function useNationalParkBoundaryFeatureCollection(
  nationalParkBoundaries: NationalParkBoundaryConfiguration,
): NationalParkBoundaryFeatureCollection {
  const featureCollection =
    useMemo((): NationalParkBoundaryFeatureCollection => {
      const createdFeatureCollection =
        createNationalParkBoundaryFeatureCollection(nationalParkBoundaries);

      return createdFeatureCollection;
    }, [nationalParkBoundaries]);

  return featureCollection;
}
