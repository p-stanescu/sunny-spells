import { useQuery, type UseQueryResult } from '@tanstack/react-query';

import type { NationalParkBoundary } from './nationalParkBoundaryTypes.ts';
import { getNorthYorkMoorsBoundary } from './getNorthYorkMoorsBoundary.ts';

const BOUNDARY_STALE_TIME_IN_MILLISECONDS = 15 * 60 * 1000;

/**
 * Loads the North York Moors boundary after the base map reports that its
 * style is ready.
 *
 * @param mapIsReady - Whether the map can receive its boundary source and
 * layers.
 * @returns The React Query result for the optional national-park boundary.
 */
export function useNorthYorkMoorsBoundary(
  mapIsReady: boolean,
): UseQueryResult<NationalParkBoundary | null, Error> {
  const boundaryQuery = useQuery({
    queryKey: ['national-park-boundary', 'north-york-moors'],
    queryFn: getNorthYorkMoorsBoundary,
    enabled: mapIsReady,
    retry: false,
    staleTime: BOUNDARY_STALE_TIME_IN_MILLISECONDS,
  });

  return boundaryQuery;
}
