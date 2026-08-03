import { useQuery } from '@tanstack/react-query';

import type {
  GetNationalParkBoundaries,
  NationalParkBoundaryDataState,
} from './nationalParkBoundaryTypes.ts';

const BOUNDARY_STALE_TIME_IN_MILLISECONDS = 15 * 60 * 1000;

/**
 * Retrieves national-park boundary data independently of the map lifecycle.
 *
 * @param getNationalParkBoundaries - The operation that retrieves and
 * validates the current national parks.
 * @returns The fetched parks and their loading and error state.
 */
export function useNationalParkBoundaryData(
  getNationalParkBoundaries: GetNationalParkBoundaries,
): NationalParkBoundaryDataState {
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

  const nationalParkBoundaryDataState: NationalParkBoundaryDataState = {
    nationalParks,
    isError,
    isLoading,
  };

  return nationalParkBoundaryDataState;
}
