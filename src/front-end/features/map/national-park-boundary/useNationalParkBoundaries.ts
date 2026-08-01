import { useQuery, type UseQueryResult } from '@tanstack/react-query';

import { getNationalParkBoundaries } from './getNationalParkBoundaries.ts';
import type { NationalParkBoundaries } from './nationalParkBoundaryTypes.ts';

const BOUNDARY_STALE_TIME_IN_MILLISECONDS = 15 * 60 * 1000;

/**
 * Loads every national-park boundary after the base map reports that its style
 * is ready.
 *
 * @param mapIsReady - Whether the map can receive its boundary source and
 * layers.
 * @returns The React Query result for the national-park boundary collection.
 */
export function useNationalParkBoundaries(
  mapIsReady: boolean,
): UseQueryResult<NationalParkBoundaries, Error> {
  const boundaryQuery = useQuery({
    queryKey: ['national-park-boundaries'],
    queryFn: getNationalParkBoundaries,
    enabled: mapIsReady,
    retry: false,
    staleTime: BOUNDARY_STALE_TIME_IN_MILLISECONDS,
  });

  return boundaryQuery;
}
