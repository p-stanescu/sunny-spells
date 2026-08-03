import { useMemo } from 'react';

import { createNationalParkBoundaryFeatureCollection } from './createNationalParkBoundaryFeatureCollection.ts';
import type {
  NationalParkBoundaryFeatureCollection,
  NationalParks,
} from './nationalParkBoundaryTypes.ts';

/**
 * Creates stable, display-ready boundary GeoJSON when backend data is present.
 *
 * @param nationalParks - The fetched parks, or `undefined` while unavailable.
 * @returns A memoized boundary feature collection, or `undefined`.
 */
export function useNationalParkBoundaryFeatureCollection(
  nationalParks: NationalParks | undefined,
): NationalParkBoundaryFeatureCollection | undefined {
  const featureCollection = useMemo(():
    | NationalParkBoundaryFeatureCollection
    | undefined => {
    if (nationalParks === undefined) {
      return undefined;
    }

    const createdFeatureCollection =
      createNationalParkBoundaryFeatureCollection(nationalParks);

    return createdFeatureCollection;
  }, [nationalParks]);

  return featureCollection;
}
