import { useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';

import { applyNationalParkBoundaries } from './applyNationalParkBoundaries.ts';
import { createNationalParkBoundaryFeatureCollection } from './createNationalParkBoundaryFeatureCollection.ts';
import type {
  GetNationalParkBoundaries,
  MapInstance,
  NationalParkBoundaryLayerState,
} from './nationalParkBoundaryTypes.ts';

const BOUNDARY_STALE_TIME_IN_MILLISECONDS = 15 * 60 * 1000;

/**
 * Retrieves national-park boundaries and applies them after the initialized
 * map and query data are both available.
 *
 * @param initializedMap - The initialized map, or `null`.
 * @param getNationalParkBoundaries - The query function that retrieves and
 * validates boundary data.
 * @returns Loading and error state needed by MapPage.
 */
export function useDisplayNationalParkBoundaries(
  initializedMap: MapInstance | null,
  getNationalParkBoundaries: GetNationalParkBoundaries,
): NationalParkBoundaryLayerState {
  const {
    data: nationalParks,
    isError,
    isLoading,
  } = useQuery({
    queryKey: ['national-park-boundaries'],
    queryFn: getNationalParkBoundaries,
    retry: false,
    staleTime: BOUNDARY_STALE_TIME_IN_MILLISECONDS,
  });

  useEffect(() => {
    if (initializedMap === null) {
      return;
    }

    if (nationalParks === undefined) {
      return;
    }

    const nationalParkBoundaryFeatureCollection =
      createNationalParkBoundaryFeatureCollection(nationalParks);

    if (nationalParkBoundaryFeatureCollection.features.length === 0) {
      return;
    }

    applyNationalParkBoundaries(
      initializedMap,
      nationalParkBoundaryFeatureCollection,
    );
  }, [nationalParks, initializedMap]);

  return {
    isError,
    isLoading,
  };
}
