import { useQuery, type UseQueryResult } from '@tanstack/react-query';

import { getNationalParkBoundaries } from './getNationalParkBoundaries.ts';
import type { NationalParkBoundaries } from './nationalParkBoundaryTypes.ts';

const BOUNDARY_STALE_TIME_IN_MILLISECONDS = 15 * 60 * 1000;

/**
 * Loads every national-park boundary.
 *
 * @returns The React Query result for the national-park boundary collection.
 */
export function useNationalParkBoundariesQuery(): UseQueryResult<
  NationalParkBoundaries,
  Error
> {
  const boundaryQuery = useQuery({
    queryKey: ['national-park-boundaries'],
    queryFn: getNationalParkBoundaries,
    retry: false,
    staleTime: BOUNDARY_STALE_TIME_IN_MILLISECONDS,
  });

  return boundaryQuery;
}
